# 🔌 ZippyEats - Flutter API Integration Guide

Complete guide for integrating with the Supabase backend.

---

## 🌐 Backend Overview

**Backend Type:** Supabase (PostgreSQL + Auth + REST API)  
**Base URL:** `https://{projectId}.supabase.co/functions/v1/make-server-be29d873`  
**Auth:** Bearer token authentication  

**Status:** ✅ Fully implemented and tested  
**Database:** KV Store (Key-Value) ready for use

---

## 🔐 Authentication Endpoints

### **1. Sign Up**

**Endpoint:** `POST /auth/signup`

```dart
// lib/services/auth_service.dart

Future<Map<String, dynamic>> signUp({
  required String email,
  required String password,
  required String name,
}) async {
  final url = Uri.parse('$baseUrl/auth/signup');
  
  final response = await http.post(
    url,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer $anonKey',
    },
    body: jsonEncode({
      'email': email,
      'password': password,
      'name': name,
    }),
  );
  
  if (response.statusCode == 200) {
    return jsonDecode(response.body);
  } else {
    throw Exception('Sign up failed: ${response.body}');
  }
}
```

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

**Response:**
```json
{
  "user": {
    "id": "uuid-here",
    "email": "user@example.com",
    "user_metadata": {
      "name": "John Doe"
    }
  },
  "message": "Account created! Please check your email to confirm your account before signing in."
}
```

**Note:** Email confirmation required before sign in.

---

### **2. Confirm Email (Testing)**

**Endpoint:** `POST /auth/confirm-email`

```dart
Future<Map<String, dynamic>> confirmEmail(String email) async {
  final url = Uri.parse('$baseUrl/auth/confirm-email');
  
  final response = await http.post(
    url,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer $anonKey',
    },
    body: jsonEncode({'email': email}),
  );
  
  if (response.statusCode == 200) {
    return jsonDecode(response.body);
  } else {
    throw Exception('Email confirmation failed: ${response.body}');
  }
}
```

**Request:**
```json
{
  "email": "user@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Email confirmed successfully! You can now sign in."
}
```

---

### **3. Sign In**

**Endpoint:** `POST /auth/signin`

