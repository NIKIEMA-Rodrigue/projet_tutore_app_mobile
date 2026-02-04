#!/usr/bin/env python
"""
Seed script to populate the database with real data for waste management app
Run with: python manage_seed.py
"""
import os
import django
import json

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'waste_management.settings')
django.setup()

from django.contrib.auth.models import User
from core.models import (
    UserProfile, WasteCategory, CollectionPoint, Contribution,
    Reward, UserReward, Event, Notification
)
from datetime import datetime, timedelta
from django.utils import timezone

def clear_data():
    """Clear existing data (use with caution)"""
    print("Clearing existing data...")
    User.objects.all().delete()
    WasteCategory.objects.all().delete()
    CollectionPoint.objects.all().delete()
    Contribution.objects.all().delete()
    Reward.objects.all().delete()
    UserReward.objects.all().delete()
    Event.objects.all().delete()
    Notification.objects.all().delete()
    print("Data cleared!")

def seed_waste_categories():
    """Create waste categories"""
    print("Creating waste categories...")
    categories_data = [
        {
            "name": "Plastic",
            "description": "Plastic bottles, bags, and containers",
            "icon": "♻️",
            "color": "#FF6B6B",
            "points_per_unit": 5
        },
        {
            "name": "Paper",
            "description": "Paper, cardboard, and newspapers",
            "icon": "📄",
            "color": "#FFA500",
            "points_per_unit": 3
        },
        {
            "name": "Glass",
            "description": "Glass bottles and containers",
            "icon": "🍾",
            "color": "#4ECDC4",
            "points_per_unit": 4
        },
        {
            "name": "Metal",
            "description": "Aluminum, steel, and metal cans",
            "icon": "🔧",
            "color": "#95A5A6",
            "points_per_unit": 6
        },
        {
            "name": "Organic",
            "description": "Organic and biodegradable waste",
            "icon": "🌿",
            "color": "#2ECC71",
            "points_per_unit": 2
        },
        {
            "name": "Electronics",
            "description": "Electronic waste and devices",
            "icon": "📱",
            "color": "#9B59B6",
            "points_per_unit": 10
        }
    ]
    
    categories = []
    for cat_data in categories_data:
        category, created = WasteCategory.objects.get_or_create(
            name=cat_data["name"],
            defaults={
                "description": cat_data["description"],
                "icon": cat_data["icon"],
                "color": cat_data["color"],
                "points_per_unit": cat_data["points_per_unit"]
            }
        )
        categories.append(category)
        print(f"  - Created: {category.name}")
    
    return categories

def seed_collection_points(categories):
    """Create collection points"""
    print("Creating collection points...")
    points_data = [
        {
            "name": "Eco Center Ouagadougou",
            "description": "Main recycling center in Ouagadougou",
            "latitude": 12.3714,
            "longitude": -1.5197,
            "address": "123 Avenue de la Paix",
            "city": "Ouagadougou",
            "phone": "+226 25 30 50 00",
            "email": "contact@ecocenter.bf",
            "operating_hours": "8:00 AM - 6:00 PM",
            "category_ids": [0, 1, 2, 3, 4]  # All categories
        },
        {
            "name": "Green Point Bobo-Dioulasso",
            "description": "Secondary recycling center",
            "latitude": 12.6667,
            "longitude": -4.3333,
            "address": "456 Rue du Recyclage",
            "city": "Bobo-Dioulasso",
            "phone": "+226 20 97 13 47",
            "email": "greenpoint@bf.org",
            "operating_hours": "7:00 AM - 5:00 PM",
            "category_ids": [0, 1, 2]  # Plastic, Paper, Glass
        },
        {
            "name": "Urban Waste Station",
            "description": "Community waste collection point",
            "latitude": 12.3547,
            "longitude": -1.5197,
            "address": "789 Boulevard Naba",
            "city": "Ouagadougou",
            "phone": "+226 25 30 60 00",
            "email": "urban@wastemgt.bf",
            "operating_hours": "6:00 AM - 8:00 PM",
            "category_ids": [0, 3, 4, 5]  # Plastic, Metal, Organic, Electronics
        },
        {
            "name": "Koudougou Recycling Hub",
            "description": "Regional recycling center",
            "latitude": 12.2500,
            "longitude": -2.4167,
            "address": "321 Avenue Récupération",
            "city": "Koudougou",
            "phone": "+226 30 95 01 11",
            "email": "koudougou@recyclehub.bf",
            "operating_hours": "8:00 AM - 4:00 PM",
            "category_ids": [1, 2, 5]  # Paper, Glass, Electronics
        }
    ]
    
    points = []
    for point_data in points_data:
        category_ids = point_data.pop("category_ids")
        point, created = CollectionPoint.objects.get_or_create(
            name=point_data["name"],
            defaults=point_data
        )
        
        # Add categories
        for cat_id in category_ids:
            point.categories.add(categories[cat_id])
        
        points.append(point)
        print(f"  - Created: {point.name}")
    
    return points

