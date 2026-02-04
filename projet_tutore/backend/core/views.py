from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from django.contrib.auth.models import User
from django.utils import timezone
from .models import (
    UserProfile, CollectionPoint, WasteCategory, Contribution,
    Reward, UserReward, Event, Notification
)
from .serializers import (
    UserProfileSerializer, CollectionPointSerializer, WasteCategorySerializer,
    ContributionSerializer, ContributionCreateSerializer, RewardSerializer,
    UserRewardSerializer, EventSerializer, NotificationSerializer, RegistrationSerializer
)


class RegistrationViewSet(viewsets.ModelViewSet):
    """User registration endpoint"""
    queryset = User.objects.all()
    serializer_class = RegistrationSerializer
    permission_classes = (AllowAny,)
    http_method_names = ['post']

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        return Response({
            'id': user.id,
            'username': user.username,
            'email': user.email,
            'message': 'User registered successfully'
        }, status=status.HTTP_201_CREATED)


class UserProfileViewSet(viewsets.ModelViewSet):
    """User profile management"""
    serializer_class = UserProfileSerializer
    permission_classes = (IsAuthenticated,)

    def get_queryset(self):
        return UserProfile.objects.filter(user=self.request.user)

    def get_object(self):
        return self.request.user.profile

    @action(detail=False, methods=['get'])
    def me(self, request):
        serializer = self.get_serializer(request.user.profile)
        return Response(serializer.data)

    @action(detail=False, methods=['put', 'patch'])
    def update_profile(self, request):
        profile = request.user.profile
        serializer = self.get_serializer(profile, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)


class WasteCategoryViewSet(viewsets.ReadOnlyModelViewSet):
    """Waste categories"""
    queryset = WasteCategory.objects.all()
    serializer_class = WasteCategorySerializer
    permission_classes = (IsAuthenticated,)


class CollectionPointViewSet(viewsets.ReadOnlyModelViewSet):
    """Collection points"""
    queryset = CollectionPoint.objects.filter(is_active=True)
    serializer_class = CollectionPointSerializer
    permission_classes = (IsAuthenticated,)
    search_fields = ('name', 'city', 'address')
    ordering_fields = ('name', 'created_at')

    @action(detail=False, methods=['get'])
    def nearby(self, request):
        """Get nearby collection points"""
        try:
            lat = float(request.query_params.get('latitude', 0))
            lon = float(request.query_params.get('longitude', 0))
            radius = float(request.query_params.get('radius', 5))  # km
            
            points = self.get_queryset()
            # Simple filtering, for production use Haversine formula
            import math
            nearby_points = []
            for point in points:
                lat_diff = (point.latitude - lat) ** 2
                lon_diff = (point.longitude - lon) ** 2
                distance = math.sqrt(lat_diff + lon_diff) * 111  # Rough km conversion
                if distance <= radius:
                    nearby_points.append(point)
            
            serializer = self.get_serializer(nearby_points, many=True, context={'request': request})
            return Response(serializer.data)
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)


class ContributionViewSet(viewsets.ModelViewSet):
    """User contributions"""
    serializer_class = ContributionSerializer
    permission_classes = (IsAuthenticated,)

    def get_queryset(self):
        return Contribution.objects.filter(user=self.request.user)

    def get_serializer_class(self):
        if self.action == 'create':
            return ContributionCreateSerializer
        return ContributionSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        contribution = serializer.save(user=request.user)
        
        # Update user profile
        profile = request.user.profile
        profile.points += contribution.points_earned
        profile.contributions_count += 1
        profile.save()
        
        # Check for reward unlock
        self.check_reward_unlock(request.user)
        
        output_serializer = ContributionSerializer(contribution)
        return Response(output_serializer.data, status=status.HTTP_201_CREATED)

    def check_reward_unlock(self, user):
        """Check if user unlocked new rewards"""
        profile = user.profile
        available_rewards = Reward.objects.filter(
            points_required__lte=profile.points,
            is_active=True
        )
        for reward in available_rewards:
            UserReward.objects.get_or_create(user=user, reward=reward)

    @action(detail=False, methods=['get'])
    def stats(self, request):
        """Get contribution statistics"""
        contributions = self.get_queryset()
        total_quantity = sum(c.quantity for c in contributions)
        total_points = sum(c.points_earned for c in contributions)
        
        return Response({
            'total_contributions': contributions.count(),
            'total_quantity_kg': total_quantity,
            'total_points': total_points,
        })


class RewardViewSet(viewsets.ReadOnlyModelViewSet):
    """Available rewards"""
    queryset = Reward.objects.filter(is_active=True)
    serializer_class = RewardSerializer
    permission_classes = (IsAuthenticated,)

    @action(detail=False, methods=['get'])
    def my_rewards(self, request):
        """Get user's obtained rewards"""
        user_rewards = UserReward.objects.filter(user=request.user)
        serializer = UserRewardSerializer(user_rewards, many=True)
        return Response(serializer.data)


class UserRewardViewSet(viewsets.ModelViewSet):
    """User reward redemption"""
    serializer_class = UserRewardSerializer
    permission_classes = (IsAuthenticated,)

    def get_queryset(self):
        return UserReward.objects.filter(user=self.request.user)

    @action(detail=True, methods=['post'])
    def redeem(self, request, pk=None):
        user_reward = self.get_object()
        if user_reward.is_redeemed:
            return Response({'error': 'Reward already redeemed'}, status=status.HTTP_400_BAD_REQUEST)
        
        user_reward.is_redeemed = True
        user_reward.redeemed_at = timezone.now()
        user_reward.save()
        
        serializer = self.get_serializer(user_reward)
        return Response(serializer.data)


class EventViewSet(viewsets.ReadOnlyModelViewSet):
    """Recycling events"""
    queryset = Event.objects.filter(is_active=True, event_date__gte=timezone.now())
    serializer_class = EventSerializer
    permission_classes = (IsAuthenticated,)
    ordering_fields = ('event_date',)

    @action(detail=False, methods=['get'])
    def upcoming(self, request):
        """Get upcoming events"""
        events = self.get_queryset().order_by('event_date')[:5]
        serializer = self.get_serializer(events, many=True)
        return Response(serializer.data)


class NotificationViewSet(viewsets.ModelViewSet):
    """User notifications"""
    serializer_class = NotificationSerializer
    permission_classes = (IsAuthenticated,)

    def get_queryset(self):
        return Notification.objects.filter(user=self.request.user)

    @action(detail=False, methods=['get'])
    def unread(self, request):
        """Get unread notifications"""
        notifications = self.get_queryset().filter(is_read=False)
        serializer = self.get_serializer(notifications, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=['post'])
    def mark_as_read(self, request, pk=None):
        notification = self.get_object()
        notification.is_read = True
        notification.save()
        return Response({'status': 'notification marked as read'})

    @action(detail=False, methods=['post'])
    def mark_all_as_read(self, request):
        self.get_queryset().filter(is_read=False).update(is_read=True)
        return Response({'status': 'all notifications marked as read'})
