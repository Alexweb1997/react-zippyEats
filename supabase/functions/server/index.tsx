import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Create Supabase client
const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
);

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-be29d873/health", (c) => {
  return c.json({ status: "ok" });
});

// ============= AUTH ENDPOINTS =============

// Sign up endpoint
app.post("/make-server-be29d873/auth/signup", async (c) => {
  try {
    const { email, password, name } = await c.req.json();

    console.log("Signup attempt for:", email);

    // Create user with Supabase Auth
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name },
      // Require email confirmation - user must confirm before signing in
      email_confirm: false
    });

    if (error) {
      console.log("Signup error:", error);
      return c.json({ error: error.message }, 400);
    }

    console.log("User created successfully:", data.user.id);

    // Store user profile in KV with unverified status
    await kv.set(`user:${data.user.id}`, {
      id: data.user.id,
      email,
      name,
      emailVerified: false,
      createdAt: new Date().toISOString(),
    });

    // Store pending confirmation for testing (allows manual confirmation)
    const pendingData = {
      userId: data.user.id,
      email,
      name,
      createdAt: new Date().toISOString(),
    };
    
    await kv.set(`pending_confirmation:${email}`, pendingData);
    console.log("Pending confirmation stored for:", email);

    return c.json({ 
      user: data.user,
      message: "Account created! Please check your email to confirm your account before signing in." 
    });
  } catch (error) {
    console.log("Signup error:", error);
    return c.json({ error: "Failed to create user" }, 500);
  }
});

// Manual email confirmation endpoint (for testing without SMTP)
app.post("/make-server-be29d873/auth/confirm-email", async (c) => {
  try {
    const { email } = await c.req.json();

    console.log("Email confirmation attempt for:", email);

    // Get pending confirmation
    const pending = await kv.get(`pending_confirmation:${email}`);
    
    console.log("Pending confirmation data:", pending);

    if (!pending) {
      console.log("No pending confirmation found for:", email);
      // List all pending confirmations for debugging
      const allPending = await kv.getByPrefix("pending_confirmation:");
      console.log("All pending confirmations:", allPending);
      
      return c.json({ 
        error: "No pending confirmation found for this email. Please sign up first.",
        debug: { 
          email,
          pendingCount: allPending?.length || 0 
        }
      }, 404);
    }

    console.log("Confirming email for user:", pending.userId);

    // Manually confirm the user's email in Supabase
    const { data, error } = await supabase.auth.admin.updateUserById(
      pending.userId,
      { email_confirm: true }
    );

    if (error) {
      console.log("Email confirmation error:", error);
      return c.json({ error: error.message }, 400);
    }

    console.log("Email confirmed in Supabase for user:", pending.userId);

    // Update user profile to verified
    const updatedUser = {
      id: pending.userId,
      email: pending.email,
      name: pending.name,
      emailVerified: true,
      createdAt: pending.createdAt,
      confirmedAt: new Date().toISOString(),
    };
    
    await kv.set(`user:${pending.userId}`, updatedUser);
    console.log("User profile updated to verified");

    // Remove pending confirmation
    await kv.del(`pending_confirmation:${email}`);
    console.log("Pending confirmation removed");

    return c.json({ 
      success: true,
      message: "Email confirmed successfully! You can now sign in." 
    });
  } catch (error) {
    console.log("Email confirmation error:", error);
    return c.json({ error: "Failed to confirm email" }, 500);
  }
});

// Sign in endpoint
app.post("/make-server-be29d873/auth/signin", async (c) => {
  try {
    const { email, password } = await c.req.json();

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.log("Signin error:", error);
      return c.json({ error: error.message }, 400);
    }

    return c.json({ 
      session: data.session,
      user: data.user 
    });
  } catch (error) {
    console.log("Signin error:", error);
    return c.json({ error: "Failed to sign in" }, 500);
  }
});

// ============= RESTAURANTS ENDPOINTS =============

// Get all restaurants
app.get("/make-server-be29d873/restaurants", async (c) => {
  try {
    const restaurants = await kv.getByPrefix("restaurant:");
    return c.json({ restaurants: restaurants || [] });
  } catch (error) {
    console.log("Get restaurants error:", error);
    return c.json({ error: "Failed to fetch restaurants" }, 500);
  }
});

// Get restaurant by ID
app.get("/make-server-be29d873/restaurants/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const restaurant = await kv.get(`restaurant:${id}`);
    
    if (!restaurant) {
      return c.json({ error: "Restaurant not found" }, 404);
    }

    return c.json({ restaurant });
  } catch (error) {
    console.log("Get restaurant error:", error);
    return c.json({ error: "Failed to fetch restaurant" }, 500);
  }
});

// ============= REVIEWS ENDPOINTS =============

// Get reviews for a restaurant
app.get("/make-server-be29d873/reviews/:restaurantId", async (c) => {
  try {
    const restaurantId = c.req.param("restaurantId");
    const reviews = await kv.getByPrefix(`review:${restaurantId}:`);
    
    return c.json({ reviews: reviews || [] });
  } catch (error) {
    console.log("Get reviews error:", error);
    return c.json({ error: "Failed to fetch reviews" }, 500);
  }
});