def seed_rewards():
    """Create available rewards"""
    print("Creating rewards...")
    rewards_data = [
        {
            "name": "Eco Badge",
            "description": "Bronze eco-friendly badge for contributing",
            "icon": "🏆",
            "points_required": 50
        },
        {
            "name": "Tree Planter",
            "description": "Silver badge - help plant trees",
            "icon": "🌳",
            "points_required": 150
        },
        {
            "name": "Sustainability Champion",
            "description": "Gold badge - dedicated recycler",
            "icon": "👑",
            "points_required": 500
        },
        {
            "name": "10% Discount",
            "description": "Discount coupon at partner stores",
            "icon": "🎟️",
            "points_required": 200
        },
        {
            "name": "Free Eco-Bag",
            "description": "Reusable bag for sustainable shopping",
            "icon": "👜",
            "points_required": 100
        }
    ]
    
    rewards = []
    for reward_data in rewards_data:
        reward, created = Reward.objects.get_or_create(
            name=reward_data["name"],
            defaults={
                "description": reward_data["description"],
                "icon": reward_data["icon"],
                "points_required": reward_data["points_required"]
            }
        )
        rewards.append(reward)
        print(f"  - Created: {reward.name} ({reward.points_required} points)")
    
    return rewards

def seed_users_and_contributions(categories, points, rewards):
    """Create demo users and their contributions"""
    print("Creating demo users and contributions...")
    
    users_data = [
        {
            "username": "alice_green",
            "email": "alice@example.com",
            "password": "Password123!",
            "profile": {
                "bio": "Environmental enthusiast from Ouagadougou",
                "phone": "+226 76 12 34 56",
                "address": "123 Green Street",
                "city": "Ouagadougou",
                "latitude": 12.3714,
                "longitude": -1.5197
            }
        },
        {
            "username": "bob_recycler",
            "email": "bob@example.com",
            "password": "Password123!",
            "profile": {
                "bio": "Active recycler and sustainability advocate",
                "phone": "+226 76 98 76 54",
                "address": "456 Blue Avenue",
                "city": "Bobo-Dioulasso",
                "latitude": 12.6667,
                "longitude": -4.3333
            }
        },
        {
            "username": "clara_eco",
            "email": "clara@example.com",
            "password": "Password123!",
            "profile": {
                "bio": "Community leader in waste management",
                "phone": "+226 76 45 67 89",
                "address": "789 Eco Boulevard",
                "city": "Ouagadougou",
                "latitude": 12.3547,
                "longitude": -1.5197
            }
        }
    ]
    
    users = []
    for user_data in users_data:
        profile_data = user_data.pop("profile")
        user, created = User.objects.get_or_create(
            username=user_data["username"],
            defaults={
                "email": user_data["email"],
                "first_name": user_data["username"].split('_')[0].capitalize(),
                "last_name": "Recycler"
            }
        )
        
        if created:
            user.set_password(user_data["password"])
            user.save()
        
        # Create or update profile
        profile, _ = UserProfile.objects.get_or_create(
            user=user,
            defaults=profile_data
        )
        
        users.append(user)
        print(f"  - Created user: {user.username}")
    
    # Add contributions for each user
    print("Creating contributions...")
    contributions_data = [
        {
            "user_idx": 0,
            "point_idx": 0,
            "category_idx": 0,
            "quantity": 2.5,
            "description": "Plastic bottles from home",
        },
        {
            "user_idx": 0,
            "point_idx": 0,
            "category_idx": 1,
            "quantity": 1.0,
            "description": "Old newspapers",
        },
        {
            "user_idx": 1,
            "point_idx": 1,
            "category_idx": 2,
            "quantity": 3.5,
            "description": "Glass bottles collection",
        },
        {
            "user_idx": 1,
            "point_idx": 0,
            "category_idx": 3,
            "quantity": 0.8,
            "description": "Aluminum cans",
        },
        {
            "user_idx": 2,
            "point_idx": 2,
            "category_idx": 4,
            "quantity": 5.0,
            "description": "Organic waste from market",
        },
        {
            "user_idx": 2,
            "point_idx": 0,
            "category_idx": 0,
            "quantity": 4.2,
            "description": "Plastic bags and containers",
        }
    ]
    
    for contrib_data in contributions_data:
        user = users[contrib_data["user_idx"]]
        point = points[contrib_data["point_idx"]]
        category = categories[contrib_data["category_idx"]]
        
        contribution = Contribution.objects.create(
            user=user,
            collection_point=point,
            waste_category=category,
            quantity=contrib_data["quantity"],
            description=contrib_data["description"]
        )
        
        # Update user profile
        profile = user.profile
        profile.points += contribution.points_earned
        profile.contributions_count += 1
        profile.save()
        
        print(f"  - {user.username}: {contribution.quantity}kg of {category.name} (+{contribution.points_earned} points)")

