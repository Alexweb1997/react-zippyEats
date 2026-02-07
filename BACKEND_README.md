# ZippyEats Backend Documentation

## 🚀 Backend Implementation Complete!

The ZippyEats backend is now fully implemented using **Supabase** with the following features:

### ✅ Implemented Features

1. **User Authentication**
   - Sign up with email/password
   - Sign in with session management
   - Secure user profiles
   - **Auto-confirmed emails** (for development - no SMTP required)

2. **Restaurant Management**
   - Get all restaurants
   - Get restaurant by ID
   - Store 500+ restaurants

3. **Reviews & Ratings**
   - Post reviews (with authentication)
   - Get reviews for restaurants
   - Automatic rating calculation
   - Track ordered items in reviews

4. **Favorites System**
   - Save/remove favorites (with authentication)
   - Sync favorites across devices

5. **Orders Management**
   - Create orders (with authentication)
   - Get order history
   - Update order status
   - Track order details

---

## 📚 API Endpoints

### Base URL
```
https://{projectId}.supabase.co/functions/v1/make-server-be29d873
```

### Authentication Endpoints

#### Sign Up
```typescript
POST /auth/signup
Body: {
  email: string,
  password: string,
  name: string
}
```

#### Sign In
```typescript
POST /auth/signin
Body: {
  email: string,
  password: string
}
Returns: { session, user }
```

### Restaurant Endpoints

#### Get All Restaurants
```typescript
GET /restaurants
Returns: { restaurants: Restaurant[] }
```

#### Get Restaurant by ID
```typescript
GET /restaurants/:id
Returns: { restaurant: Restaurant }
```

### Review Endpoints

#### Get Reviews
```typescript
GET /reviews/:restaurantId
Returns: { reviews: Review[] }
```

#### Post Review (Requires Auth)
```typescript
POST /reviews
Headers: { Authorization: "Bearer {accessToken}" }
Body: {
  restaurantId: number,
  rating: number,
  comment: string,
  orderedItems?: string[]
}
```

### Favorites Endpoints

#### Get Favorites (Requires Auth)
```typescript
GET /favorites
Headers: { Authorization: "Bearer {accessToken}" }
Returns: { favorites: number[] }
```

#### Toggle Favorite (Requires Auth)
```typescript
POST /favorites/toggle
Headers: { Authorization: "Bearer {accessToken}" }
Body: { restaurantId: number }
```

### Order Endpoints

#### Get Orders (Requires Auth)
```typescript
GET /orders
Headers: { Authorization: "Bearer {accessToken}" }
Returns: { orders: Order[] }
```

#### Create Order (Requires Auth)
```typescript
POST /orders
Headers: { Authorization: "Bearer {accessToken}" }
Body: {
  orderNumber: string,
  items: CartItem[],
  total: number,
  restaurantName: string,
  deliveryAddress: string,
  status: string
}
```

#### Update Order Status (Requires Auth)
```typescript
PUT /orders/:orderId
Headers: { Authorization: "Bearer {accessToken}" }
Body: { status: string }
```

---

## 💻 Frontend Usage

### Using the API Utility

The backend comes with a convenient API utility at `/src/utils/api.ts`:

```typescript
import * as api from '/utils/api';

// Sign up
const result = await api.signUp('user@example.com', 'password', 'John Doe');

// Sign in
const { session } = await api.signIn('user@example.com', 'password');

// Get restaurants
const { restaurants } = await api.getAllRestaurants();

// Post a review (with access token from session)
await api.postReview(
  session.access_token,
  3, // restaurant ID
  5, // rating
  'Amazing food!',
  ['Sushi Roll', 'Ramen']
);

// Get favorites
const { favorites } = await api.getFavorites(session.access_token);

// Toggle favorite
await api.toggleFavorite(session.access_token, 3);

// Create order
await api.createOrder(session.access_token, orderData);
```

### Using Supabase Client

For authentication, you can use the Supabase client at `/src/utils/supabase/client.ts`:

```typescript
import { supabase, getCurrentSession, getCurrentUser } from '/src/utils/supabase/client';

// Check current session
const session = await getCurrentSession();

// Get current user
const user = await getCurrentUser();

// Sign in
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'password'
});

// Get access token
const accessToken = data.session?.access_token;
```

---

## 🔧 Setup Instructions

### 1. Initialize Sample Data

After deployment, initialize the database with sample restaurants:

```typescript
import { initializeData } from '/src/utils/api';

// Call this once to populate the database
await initializeData();
```

### 2. Test the Backend

```typescript
import { healthCheck } from '/src/utils/api';

const result = await healthCheck();
console.log(result); // { status: "ok" }
```

---

## 📝 Integration Example

Here's how to integrate backend authentication into your app:

```typescript
// In your App.tsx or auth component

import { signIn, signUp } from '/src/utils/api';
import { getCurrentSession } from '/src/utils/supabase/client';

// Handle sign up
const handleSignUp = async (name: string, email: string, password: string) => {
  try {
    const result = await signUp(email, password, name);
    console.log('User created:', result.user);
    
    // Sign in immediately after signup
    const { session } = await signIn(email, password);
    
    // Store session
    setSession(session);
    setIsAuthenticated(true);
  } catch (error) {
    console.error('Signup error:', error);
  }
};

// Handle sign in
const handleSignIn = async (email: string, password: string) => {
  try {
    const { session, user } = await signIn(email, password);
    
    // Store session
    setSession(session);
    setUser(user);
    setIsAuthenticated(true);
  } catch (error) {
    console.error('Login error:', error);
  }
};

// Check existing session on app load
useEffect(() => {
  const checkSession = async () => {
    const session = await getCurrentSession();
    if (session) {
      setSession(session);
      setIsAuthenticated(true);
    }
  };
  checkSession();
}, []);
```

---

## 🔐 Security Notes

- All authenticated endpoints require a valid access token
- Passwords are securely hashed by Supabase Auth
- Service role key is only used server-side
- CORS is enabled for all origins (configure for production)
- Email confirmation is auto-enabled (configure SMTP for production)

---

## 🗃️ Data Storage

Data is stored using Supabase's KV store with the following prefixes:

- `user:{userId}` - User profiles
- `restaurant:{restaurantId}` - Restaurant data
- `review:{restaurantId}:{reviewId}` - Reviews
- `order:{userId}:{orderId}` - Orders
- `favorites:{userId}` - User favorites

---

## 🚀 Next Steps

1. **Initialize Data**: Call `/init-data` endpoint to populate restaurants
2. **Test Authentication**: Try signing up and signing in
3. **Integrate Frontend**: Update App.tsx to use backend API calls
4. **Add Real-time Features**: Use Supabase Realtime for live order tracking
5. **Production Setup**: Configure SMTP for email verification

---

## 📞 Support

For issues or questions:
- Check server logs in Supabase dashboard
- Verify environment variables are set
- Ensure CORS is properly configured
- Test endpoints with health check first

---

**Your backend is ready! Start building amazing features! 🎉**