# Waste Management Backend - Django

## Setup Instructions

### 1. Create Virtual Environment
\`\`\`bash
cd backend
python -m venv venv

# On Windows
venv\Scripts\activate

# On macOS/Linux
source venv/bin/activate
\`\`\`

### 2. Install Dependencies
\`\`\`bash
pip install -r requirements.txt
\`\`\`

### 3. Run Migrations
\`\`\`bash
python manage.py migrate
\`\`\`

### 4. Create Superuser
\`\`\`bash
python manage.py createsuperuser
\`\`\`

### 5. Run Development Server
\`\`\`bash
python manage.py runserver
\`\`\`

The backend will be available at `http://localhost:8000`

### 6. Access Admin Panel
Go to `http://localhost:8000/admin` and login with superuser credentials

## API Endpoints

### Authentication
- `POST /api/token/` - Obtain JWT token
- `POST /api/token/refresh/` - Refresh JWT token
- `POST /api/register/` - Register new user

### User Profile
- `GET /api/profile/me/` - Get current user profile
- `PUT /api/profile/update_profile/` - Update profile

### Waste Categories
- `GET /api/categories/` - List all waste categories

### Collection Points
- `GET /api/collection-points/` - List collection points
- `GET /api/collection-points/nearby/` - Get nearby points (with lat/lon params)

### Contributions
- `GET /api/contributions/` - List user contributions
- `POST /api/contributions/` - Create contribution
- `GET /api/contributions/stats/` - Get contribution statistics

### Rewards
- `GET /api/rewards/` - List available rewards
- `GET /api/rewards/my_rewards/` - Get user's obtained rewards
- `POST /api/user-rewards/{id}/redeem/` - Redeem a reward

### Events
- `GET /api/events/` - List upcoming events
- `GET /api/events/upcoming/` - Get next 5 events

### Notifications
- `GET /api/notifications/` - List notifications
- `GET /api/notifications/unread/` - Get unread notifications
- `POST /api/notifications/{id}/mark_as_read/` - Mark notification as read
- `POST /api/notifications/mark_all_as_read/` - Mark all as read
