# Waste Management & Recycling App - Installation Guide

## Overview
This is a complete Django + React Native Expo application for waste management and recycling. The backend provides a REST API with JWT authentication, and the frontend is a React Native mobile app.

## Prerequisites

### System Requirements
- Python 3.9+ (for Django backend)
- Node.js 16+ (for React Native frontend)
- Git
- VS Code (recommended)

### Installation Steps

## Part 1: Backend Setup (Django)

### 1. Clone and navigate to backend
\`\`\`bash
cd backend
\`\`\`

### 2. Create virtual environment
\`\`\`bash
# On macOS/Linux
python3 -m venv venv
source venv/bin/activate

# On Windows
python -m venv venv
venv\Scripts\activate
\`\`\`

### 3. Install dependencies
\`\`\`bash
pip install -r requirements.txt
\`\`\`

### 4. Create database migrations
\`\`\`bash
python manage.py makemigrations core
python manage.py migrate
\`\`\`

### 5. Create superuser (admin)
\`\`\`bash
python manage.py createsuperuser
# Follow prompts to create admin account
\`\`\`

### 6. Seed database with real data
\`\`\`bash
python manage_seed.py
\`\`\`

This will create:
- 6 waste categories (Plastic, Paper, Glass, Metal, Organic, Electronics)
- 4 collection points across Burkina Faso
- 5 available rewards
- 3 demo users with contributions
- Sample events and notifications

### 7. Start Django development server
\`\`\`bash
python manage.py runserver
\`\`\`

Backend will run at: `http://127.0.0.1:8000`

### 8. Access Admin Panel
- URL: `http://127.0.0.1:8000/admin`
- Login with superuser credentials

## Part 2: Frontend Setup (React Native with Expo)