```dart
Future<Map<String, dynamic>> signIn({
  required String email,
  required String password,
}) async {
  final url = Uri.parse('$baseUrl/auth/signin');
  
  final response = await http.post(
    url,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer $anonKey',
    },
    body: jsonEncode({
      'email': email,
      'password': password,
    }),
  );
  
  if (response.statusCode == 200) {
    final data = jsonDecode(response.body);
    // Store the access token
    await _storeAccessToken(data['session']['access_token']);
    return data;
  } else {
    throw Exception('Sign in failed: ${response.body}');
  }
}
```

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "session": {
    "access_token": "jwt-token-here",
    "refresh_token": "refresh-token-here",
    "expires_in": 3600
  },
  "user": {
    "id": "uuid-here",
    "email": "user@example.com",
    "user_metadata": {
      "name": "John Doe"
    }
  }
}
```

**Important:** Store the `access_token` for authenticated requests.

---

## 🍽️ Restaurant Endpoints

### **4. Get All Restaurants**

**Endpoint:** `GET /restaurants`

```dart
Future<List<Restaurant>> getAllRestaurants() async {
  final url = Uri.parse('$baseUrl/restaurants');
  
  final response = await http.get(
    url,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer $anonKey',
    },
  );
  
  if (response.statusCode == 200) {
    final data = jsonDecode(response.body);
    final List<dynamic> restaurants = data['restaurants'];
    return restaurants.map((json) => Restaurant.fromJson(json)).toList();
  } else {
    throw Exception('Failed to fetch restaurants');
  }
}
```

**Response:**
```json
{
  "restaurants": [
    {
      "id": 3,
      "name": "Sushi Master",
      "image": "https://...",
      "deliveryFee": "3,50 €",
      "deliveryTime": "25 min",
      "rating": 4.7,
      "reviews": "320+",
      "isOpen": true,
      "openingHours": "10:00 AM - 11:00 PM",
      "minimumOrder": "10,00 €"
    }
  ]
}
```

---

### **5. Get Restaurant by ID**

**Endpoint:** `GET /restaurants/:id`

```dart
Future<Restaurant> getRestaurant(int id) async {
  final url = Uri.parse('$baseUrl/restaurants/$id');
  
  final response = await http.get(
    url,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer $anonKey',
    },
  );
  
  if (response.statusCode == 200) {
    final data = jsonDecode(response.body);
    return Restaurant.fromJson(data['restaurant']);
  } else {
    throw Exception('Restaurant not found');
  }
}
```

---

## ⭐ Review Endpoints

### **6. Get Reviews**

**Endpoint:** `GET /reviews/:restaurantId`

```dart
Future<List<Review>> getReviews(int restaurantId) async {
  final url = Uri.parse('$baseUrl/reviews/$restaurantId');
  
  final response = await http.get(
    url,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer $anonKey',
    },
  );
  
  if (response.statusCode == 200) {
    final data = jsonDecode(response.body);
    final List<dynamic> reviews = data['reviews'];
    return reviews.map((json) => Review.fromJson(json)).toList();
  } else {
    throw Exception('Failed to fetch reviews');
  }
}
```

---

### **7. Post Review (Requires Auth)**

**Endpoint:** `POST /reviews`

```dart
Future<Review> postReview({
  required String accessToken,
  required int restaurantId,
  required int rating,
  required String comment,
  List<String>? orderedItems,
}) async {
  final url = Uri.parse('$baseUrl/reviews');
  
  final response = await http.post(
    url,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer $accessToken', // User's access token
    },
    body: jsonEncode({
      'restaurantId': restaurantId,
      'rating': rating,
      'comment': comment,
      'orderedItems': orderedItems,
    }),
  );
  
  if (response.statusCode == 200) {
    final data = jsonDecode(response.body);
    return Review.fromJson(data['review']);
  } else {
    throw Exception('Failed to post review');
  }
}
```

**Request:**
```json
{
  "restaurantId": 3,
  "rating": 5,
  "comment": "Amazing sushi! Fresh and delicious.",
  "orderedItems": ["California Roll", "Salmon Nigiri"]
}
```

---

## ❤️ Favorites Endpoints

### **8. Get Favorites (Requires Auth)**

**Endpoint:** `GET /favorites`

```dart
Future<List<int>> getFavorites(String accessToken) async {
  final url = Uri.parse('$baseUrl/favorites');
  
  final response = await http.get(
    url,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer $accessToken',
    },
  );
  
  if (response.statusCode == 200) {
    final data = jsonDecode(response.body);
    return List<int>.from(data['favorites']);
  } else {
    throw Exception('Failed to fetch favorites');
  }
}
```

**Response:**
```json
{
  "favorites": [3, 5, 7, 12]
}
```

---

### **9. Toggle Favorite (Requires Auth)**

**Endpoint:** `POST /favorites/toggle`

```dart
Future<List<int>> toggleFavorite({
  required String accessToken,
  required int restaurantId,
}) async {
  final url = Uri.parse('$baseUrl/favorites/toggle');
  
  final response = await http.post(
    url,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer $accessToken',
    },
    body: jsonEncode({'restaurantId': restaurantId}),
  );
  
  if (response.statusCode == 200) {
    final data = jsonDecode(response.body);
    return List<int>.from(data['favorites']);
  } else {
    throw Exception('Failed to toggle favorite');
  }
}
```

---

## 📦 Order Endpoints

### **10. Get Orders (Requires Auth)**

**Endpoint:** `GET /orders`

```dart
Future<List<Order>> getOrders(String accessToken) async {
  final url = Uri.parse('$baseUrl/orders');
  
  final response = await http.get(
    url,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer $accessToken',
    },
  );
  
  if (response.statusCode == 200) {
    final data = jsonDecode(response.body);
    final List<dynamic> orders = data['orders'];
    return orders.map((json) => Order.fromJson(json)).toList();
  } else {
    throw Exception('Failed to fetch orders');
  }
}
```

---

### **11. Create Order (Requires Auth)**

**Endpoint:** `POST /orders`

```dart
Future<Order> createOrder({
  required String accessToken,
  required String orderNumber,
  required List<CartItem> items,
  required double total,
  required String restaurantName,
  required String deliveryAddress,
  required String status,
}) async {
  final url = Uri.parse('$baseUrl/orders');
  
  final response = await http.post(
    url,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer $accessToken',
    },
    body: jsonEncode({
      'orderNumber': orderNumber,
      'items': items.map((item) => item.toJson()).toList(),
      'total': total,
      'restaurantName': restaurantName,
      'deliveryAddress': deliveryAddress,
      'status': status,
    }),
  );
  
  if (response.statusCode == 200) {
    final data = jsonDecode(response.body);
    return Order.fromJson(data['order']);
  } else {
    throw Exception('Failed to create order');
  }
}
```

**Request:**
```json
{
  "orderNumber": "12345",
  "items": [
    {
      "id": "item1",
      "name": "California Roll",
      "price": "8,50 €",
      "quantity": 2,
      "image": "https://...",
      "restaurantName": "Sushi Master"
    }
  ],
  "total": 20.50,
  "restaurantName": "Sushi Master",
  "deliveryAddress": "123 Main St, New York, NY 10001",
  "status": "Preparing"
}
```

---

### **12. Update Order Status (Requires Auth)**

**Endpoint:** `PUT /orders/:orderId`

```dart
Future<Order> updateOrderStatus({
  required String accessToken,
  required String orderId,
  required String status,
}) async {
  final url = Uri.parse('$baseUrl/orders/$orderId');
  
  final response = await http.put(
    url,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer $accessToken',
    },
    body: jsonEncode({'status': status}),
  );
  
  if (response.statusCode == 200) {
    final data = jsonDecode(response.body);
    return Order.fromJson(data['order']);
  } else {
    throw Exception('Failed to update order status');
  }
}
```

---

## 🔧 Complete Service Implementation

### **Full API Service Class**

```dart
// lib/services/api_service.dart

