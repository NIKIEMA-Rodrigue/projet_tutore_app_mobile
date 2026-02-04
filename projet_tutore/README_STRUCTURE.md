# Application Architecture & Structure

## Database Models

### 1. UserProfile
Extended user profile with:
- Bio, avatar, phone, address, city
- Location coordinates (latitude/longitude)
- Points system (accumulated through contributions)
- Contributions counter
- Timestamps

### 2. WasteCategory
Defines waste types:
- Name, description, icon, color
- Points per unit (determines rewards for recycling)
- Currently seeded with 6 categories

### 3. CollectionPoint
Physical locations for waste collection:
- Name, description, coordinates
- Address, phone, email
- Operating hours
- Many-to-many relationship with categories
- Currently seeded with 4 points across Burkina Faso

### 4. Contribution
User waste submissions:
- Links user to waste type and collection point
- Quantity (in kg), description, photo
- Auto-calculated points based on waste category
- Timestamps

### 5. Reward
Available rewards users can earn:
- Name, description, icon
- Points required to unlock
- Active/inactive status

### 6. UserReward
Tracks user's earned rewards:
- Can track if redeemed or pending
- Redemption timestamp

### 7. Event
Recycling events:
- Title, description, location
- Date/time range
- Image, active status

### 8. Notification
User notifications:
- Title, message, type
- Read/unread status
- Multiple types: collection, event, reward, achievement

## API Architecture

### Authentication Flow
1. User registers via `/api/register/`
2. User logs in at `/api/token/` to get JWT tokens
3. Access token included in all requests
4. Refresh token used to get new access token when expired
5. Frontend automatically handles token refresh

### ViewSet Pattern
All API endpoints use Django REST Framework viewsets:
- ReadOnlyViewSet: For views (no create/update)
- ModelViewSet: For full CRUD operations
- Custom `@action` decorators for special endpoints

### Response Format
All API responses follow REST conventions:
- `GET` returns data with 200 status
- `POST` returns created data with 201 status
- `PUT/PATCH` returns updated data with 200 status
- `DELETE` returns 204 No Content
- Errors return descriptive error messages with appropriate status codes

## Frontend Architecture

### Navigation Structure
- Stack-based auth routing (Login/Register screens)
- Tab-based app routing (Home, Collection Points, Rewards, Profile)
- Conditional rendering based on authentication state

### Custom Hooks
1. **useAuth** - Manages user authentication state and tokens
2. **useApi** - Generic hook for API calls with loading/error states
3. **useLocation** - Handles geolocation requests

### Service Layer
- **api.ts** - Axios instance with JWT interceptors
- **auth.ts** - Authentication-specific API calls
- **storage.ts** - AsyncStorage wrapper for persistence

### Component Hierarchy
\`\`\`
RootLayout (_layout.tsx)
├── AuthStack (if not authenticated)
│   ├── LoginForm
│   └── RegisterForm
└── AppStack (if authenticated)
    ├── HomeScreen
    │   ├── QuickStats
    │   ├── ActionButtons
    │   └── RecentActivity
    ├── CollectionPointsScreen
    │   ├── MapView
    │   └── PointsList
    ├── RewardsScreen
    │   ├── RewardsList
    │   └── RedeemModal
    └── ProfileScreen
        ├── UserInfo
        ├── ContributionHistory
        └── Settings
\`\`\`

## Data Flow

### Creating a Contribution
1. User selects waste category and collection point
2. Frontend validates and sends to `/api/contributions/`
3. Backend:
   - Creates Contribution record
   - Calculates points (quantity × category.points_per_unit)
   - Updates UserProfile points and count
   - Checks if any rewards unlocked
   - Creates UserReward if new rewards unlocked
4. Frontend updates UI with new points

### User Authentication
1. User enters credentials in login form
2. Frontend POSTs to `/api/token/` with username/password
3. Backend validates and returns access + refresh tokens
4. Frontend stores tokens in AsyncStorage
5. All subsequent requests include Authorization header
6. On 401 response, frontend auto-refreshes token

## Security Measures

### Backend
- JWT authentication with configurable expiration
- CSRF protection enabled
- Password validators (complexity, length, etc.)
- CORS configured for frontend domain only
- Admin panel requires superuser login

### Frontend
- Tokens stored securely in AsyncStorage
- Automatic logout on token expiration
- Input validation before API calls
- Error messages don't expose sensitive data
- HTTPS recommended for production

## Performance Optimizations

### Backend
- Pagination on list endpoints (10 items per page)
- Database indexing via Django Meta options
- Queryset filtering to avoid N+1 queries
- Nearby point calculation using simple distance formula

### Frontend
- Component memoization to prevent unnecessary re-renders
- Custom hooks for data fetching and caching
- Lazy loading of images
- AsyncStorage for local caching

## Scalability Considerations

### For Production
1. Replace SQLite with PostgreSQL
2. Add caching layer (Redis)
3. Implement API rate limiting
4. Use CDN for static files
5. Set up automated backups
6. Monitor with logging/APM tools

### Frontend
1. Code splitting and lazy loading
2. Bundle optimization
3. Push notifications setup
4. Offline support with local storage
\`\`\`

Now let me create a comprehensive setup script:
