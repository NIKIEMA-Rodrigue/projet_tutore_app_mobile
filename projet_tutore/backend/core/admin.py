from django.contrib import admin
from .models import (
    UserProfile, CollectionPoint, WasteCategory, Contribution,
    Reward, UserReward, Event, Notification
)

@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ('user', 'points', 'contributions_count', 'created_at')
    list_filter = ('created_at', 'updated_at')
    search_fields = ('user__username', 'user__email')

@admin.register(CollectionPoint)
class CollectionPointAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'latitude', 'longitude', 'is_active')
    list_filter = ('is_active', 'category', 'created_at')
    search_fields = ('name', 'description')

@admin.register(WasteCategory)
class WasteCategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'description', 'icon')
    search_fields = ('name',)

@admin.register(Contribution)
class ContributionAdmin(admin.ModelAdmin):
    list_display = ('user', 'collection_point', 'waste_category', 'quantity', 'created_at')
    list_filter = ('created_at', 'waste_category')
    search_fields = ('user__username', 'collection_point__name')

@admin.register(Reward)
class RewardAdmin(admin.ModelAdmin):
    list_display = ('name', 'points_required', 'is_active')
    list_filter = ('is_active', 'created_at')
    search_fields = ('name',)

@admin.register(UserReward)
class UserRewardAdmin(admin.ModelAdmin):
    list_display = ('user', 'reward', 'is_redeemed', 'created_at')
    list_filter = ('is_redeemed', 'created_at')
    search_fields = ('user__username', 'reward__name')

@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    list_display = ('title', 'collection_point', 'event_date', 'is_active')
    list_filter = ('event_date', 'is_active')
    search_fields = ('title', 'description')

@admin.register(Notification)
class NotificationAdmin(admin.ModelAdmin):
    list_display = ('user', 'title', 'is_read', 'created_at')
    list_filter = ('is_read', 'created_at')
    search_fields = ('user__username', 'title')