import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';
import '../models/restaurant.dart';
import '../models/order.dart';
import '../models/review.dart';
import '../models/cart_item.dart';

class ApiService {
  static const String baseUrl = 
      'https://YOUR_PROJECT_ID.supabase.co/functions/v1/make-server-be29d873';
  static const String anonKey = 'YOUR_SUPABASE_ANON_KEY';
  
  // Singleton pattern
  static final ApiService _instance = ApiService._internal();
  factory ApiService() => _instance;
  ApiService._internal();
  
  String? _accessToken;
  
  // Initialize with stored token
  Future<void> init() async {
    final prefs = await SharedPreferences.getInstance();
    _accessToken = prefs.getString('access_token');
  }
  
  // Store access token
  Future<void> _storeAccessToken(String token) async {
    _accessToken = token;
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('access_token', token);
  }
  
  // Clear access token
  Future<void> clearAccessToken() async {
    _accessToken = null;
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('access_token');
  }
  
  // Get stored access token
  String? get accessToken => _accessToken;
  
  // ===== AUTH METHODS =====
  
  Future<Map<String, dynamic>> signUp({
    required String email,
    required String password,
    required String name,
  }) async {
    final url = Uri.parse('$baseUrl/auth/signup');
    
    final response = await http.post(
      url,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer $anonKey',
      },
      body: jsonEncode({
        'email': email,
        'password': password,
        'name': name,
      }),
    );
    
