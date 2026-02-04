from django.db import models
from django.contrib.auth.models import User
from django.core.validators import MinValueValidator

class UserProfile(models.Model):
    """Extended user profile model"""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    bio = models.TextField(blank=True, null=True)
    avatar = models.ImageField(upload_to='avatars/', blank=True, null=True)
    phone = models.CharField(max_length=20, blank=True, null=True)
    address = models.CharField(max_length=255, blank=True, null=True)
    city = models.CharField(max_length=100, blank=True, null=True)
    points = models.IntegerField(default=0, validators=[MinValueValidator(0)])
    contributions_count = models.IntegerField(default=0, validators=[MinValueValidator(0)])
    latitude = models.FloatField(blank=True, null=True)
    longitude = models.FloatField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'User Profile'
        verbose_name_plural = 'User Profiles'

    def __str__(self):
        return f"{self.user.username} Profile"


class WasteCategory(models.Model):
    """Categories of waste"""
    name = models.CharField(max_length=100, unique=True)
    description = models.TextField(blank=True, null=True)
    icon = models.CharField(max_length=50, blank=True)  # For icon names/emojis
    color = models.CharField(max_length=10, blank=True)  # Hex color code
    points_per_unit = models.IntegerField(default=1, validators=[MinValueValidator(0)])
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['name']
        verbose_name_plural = 'Waste Categories'

    def __str__(self):
        return self.name


class CollectionPoint(models.Model):
    """Locations where waste can be collected"""
    name = models.CharField(max_length=200)
    description = models.TextField(blank=True, null=True)
    latitude = models.FloatField()
    longitude = models.FloatField()
    address = models.CharField(max_length=255)
    city = models.CharField(max_length=100)
    phone = models.CharField(max_length=20, blank=True, null=True)
    email = models.EmailField(blank=True, null=True)
    operating_hours = models.CharField(max_length=100, blank=True, null=True)
    categories = models.ManyToManyField(WasteCategory, related_name='collection_points')
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['name']

    def __str__(self):
        return self.name


class Contribution(models.Model):
    """User contributions to waste collection"""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='contributions')
    collection_point = models.ForeignKey(CollectionPoint, on_delete=models.CASCADE, related_name='contributions')
    waste_category = models.ForeignKey(WasteCategory, on_delete=models.CASCADE)
    quantity = models.FloatField(validators=[MinValueValidator(0.1)])  # Weight in kg
    description = models.TextField(blank=True, null=True)
    photo = models.ImageField(upload_to='contributions/', blank=True, null=True)
    points_earned = models.IntegerField(default=0, validators=[MinValueValidator(0)])
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name_plural = 'Contributions'

    def __str__(self):
        return f"{self.user.username} - {self.waste_category.name}"

    def save(self, *args, **kwargs):
        """Calculate points earned"""
        self.points_earned = int(self.quantity * self.waste_category.points_per_unit)
        super().save(*args, **kwargs)


class Reward(models.Model):
    """Rewards available to users"""
    name = models.CharField(max_length=200)
    description = models.TextField()
    icon = models.CharField(max_length=50, blank=True)
    points_required = models.IntegerField(validators=[MinValueValidator(1)])
    image = models.ImageField(upload_to='rewards/', blank=True, null=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['points_required']

    def __str__(self):
        return f"{self.name} ({self.points_required} points)"


class UserReward(models.Model):
    """User obtained rewards"""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='user_rewards')
    reward = models.ForeignKey(Reward, on_delete=models.CASCADE)
    is_redeemed = models.BooleanField(default=False)
    redeemed_at = models.DateTimeField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        unique_together = ('user', 'reward')

    def __str__(self):
        return f"{self.user.username} - {self.reward.name}"


class Event(models.Model):
    """Recycling events"""
    title = models.CharField(max_length=200)
    description = models.TextField()
    collection_point = models.ForeignKey(CollectionPoint, on_delete=models.CASCADE, related_name='events')
    event_date = models.DateTimeField()
    end_date = models.DateTimeField(blank=True, null=True)
    image = models.ImageField(upload_to='events/', blank=True, null=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-event_date']

    def __str__(self):
        return self.title


class Notification(models.Model):
    """User notifications"""
    NOTIFICATION_TYPES = [
        ('collection', 'Collection Day'),
        ('event', 'New Event'),
        ('reward', 'Reward Unlocked'),
        ('achievement', 'Achievement'),
        ('info', 'Information'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='notifications')
    title = models.CharField(max_length=200)
    message = models.TextField()
    notification_type = models.CharField(max_length=20, choices=NOTIFICATION_TYPES, default='info')
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.title} - {self.user.username}"