// Post a review (requires auth)
app.post("/make-server-be29d873/reviews", async (c) => {
  try {
    const accessToken = c.req.header("Authorization")?.split(" ")[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);

    if (!user) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const { restaurantId, rating, comment, orderedItems } = await c.req.json();

    // Get user profile
    const userProfile = await kv.get(`user:${user.id}`);

    const reviewId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const review = {
      id: reviewId,
      restaurantId,
      userId: user.id,
      userName: userProfile?.name || user.email?.split("@")[0] || "Anonymous",
      rating,
      comment,
      orderedItems,
      likes: 0,
      createdAt: new Date().toISOString(),
    };

    await kv.set(`review:${restaurantId}:${reviewId}`, review);

    // Update restaurant rating
    const restaurant = await kv.get(`restaurant:${restaurantId}`);
    if (restaurant) {
      const reviews = await kv.getByPrefix(`review:${restaurantId}:`);
      const totalReviews = reviews.length;
      const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews;
      
      await kv.set(`restaurant:${restaurantId}`, {
        ...restaurant,
        rating: Number(avgRating.toFixed(1)),
        reviews: `${totalReviews}+`,
      });
    }

    return c.json({ review, message: "Review posted successfully" });
  } catch (error) {
    console.log("Post review error:", error);
    return c.json({ error: "Failed to post review" }, 500);
  }
});

// ============= FAVORITES ENDPOINTS =============

// Get user favorites (requires auth)
app.get("/make-server-be29d873/favorites", async (c) => {
  try {
    const accessToken = c.req.header("Authorization")?.split(" ")[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);

    if (!user) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const favorites = await kv.get(`favorites:${user.id}`) || [];
    return c.json({ favorites });
  } catch (error) {
    console.log("Get favorites error:", error);
    return c.json({ error: "Failed to fetch favorites" }, 500);
  }
});

// Toggle favorite (requires auth)
app.post("/make-server-be29d873/favorites/toggle", async (c) => {
  try {
    const accessToken = c.req.header("Authorization")?.split(" ")[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);

    if (!user) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const { restaurantId } = await c.req.json();
    const favorites = await kv.get(`favorites:${user.id}`) || [];
    
    let updatedFavorites;
    if (favorites.includes(restaurantId)) {
      updatedFavorites = favorites.filter((id: number) => id !== restaurantId);
    } else {
      updatedFavorites = [...favorites, restaurantId];
    }

    await kv.set(`favorites:${user.id}`, updatedFavorites);

    return c.json({ favorites: updatedFavorites });
  } catch (error) {
    console.log("Toggle favorite error:", error);
    return c.json({ error: "Failed to toggle favorite" }, 500);
  }
});

// ============= ORDERS ENDPOINTS =============

// Get user orders (requires auth)
app.get("/make-server-be29d873/orders", async (c) => {
  try {
    const accessToken = c.req.header("Authorization")?.split(" ")[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);

    if (!user) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const orders = await kv.getByPrefix(`order:${user.id}:`);
    return c.json({ orders: orders || [] });
  } catch (error) {
    console.log("Get orders error:", error);
    return c.json({ error: "Failed to fetch orders" }, 500);
  }
});

// Create order (requires auth)
app.post("/make-server-be29d873/orders", async (c) => {
  try {
    const accessToken = c.req.header("Authorization")?.split(" ")[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);

    if (!user) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const orderData = await c.req.json();
    const orderId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    const order = {
      ...orderData,
      id: orderId,
      userId: user.id,
      createdAt: new Date().toISOString(),
    };

    await kv.set(`order:${user.id}:${orderId}`, order);

    return c.json({ order, message: "Order created successfully" });
  } catch (error) {
    console.log("Create order error:", error);
    return c.json({ error: "Failed to create order" }, 500);
  }
});

// Update order status (requires auth)
app.put("/make-server-be29d873/orders/:orderId", async (c) => {
  try {
    const accessToken = c.req.header("Authorization")?.split(" ")[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);

    if (!user) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const orderId = c.req.param("orderId");
    const { status } = await c.req.json();

    const order = await kv.get(`order:${user.id}:${orderId}`);
    if (!order) {
      return c.json({ error: "Order not found" }, 404);
    }

    const updatedOrder = { ...order, status };
    await kv.set(`order:${user.id}:${orderId}`, updatedOrder);

    return c.json({ order: updatedOrder });
  } catch (error) {
    console.log("Update order error:", error);
    return c.json({ error: "Failed to update order" }, 500);
  }
});

// ============= INITIALIZATION =============

// Initialize database with sample restaurants
app.post("/make-server-be29d873/init-data", async (c) => {
  try {
    // Check if already initialized
    const existing = await kv.get("restaurant:3");
    if (existing) {
      return c.json({ message: "Data already initialized" });
    }

    // Sample restaurants data
    const sampleRestaurants = [
      {
        id: 3,
        name: 'Sushi Master',
        image: 'https://images.unsplash.com/photo-1725122194872-ace87e5a1a8d',
        deliveryFee: '3,50 €',
        deliveryTime: '25 min',
        rating: 4.7,
        reviews: '320+',
        isOpen: true,
        openingHours: '10:00 AM - 11:00 PM',
        minimumOrder: '10,00 €',
      },
      {
        id: 4,
        name: 'Taco Fiesta',
        image: 'https://images.unsplash.com/photo-1688845465690-e5ea24774fd5',
        deliveryFee: '2,99 €',
        deliveryTime: '18 min',
        rating: 4.6,
        reviews: '200+',
        isOpen: true,
        openingHours: '11:00 AM - 10:00 PM',
        minimumOrder: '12,00 €',
      },
      // Add more restaurants as needed
    ];

    // Store restaurants
    for (const restaurant of sampleRestaurants) {
      await kv.set(`restaurant:${restaurant.id}`, restaurant);
    }

    return c.json({ 
      message: "Data initialized successfully",
      count: sampleRestaurants.length 
    });
  } catch (error) {
    console.log("Init data error:", error);
    return c.json({ error: "Failed to initialize data" }, 500);
  }
});

Deno.serve(app.fetch);