    if (response.statusCode == 200) {
      return jsonDecode(response.body);
    } else {
      final error = jsonDecode(response.body);
      throw Exception(error['error'] ?? 'Sign up failed');
    }
  }
  
  Future<Map<String, dynamic>> confirmEmail(String email) async {
    final url = Uri.parse('$baseUrl/auth/confirm-email');
    
    final response = await http.post(
      url,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer $anonKey',
      },
      body: jsonEncode({'email': email}),
    );
    
    if (response.statusCode == 200) {
      return jsonDecode(response.body);
    } else {
      final error = jsonDecode(response.body);
      throw Exception(error['error'] ?? 'Email confirmation failed');
    }
  }
  
  Future<Map<String, dynamic>> signIn({
    required String email,
    required String password,
  }) async {
    final url = Uri.parse('$baseUrl/auth/signin');
    
    final response = await http.post(
      url,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer $anonKey',
      },
      body: jsonEncode({
        'email': email,
        'password': password,
      }),
    );
    
    if (response.statusCode == 200) {
      final data = jsonDecode(response.body);
      await _storeAccessToken(data['session']['access_token']);
      return data;
    } else {
      final error = jsonDecode(response.body);
      throw Exception(error['error'] ?? 'Sign in failed');
    }
  }
  
  // ===== RESTAURANT METHODS =====
  
  Future<List<Restaurant>> getAllRestaurants() async {
    final url = Uri.parse('$baseUrl/restaurants');
    
    final response = await http.get(
      url,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer $anonKey',
      },
    );
    
    if (response.statusCode == 200) {
      final data = jsonDecode(response.body);
      final List<dynamic> restaurants = data['restaurants'];
      return restaurants.map((json) => Restaurant.fromJson(json)).toList();
    } else {
      throw Exception('Failed to fetch restaurants');
    }
  }
  
  Future<Restaurant> getRestaurant(int id) async {
    final url = Uri.parse('$baseUrl/restaurants/$id');
    
    final response = await http.get(
      url,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer $anonKey',
      },
    );
    
    if (response.statusCode == 200) {
      final data = jsonDecode(response.body);
      return Restaurant.fromJson(data['restaurant']);
    } else {
      throw Exception('Restaurant not found');
    }
  }
  
  // ===== REVIEW METHODS =====
  
  Future<List<Review>> getReviews(int restaurantId) async {
    final url = Uri.parse('$baseUrl/reviews/$restaurantId');
    
    final response = await http.get(
      url,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer $anonKey',
      },
    );
    
    if (response.statusCode == 200) {
      final data = jsonDecode(response.body);
      final List<dynamic> reviews = data['reviews'];
      return reviews.map((json) => Review.fromJson(json)).toList();
    } else {
      throw Exception('Failed to fetch reviews');
    }
  }
  
  Future<Review> postReview({
    required int restaurantId,
    required int rating,
    required String comment,
    List<String>? orderedItems,
  }) async {
    if (_accessToken == null) {
      throw Exception('Not authenticated');
    }
    
    final url = Uri.parse('$baseUrl/reviews');
    
    final response = await http.post(
      url,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer $_accessToken',
      },
      body: jsonEncode({
        'restaurantId': restaurantId,
        'rating': rating,
        'comment': comment,
        'orderedItems': orderedItems,
      }),
    );
    
    if (response.statusCode == 200) {
      final data = jsonDecode(response.body);
      return Review.fromJson(data['review']);
    } else {
      throw Exception('Failed to post review');
    }
  }
  
  // ===== FAVORITES METHODS =====
  
  Future<List<int>> getFavorites() async {
    if (_accessToken == null) {
      throw Exception('Not authenticated');
    }
    
    final url = Uri.parse('$baseUrl/favorites');
    
    final response = await http.get(
      url,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer $_accessToken',
      },
    );
    
    if (response.statusCode == 200) {
      final data = jsonDecode(response.body);
      return List<int>.from(data['favorites']);
    } else {
      throw Exception('Failed to fetch favorites');
    }
  }
  
  Future<List<int>> toggleFavorite(int restaurantId) async {
    if (_accessToken == null) {
      throw Exception('Not authenticated');
    }
    
    final url = Uri.parse('$baseUrl/favorites/toggle');
    
    final response = await http.post(
      url,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer $_accessToken',
      },
      body: jsonEncode({'restaurantId': restaurantId}),
    );
    
    if (response.statusCode == 200) {
      final data = jsonDecode(response.body);
      return List<int>.from(data['favorites']);
    } else {
      throw Exception('Failed to toggle favorite');
    }
  }
  
  // ===== ORDER METHODS =====
  
  Future<List<Order>> getOrders() async {
    if (_accessToken == null) {
      throw Exception('Not authenticated');
    }
    
    final url = Uri.parse('$baseUrl/orders');
    
    final response = await http.get(
      url,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer $_accessToken',
      },
    );
    
    if (response.statusCode == 200) {
      final data = jsonDecode(response.body);
      final List<dynamic> orders = data['orders'];
      return orders.map((json) => Order.fromJson(json)).toList();
    } else {
      throw Exception('Failed to fetch orders');
    }
  }
  
  Future<Order> createOrder({
    required String orderNumber,
    required List<CartItem> items,
    required double total,
    required String restaurantName,
    required String deliveryAddress,
    required String status,
  }) async {
    if (_accessToken == null) {
      throw Exception('Not authenticated');
    }
    
    final url = Uri.parse('$baseUrl/orders');
    
    final response = await http.post(
      url,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer $_accessToken',
      },
      body: jsonEncode({
        'orderNumber': orderNumber,
        'items': items.map((item) => item.toJson()).toList(),
        'total': total,
        'restaurantName': restaurantName,
        'deliveryAddress': deliveryAddress,
        'status': status,
      }),
    );
    
    if (response.statusCode == 200) {
      final data = jsonDecode(response.body);
      return Order.fromJson(data['order']);
    } else {
      throw Exception('Failed to create order');
    }
  }
  
  Future<Order> updateOrderStatus(String orderId, String status) async {
    if (_accessToken == null) {
      throw Exception('Not authenticated');
    }
    
    final url = Uri.parse('$baseUrl/orders/$orderId');
    
    final response = await http.put(
      url,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer $_accessToken',
      },
      body: jsonEncode({'status': status}),
    );
    
    if (response.statusCode == 200) {
      final data = jsonDecode(response.body);
      return Order.fromJson(data['order']);
    } else {
      throw Exception('Failed to update order status');
    }
  }
  
  // ===== HEALTH CHECK =====
  
  Future<bool> healthCheck() async {
    try {
      final url = Uri.parse('$baseUrl/health');
      final response = await http.get(url);
      return response.statusCode == 200;
    } catch (e) {
      return false;
    }
  }
}
```

---

## 💡 Usage Examples

### **Example 1: Authentication Flow**

```dart
final apiService = ApiService();

