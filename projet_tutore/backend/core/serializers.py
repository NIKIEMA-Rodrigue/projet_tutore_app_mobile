from rest_framework import serializers
from django.contrib.auth.models import User
from .models import (
    UserProfile, CollectionPoint, WasteCategory, Contribution,
    Reward, UserReward, Event, Notification
)


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'first_name', 'last_name')
        read_only_fields = ('id',)


class UserProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model = UserProfile
        fields = ('id', 'user', 'bio', 'avatar', 'phone', 'address', 'city', 
                  'points', 'contributions_count', 'latitude', 'longitude', 'created_at')
        read_only_fields = ('id', 'points', 'contributions_count', 'created_at')


class WasteCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = WasteCategory
        fields = ('id', 'name', 'description', 'icon', 'color', 'points_per_unit')


class CollectionPointSerializer(serializers.ModelSerializer):
    categories = WasteCategorySerializer(many=True, read_only=True)
    distance = serializers.SerializerMethodField()

    class Meta:
        model = CollectionPoint
        fields = ('id', 'name', 'description', 'latitude', 'longitude', 'address', 
                  'city', 'phone', 'email', 'operating_hours', 'categories', 'is_active', 'distance')
        read_only_fields = ('id', 'is_active')

    def get_distance(self, obj):
        request = self.context.get('request')
        if request and hasattr(request.user, 'profile'):
            user_lat = request.user.profile.latitude
            user_lon = request.user.profile.longitude
            if user_lat and user_lon:
                # Simple distance calculation (Haversine formula would be better)
                import math
                lat_diff = (obj.latitude - user_lat) ** 2
                lon_diff = (obj.longitude - user_lon) ** 2
                return round(math.sqrt(lat_diff + lon_diff) * 111, 2)  # Rough km conversion
        return None


class ContributionSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    waste_category = WasteCategorySerializer(read_only=True)
    collection_point = CollectionPointSerializer(read_only=True)

    class Meta:
        model = Contribution
        fields = ('id', 'user', 'collection_point', 'waste_category', 'quantity', 
                  'description', 'photo', 'points_earned', 'created_at')
        read_only_fields = ('id', 'user', 'points_earned', 'created_at')


class ContributionCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Contribution
        fields = ('collection_point', 'waste_category', 'quantity', 'description', 'photo')


class RewardSerializer(serializers.ModelSerializer):
    class Meta:
        model = Reward
        fields = ('id', 'name', 'description', 'icon', 'points_required', 'image', 'is_active')


class UserRewardSerializer(serializers.ModelSerializer):
    reward = RewardSerializer(read_only=True)
    user = UserSerializer(read_only=True)

    class Meta:
        model = UserReward
        fields = ('id', 'user', 'reward', 'is_redeemed', 'redeemed_at', 'created_at')
        read_only_fields = ('id', 'user', 'created_at')


class EventSerializer(serializers.ModelSerializer):
    collection_point = CollectionPointSerializer(read_only=True)

    class Meta:
        model = Event
        fields = ('id', 'title', 'description', 'collection_point', 'event_date', 
                  'end_date', 'image', 'is_active', 'created_at')
        read_only_fields = ('id', 'created_at')


class NotificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notification
        fields = ('id', 'user', 'title', 'message', 'notification_type', 'is_read', 'created_at')
        read_only_fields = ('id', 'user', 'created_at')


class RegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)
    password2 = serializers.CharField(write_only=True, min_length=8)
    email = serializers.EmailField(required=True)

    class Meta:
        model = User
        fields = ('username', 'email', 'password', 'password2', 'first_name', 'last_name')

    def validate(self, data):
        if data['password'] != data['password2']:
            raise serializers.ValidationError({"password": "Passwords do not match."})
        return data

    def create(self, validated_data):
        validated_data.pop('password2')
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password'],
            first_name=validated_data.get('first_name', ''),
            last_name=validated_data.get('last_name', '')
        )
        UserProfile.objects.create(user=user)
        return user
