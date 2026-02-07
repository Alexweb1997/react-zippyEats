# Backend Integration Example

## Quick Start: Integrating Backend into ZippyEats

### Step 1: Update Sign Up to Use Backend

Replace the existing `handleSignUp` function in `App.tsx`:

```typescript
// OLD (Frontend only)
const handleSignUp = (name: string, email: string, password: string) => {
  setUserName(name);
  setIsAuthenticated(true);
  setAppState('app');
};

// NEW (With backend)
import * as api from '/src/utils/api';

const [session, setSession] = useState<any>(null);

const handleSignUp = async (name: string, email: string, password: string) => {
  try {
    // Create user in backend
    await api.signUp(email, password, name);
    
    // Sign in to get session
    const { session: newSession, user } = await api.signIn(email, password);
    
    // Update state
    setSession(newSession);
    setUserName(name);
    setIsAuthenticated(true);
    setAppState('app');
    
    // Show success notification
    addNotification({
      id: `notif-${Date.now()}`,
      type: 'success',
      title: 'Welcome to ZippyEats!',
      message: `Account created for ${email}`,
      time: 'Just now',
      read: false,
    });
  } catch (error) {
    console.error('Signup error:', error);
    addNotification({
      id: `notif-${Date.now()}`,
      type: 'error',
      title: 'Signup Failed',
      message: 'Could not create account. Please try again.',
      time: 'Just now',
      read: false,
    });
  }
};
```

### Step 2: Update Sign In to Use Backend

```typescript
// OLD (Frontend only)
const handleSignIn = (email: string, password: string) => {
  setIsAuthenticated(true);
  setAppState('app');
};

// NEW (With backend)
const handleSignIn = async (email: string, password: string) => {
  try {
    const { session: newSession, user } = await api.signIn(email, password);
    
    setSession(newSession);
    setUserName(user.user_metadata?.name || email.split('@')[0]);
    setIsAuthenticated(true);
    setAppState('app');
    
    // Load user data
    await loadUserData(newSession.access_token);
  } catch (error) {
    console.error('Login error:', error);
    addNotification({
      id: `notif-${Date.now()}`,
      type: 'error',
      title: 'Login Failed',
      message: 'Invalid email or password',
      time: 'Just now',
      read: false,
    });
  }
};
```

### Step 3: Load User Data on App Start

```typescript
// Add this useEffect to check for existing session
useEffect(() => {
  const checkSession = async () => {
    try {
      const currentSession = await getCurrentSession();
      if (currentSession) {
        setSession(currentSession);
        setIsAuthenticated(true);
        setAppState('app');
        
        // Load user data
        await loadUserData(currentSession.access_token);
      }
    } catch (error) {
      console.error('Session check error:', error);
    }
  };
  
  if (appState === 'app') {
    checkSession();
  }
}, []);

// Helper function to load user data
const loadUserData = async (accessToken: string) => {
  try {
    // Load favorites
    const { favorites: userFavorites } = await api.getFavorites(accessToken);
    setFavorites(userFavorites || []);
    
    // Load orders
    const { orders: userOrders } = await api.getOrders(accessToken);
    setOrders(userOrders || []);
  } catch (error) {
    console.error('Error loading user data:', error);
  }
};
```

### Step 4: Sync Favorites with Backend

```typescript
// Update toggleFavorite function
const toggleFavorite = async (restaurantId: number) => {
  if (!session) {
    // Not logged in, just update local state
    setFavorites(prev => 
      prev.includes(restaurantId) 
        ? prev.filter(id => id !== restaurantId)
        : [...prev, restaurantId]
    );
    return;
  }
  
  try {
    // Sync with backend
    const { favorites: updatedFavorites } = await api.toggleFavorite(
      session.access_token,
      restaurantId
    );
    setFavorites(updatedFavorites);
  } catch (error) {
    console.error('Toggle favorite error:', error);
    // Fallback to local update
    setFavorites(prev => 
      prev.includes(restaurantId) 
        ? prev.filter(id => id !== restaurantId)
        : [...prev, restaurantId]
    );
  }
};
```

### Step 5: Save Orders to Backend

```typescript
// Update the checkout flow to save orders
const createOrderInBackend = async (orderData: any) => {
  if (!session) return;
  
  try {
    const { order } = await api.createOrder(session.access_token, orderData);
    return order;
  } catch (error) {
    console.error('Create order error:', error);
    throw error;
  }
};

// In your onMakePayment handler
onMakePayment={async () => {
  // ... calculate order total ...
  
  const orderData = {
    orderNumber: `${Math.floor(Math.random() * 90000) + 10000}`,
    date: now.toLocaleString('en-US', { ... }),
    status: 'Preparing',
    items: cartItems,
    total: orderTotal,
    restaurantName: cartItems[0]?.restaurantName || 'Restaurant',
    deliveryAddress: '123 Main Street, Apt 4B, New York, NY 10001',
    deliveryTime: '25-35 min',
  };
  
  try {
    // Save to backend
    const savedOrder = await createOrderInBackend(orderData);
    
    // Add to local state
    setOrders(prev => [savedOrder, ...prev]);
    
    // Clear cart
    clearCart();
    
    // Navigate and notify
    setActiveTab('home');
    addNotification({ ... });
  } catch (error) {
    console.error('Order creation failed:', error);
    // Show error to user
  }
}}
```