def seed_events(points):
    """Create recycling events"""
    print("Creating events...")
    
    future_date = timezone.now() + timedelta(days=7)
    events_data = [
        {
            "title": "Weekly Community Cleanup",
            "description": "Join us for a community-wide cleanup drive every Saturday",
            "point_idx": 0,
            "days_offset": 0
        },
        {
            "title": "Electronic Waste Disposal",
            "description": "Proper disposal of old electronics and gadgets",
            "point_idx": 2,
            "days_offset": 3
        },
        {
            "title": "School Recycling Drive",
            "description": "Educational event for students about waste management",
            "point_idx": 0,
            "days_offset": 10
        }
    ]
    
    for event_data in events_data:
        point = points[event_data["point_idx"]]
        event_date = timezone.now() + timedelta(days=event_data["days_offset"])
        
        event, created = Event.objects.get_or_create(
            title=event_data["title"],
            collection_point=point,
            event_date__date=event_date.date(),
            defaults={
                "description": event_data["description"],
                "event_date": event_date,
                "end_date": event_date + timedelta(hours=3)
            }
        )
        
        print(f"  - Created: {event.title}")

def seed_notifications(users):
    """Create sample notifications"""
    print("Creating notifications...")
    
    notifications_data = [
        {
            "user_idx": 0,
            "title": "Welcome to Eco Waste!",
            "message": "Start collecting waste and earn points towards rewards",
            "notification_type": "info"
        },
        {
            "user_idx": 0,
            "title": "Reward Unlocked!",
            "message": "You've unlocked the Eco Badge reward!",
            "notification_type": "reward"
        },
        {
            "user_idx": 1,
            "title": "Collection Day Tomorrow",
            "message": "Don't forget to bring your sorted waste tomorrow",
            "notification_type": "collection"
        },
        {
            "user_idx": 2,
            "title": "New Event Available",
            "message": "Join the Electronic Waste Disposal event next week",
            "notification_type": "event"
        }
    ]
    
    for notif_data in notifications_data:
        user = users[notif_data["user_idx"]]
        
        notification = Notification.objects.create(
            user=user,
            title=notif_data["title"],
            message=notif_data["message"],
            notification_type=notif_data["notification_type"]
        )
        
        print(f"  - Notification for {user.username}: {notification.title}")

def run():
    """Main seed function"""
    print("\n" + "="*60)
    print("Starting database seed...")
    print("="*60 + "\n")
    
    try:
        # Uncomment line below to clear all data before seeding
        # clear_data()
        
        categories = seed_waste_categories()
        print()
        
        points = seed_collection_points(categories)
        print()
        
        rewards = seed_rewards()
        print()
        
        users, = seed_users_and_contributions(categories, points, rewards)
        print()
        
        seed_events(points)
        print()
        
        seed_notifications(users)
        print()
        
        print("="*60)
        print("✓ Database seeding completed successfully!")
        print("="*60)
        print("\nDemo Users:")
        print("  Username: alice_green | Password: Password123!")
        print("  Username: bob_recycler | Password: Password123!")
        print("  Username: clara_eco | Password: Password123!")
        print("\n")
        
    except Exception as e:
        print(f"\n✗ Error during seeding: {e}")
        import traceback
        traceback.print_exc()

if __name__ == '__main__':
    run()
