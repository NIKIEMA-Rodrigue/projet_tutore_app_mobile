from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import (
    RegistrationViewSet, UserProfileViewSet, WasteCategoryViewSet,
    CollectionPointViewSet, ContributionViewSet, RewardViewSet,
    UserRewardViewSet, EventViewSet, NotificationViewSet
)

router = DefaultRouter()
router.register(r'register', RegistrationViewSet, basename='register')
router.register(r'profile', UserProfileViewSet, basename='profile')
router.register(r'categories', WasteCategoryViewSet, basename='category')
router.register(r'collection-points', CollectionPointViewSet, basename='collection-point')
router.register(r'contributions', ContributionViewSet, basename='contribution')
router.register(r'rewards', RewardViewSet, basename='reward')
router.register(r'user-rewards', UserRewardViewSet, basename='user-reward')
router.register(r'events', EventViewSet, basename='event')
router.register(r'notifications', NotificationViewSet, basename='notification')

urlpatterns = [
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('', include(router.urls)),
]