### Step 6: Save Reviews to Backend

```typescript
// Update the review submission in LeaveReviewScreen
onSubmit={async (rating, comment) => {
  if (!session) return;
  
  try {
    // Extract order items for the review
    const orderedItems = selectedOrder?.items?.map(item => item.name) || [];
    
    // Post review to backend
    await api.postReview(
      session.access_token,
      selectedRestaurant.id,
      rating,
      comment,
      orderedItems
    );
    
    // Show success notification
    addNotification({
      id: `notif-${Date.now()}`,
      type: 'success',
      title: 'Review Submitted!',
      message: `Thank you for your ${rating}-star review!`,
      time: 'Just now',
      read: false,
    });
    
    setActiveTab('restaurantReviews');
  } catch (error) {
    console.error('Review submission error:', error);
    addNotification({
      id: `notif-${Date.now()}`,
      type: 'error',
      title: 'Review Failed',
      message: 'Could not submit review. Please try again.',
      time: 'Just now',
      read: false,
    });
  }
}}
```

### Step 7: Load Restaurants from Backend (Optional)

```typescript
// Initialize app with backend data
useEffect(() => {
  const initializeApp = async () => {
    try {
      // Initialize sample data (call once)
      await api.initializeData();
      
      // Load restaurants from backend
      const { restaurants: backendRestaurants } = await api.getAllRestaurants();
      
      if (backendRestaurants && backendRestaurants.length > 0) {
        // Use backend data instead of hardcoded data
        setAllRestaurants(backendRestaurants);
      }
    } catch (error) {
      console.error('App initialization error:', error);
      // Continue with hardcoded data as fallback
    }
  };
  
  initializeApp();
}, []);
```

---

## Complete Example: Updated App.tsx Structure

```typescript
import { useState, useEffect } from 'react';
import * as api from '/src/utils/api';
import { getCurrentSession } from '/src/utils/supabase/client';

export default function App() {
  const [session, setSession] = useState<any>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  // ... other state ...

  // Check for existing session on mount
  useEffect(() => {
    const checkSession = async () => {
      try {
        const currentSession = await getCurrentSession();
        if (currentSession) {
          setSession(currentSession);
          setIsAuthenticated(true);
          setAppState('app');
          await loadUserData(currentSession.access_token);
        }
      } catch (error) {
        console.error('Session check error:', error);
      }
    };
    
    checkSession();
  }, []);

  // Load user data helper
  const loadUserData = async (accessToken: string) => {
    try {
      const [favoritesRes, ordersRes] = await Promise.all([
        api.getFavorites(accessToken),
        api.getOrders(accessToken)
      ]);
      
      setFavorites(favoritesRes.favorites || []);
      setOrders(ordersRes.orders || []);
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  // Backend-integrated auth handlers
  const handleSignUp = async (name: string, email: string, password: string) => {
    try {
      await api.signUp(email, password, name);
      const { session: newSession } = await api.signIn(email, password);
      
      setSession(newSession);
      setUserName(name);
      setIsAuthenticated(true);
      setAppState('app');
    } catch (error) {
      console.error('Signup error:', error);
      // Show error to user
    }
  };

  const handleSignIn = async (email: string, password: string) => {
    try {
      const { session: newSession, user } = await api.signIn(email, password);
      
      setSession(newSession);
      setUserName(user.user_metadata?.name || email.split('@')[0]);
      setIsAuthenticated(true);
      setAppState('app');
      
      await loadUserData(newSession.access_token);
    } catch (error) {
      console.error('Login error:', error);
      // Show error to user
    }
  };

  // Backend-integrated favorites
  const toggleFavorite = async (restaurantId: number) => {
    if (session) {
      try {
        const { favorites: updated } = await api.toggleFavorite(
          session.access_token,
          restaurantId
        );
        setFavorites(updated);
      } catch (error) {
        console.error('Toggle favorite error:', error);
      }
    } else {
      // Local-only if not authenticated
      setFavorites(prev => 
        prev.includes(restaurantId) 
          ? prev.filter(id => id !== restaurantId)
          : [...prev, restaurantId]
      );
    }
  };

  // ... rest of your app ...
}
```

---

## Testing the Integration

### 1. Test Authentication
```
1. Go to Sign Up screen
2. Enter email, password, and name
3. Click Sign Up
4. Check if you're redirected to app
5. Check console for success message
```

### 2. Test Favorites
```
1. Sign in
2. Click heart icon on a restaurant
3. Refresh the page
4. Check if favorite persists
```

### 3. Test Orders
```
1. Add items to cart
2. Complete checkout
3. Check if order appears in Orders tab
4. Refresh page and verify order persists
```

### 4. Test Reviews
```
1. Go to a delivered order
2. Click "Leave Review"
3. Rate and write comment
4. Submit review
5. View restaurant reviews to see your review
```

---

## 🎉 You're All Set!

Your ZippyEats app now has a fully functional backend with:
- ✅ User authentication
- ✅ Persistent data storage
- ✅ Reviews & ratings
- ✅ Order history
- ✅ Favorites sync

**Happy coding!** 🚀
