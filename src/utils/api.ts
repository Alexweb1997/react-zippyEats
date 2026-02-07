import { projectId, publicAnonKey } from '/utils/supabase/info';

const BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-be29d873`;

// Helper function to make API calls
async function apiCall(endpoint: string, options: RequestInit = {}) {
  const url = `${BASE_URL}${endpoint}`;
  
  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${publicAnonKey}`,
    ...options.headers,
  };

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'API request failed');
    }

    return await response.json();
  } catch (error) {
    console.error(`API Error (${endpoint}):`, error);
    throw error;
  }
}

// ============= AUTH API =============

export async function signUp(email: string, password: string, name: string) {
  return apiCall('/auth/signup', {
    method: 'POST',
    body: JSON.stringify({ email, password, name }),
  });
}

export async function signIn(email: string, password: string) {
  return apiCall('/auth/signin', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

// Confirm email (for testing without SMTP)
export async function confirmEmail(email: string) {
  return apiCall('/auth/confirm-email', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}

// ============= RESTAURANTS API =============

export async function getAllRestaurants() {
  return apiCall('/restaurants');
}

export async function getRestaurant(id: number) {
  return apiCall(`/restaurants/${id}`);
}

// ============= REVIEWS API =============

export async function getReviews(restaurantId: number) {
  return apiCall(`/reviews/${restaurantId}`);
}

export async function postReview(
  accessToken: string,
  restaurantId: number,
  rating: number,
  comment: string,
  orderedItems?: string[]
) {
  return apiCall('/reviews', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
    },
    body: JSON.stringify({ restaurantId, rating, comment, orderedItems }),
  });
}

// ============= FAVORITES API =============

export async function getFavorites(accessToken: string) {
  return apiCall('/favorites', {
    headers: {
      'Authorization': `Bearer ${accessToken}`,
    },
  });
}

export async function toggleFavorite(accessToken: string, restaurantId: number) {
  return apiCall('/favorites/toggle', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
    },
    body: JSON.stringify({ restaurantId }),
  });
}

// ============= ORDERS API =============

export async function getOrders(accessToken: string) {
  return apiCall('/orders', {
    headers: {
      'Authorization': `Bearer ${accessToken}`,
    },
  });
}

export async function createOrder(accessToken: string, orderData: any) {
  return apiCall('/orders', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
    },
    body: JSON.stringify(orderData),
  });
}

export async function updateOrderStatus(
  accessToken: string,
  orderId: string,
  status: string
) {
  return apiCall(`/orders/${orderId}`, {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
    },
    body: JSON.stringify({ status }),
  });
}

// ============= INITIALIZATION API =============

export async function initializeData() {
  return apiCall('/init-data', {
    method: 'POST',
  });
}

// ============= HEALTH CHECK =============

export async function healthCheck() {
  return apiCall('/health');
}