// Sign Up
try {
  await apiService.signUp(
    email: 'test@example.com',
    password: 'password123',
    name: 'John Doe',
  );
  
  // Confirm email (for testing)
  await apiService.confirmEmail('test@example.com');
  
  // Sign In
  final result = await apiService.signIn(
    email: 'test@example.com',
    password: 'password123',
  );
  
  print('Signed in: ${result['user']['email']}');
} catch (e) {
  print('Error: $e');
}
```

### **Example 2: Fetching Restaurants**

```dart
try {
  final restaurants = await apiService.getAllRestaurants();
  print('Found ${restaurants.length} restaurants');
  
  for (var restaurant in restaurants) {
    print('${restaurant.name} - Rating: ${restaurant.rating}');
  }
} catch (e) {
  print('Error: $e');
}
```

### **Example 3: Managing Favorites**

```dart
try {
  // Get favorites
  final favorites = await apiService.getFavorites();
  print('User has ${favorites.length} favorites');
  
  // Toggle favorite
  final updated = await apiService.toggleFavorite(3);
  print('Updated favorites: $updated');
} catch (e) {
  print('Error: $e');
}
```

### **Example 4: Creating an Order**

```dart
try {
  final order = await apiService.createOrder(
    orderNumber: '12345',
    items: cartItems,
    total: 45.50,
    restaurantName: 'Sushi Master',
    deliveryAddress: '123 Main St',
    status: 'Preparing',
  );
  
  print('Order created: ${order.orderNumber}');
} catch (e) {
  print('Error: $e');
}
```

---

## 🔄 Error Handling

```dart
// lib/utils/api_error_handler.dart

class ApiException implements Exception {
  final String message;
  final int? statusCode;
  
  ApiException(this.message, [this.statusCode]);
  
  @override
  String toString() => message;
}

class NetworkException extends ApiException {
  NetworkException() : super('No internet connection');
}

class UnauthorizedException extends ApiException {
  UnauthorizedException() : super('Unauthorized', 401);
}

class NotFoundException extends ApiException {
  NotFoundException(String message) : super(message, 404);
}

// Usage in API service
Future<T> _handleRequest<T>(Future<http.Response> Function() request) async {
  try {
    final response = await request();
    
    switch (response.statusCode) {
      case 200:
        return jsonDecode(response.body);
      case 401:
        throw UnauthorizedException();
      case 404:
        throw NotFoundException('Resource not found');
      default:
        final error = jsonDecode(response.body);
        throw ApiException(error['error'] ?? 'Unknown error', response.statusCode);
    }
  } on SocketException {
    throw NetworkException();
  } catch (e) {
    rethrow;
  }
}
```

---

## ✅ Testing API Integration

```dart
// test/services/api_service_test.dart

void main() {
  late ApiService apiService;
  
  setUp(() {
    apiService = ApiService();
  });
  
  group('Authentication', () {
    test('Sign up creates new user', () async {
      final result = await apiService.signUp(
        email: 'test@example.com',
        password: 'password123',
        name: 'Test User',
      );
      
      expect(result['user'], isNotNull);
      expect(result['user']['email'], 'test@example.com');
    });
    
    test('Sign in returns access token', () async {
      final result = await apiService.signIn(
        email: 'test@example.com',
        password: 'password123',
      );
      
      expect(result['session']['access_token'], isNotNull);
    });
  });
  
  group('Restaurants', () {
    test('Get all restaurants returns list', () async {
      final restaurants = await apiService.getAllRestaurants();
      
      expect(restaurants, isList);
      expect(restaurants, isNotEmpty);
    });
  });
}
```

---

**Next:** Continue to `FLUTTER_SCREEN_SPECS.md` for detailed screen implementations! 🎯