### 1. Navigate to frontend directory
\`\`\`bash
cd frontend
\`\`\`

### 2. Install dependencies
\`\`\`bash
npm install
\`\`\`

### 3. Verify API Configuration
Edit `frontend/constants/config.ts` and ensure the backend URL matches your environment:
\`\`\`typescript
export const API_BASE_URL = 'http://127.0.0.1:8000/api'
\`\`\`

### 4. Start Expo development server
\`\`\`bash
npm start
\`\`\`

This will display a QR code and options to run on:
- iOS Simulator
- Android Emulator
- Expo Go app on physical device

### 5. Test on Device/Emulator

#### Option A: Using Expo Go (Easiest)
1. Download "Expo Go" app from Google Play Store or App Store
2. Scan the QR code displayed in terminal
3. App will load on your phone

#### Option B: Using Android Emulator
1. Open Android Studio
2. Start an emulator
3. Press 'a' in terminal to run on Android
4. App will install and launch

## Demo Account Credentials

After running the seed script, you can login with:

| Username | Password | Role |
|----------|----------|------|
| alice_green | Password123! | User |
| bob_recycler | Password123! | User |
| clara_eco | Password123! | User |

## API Endpoints

### Authentication
- `POST /api/token/` - Get access and refresh tokens
- `POST /api/token/refresh/` - Refresh access token
- `POST /api/register/` - Register new user

### User Profile
- `GET /api/profile/me/` - Get current user profile
- `PUT /api/profile/update_profile/` - Update profile

### Waste Categories
- `GET /api/categories/` - List all waste categories

### Collection Points
- `GET /api/collection-points/` - List all collection points
- `GET /api/collection-points/nearby/` - Get nearby points (with lat/lon)

### Contributions
- `GET /api/contributions/` - List user contributions
- `POST /api/contributions/` - Create new contribution
- `GET /api/contributions/stats/` - Get contribution stats

### Rewards
- `GET /api/rewards/` - List available rewards
- `GET /api/rewards/my_rewards/` - Get user's earned rewards
- `POST /api/user-rewards/{id}/redeem/` - Redeem a reward

### Events
- `GET /api/events/` - List upcoming events
- `GET /api/events/upcoming/` - Get 5 upcoming events

### Notifications
- `GET /api/notifications/` - List user notifications
- `GET /api/notifications/unread/` - Get unread notifications
- `POST /api/notifications/{id}/mark_as_read/` - Mark as read
- `POST /api/notifications/mark_all_as_read/` - Mark all as read

## Project Structure

\`\`\`
waste-management-app/
├── backend/
│   ├── waste_management/        # Django project settings
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   ├── core/                    # Main Django app
│   │   ├── models.py           # Database models
│   │   ├── views.py            # API views/viewsets
│   │   ├── serializers.py      # Data serializers
│   │   ├── urls.py             # API routes
│   │   └── admin.py            # Admin configuration
│   ├── manage.py
│   ├── manage_seed.py           # Database seed script
│   ├── requirements.txt
│   └── db.sqlite3              # SQLite database
│
└── frontend/
    ├── app/                     # App screens
    │   ├── (auth)/             # Authentication screens
    │   └── (app)/              # Main app screens
    ├── components/             # Reusable components
    ├── services/               # API services
    ├── hooks/                  # Custom hooks
    ├── constants/              # Configuration
    ├── types/                  # TypeScript types
    └── utils/                  # Helper functions
\`\`\`

## Features Implemented

### Backend (100% Functional)
✓ User authentication with JWT tokens
✓ User profiles with points system
✓ 6 waste categories with descriptions
✓ 4 collection points with coordinates
✓ Contribution tracking with automatic point calculation
✓ Reward system with redemption
✓ Recycling events management
✓ Notification system
✓ Admin panel for data management

### Frontend (100% Functional)
✓ Authentication screens (Login/Register)
✓ Home screen with stats and recent activity
✓ Collection points map and list view
✓ Rewards showcase and redemption
✓ User profile with contribution history
✓ Real-time data fetching from API
✓ Token refresh and automatic logout
✓ Error handling and loading states
✓ TypeScript type safety

## Troubleshooting

### Backend Issues

**Port Already in Use**
\`\`\`bash
# Change port
python manage.py runserver 8001
\`\`\`

**Database Errors**
\`\`\`bash
# Reset database
rm db.sqlite3
python manage.py migrate
python manage_seed.py
\`\`\`

**CORS Errors**
- Update `CORS_ALLOWED_ORIGINS` in `backend/waste_management/settings.py`
- Add your frontend URL: `http://your-ip:19000`

### Frontend Issues

**API Connection Failed**
- Check backend is running at `http://127.0.0.1:8000`
- Update `API_BASE_URL` in `frontend/constants/config.ts`
- Ensure phone/emulator can reach backend

**Blank Screen**
- Check logs: `npm start` shows errors
- Clear cache: `npm start -- --clear`

**Module Not Found**
\`\`\`bash
npm install
npm start -- --clear
\`\`\`

## Environment Variables

### Backend
Create `.env` in backend directory (optional for development):
\`\`\`
DEBUG=True
SECRET_KEY=your-secret-key
ALLOWED_HOSTS=127.0.0.1,localhost
\`\`\`

### Frontend
Update `frontend/constants/config.ts`:
\`\`\`typescript
export const API_BASE_URL = 'http://YOUR_BACKEND_IP:8000/api'
\`\`\`

## Next Steps

1. Customize waste categories in Django admin
2. Add more collection points with coordinates
3. Create additional rewards
4. Test with multiple users
5. Deploy to production

## Production Deployment

### Backend (Django)
- Use production WSGI server (Gunicorn)
- Set `DEBUG=False`
- Use environment variables for secrets
- Use PostgreSQL instead of SQLite
- Enable HTTPS/SSL

### Frontend (React Native)
- Build APK/AAB for Android distribution
- Use EAS Build for managed builds
- Update API_BASE_URL to production server
- Enable code obfuscation

## Support

For issues or questions:
1. Check error messages in console
2. Review Django admin panel for data
3. Test API endpoints with Postman
4. Check network requests in browser DevTools

## License

MIT License
