# 🚀 ZippyEats - Flutter Migration Guide

## 📋 Overview

This document provides complete specifications for rebuilding the ZippyEats food delivery app in Flutter/Dart.

**Current App:** React/TypeScript Web App  
**Target App:** Flutter Mobile App (iOS + Android)  
**Backend:** Supabase (already implemented, ready to use)

---

## 🎯 Project Scope

### **What You're Building**

A full-featured food delivery mobile app with:
- ✅ 25+ screens
- ✅ Complete authentication flow
- ✅ 500 restaurants
- ✅ Cart & checkout system
- ✅ Order management
- ✅ Reviews & ratings
- ✅ Favorites system
- ✅ User profile management
- ✅ Payment card management
- ✅ Push notifications

### **Technical Stack**

```yaml
Frontend:
  - Flutter 3.x
  - Dart 3.x
  
Backend:
  - Supabase (PostgreSQL + Auth + Storage)
  - Already implemented and ready
  
State Management:
  - Riverpod (recommended) or Provider or Bloc
  
Key Packages:
  - supabase_flutter
  - flutter_riverpod (or provider)
  - go_router (navigation)
  - cached_network_image
  - flutter_svg
  - shared_preferences
```

---

## 🎨 Design System

### **Colors**

```dart
// lib/theme/app_colors.dart

class AppColors {
  // Primary Gradient
  static const Color primaryOrange = Color(0xFFF97316);
  static const Color primaryRed = Color(0xFFDC2626);
  
  // Gradients
  static const LinearGradient primaryGradient = LinearGradient(
    colors: [primaryOrange, primaryRed],
    begin: Alignment.centerLeft,
    end: Alignment.centerRight,
  );
  
  // Backgrounds
  static const Color background = Color(0xFFF9FAFB);      // Gray 50
  static const Color cardBackground = Color(0xFFFFFFFF);  // White
  
  // Text
  static const Color textPrimary = Color(0xFF111827);     // Gray 900
  static const Color textSecondary = Color(0xFF6B7280);   // Gray 600
  static const Color textDisabled = Color(0xFF9CA3AF);    // Gray 400
  
  // States
  static const Color success = Color(0xFF10B981);         // Green 500
  static const Color error = Color(0xFFEF4444);           // Red 500
  static const Color warning = Color(0xFFF59E0B);         // Amber 500
  static const Color info = Color(0xFF3B82F6);            // Blue 500
  
  // UI Elements
  static const Color border = Color(0xFFE5E7EB);          // Gray 200
  static const Color divider = Color(0xFFF3F4F6);         // Gray 100
  static const Color shadow = Color(0x1A000000);          // Black 10%
}
```

### **Typography**

```dart
// lib/theme/app_text_styles.dart

class AppTextStyles {
  // Headings
  static const TextStyle h1 = TextStyle(
    fontSize: 32,
    fontWeight: FontWeight.w700,
    color: AppColors.textPrimary,
    height: 1.2,
  );
  
  static const TextStyle h2 = TextStyle(
    fontSize: 24,
    fontWeight: FontWeight.w700,
    color: AppColors.textPrimary,
    height: 1.3,
  );
  
  static const TextStyle h3 = TextStyle(
    fontSize: 20,
    fontWeight: FontWeight.w600,
    color: AppColors.textPrimary,
    height: 1.4,
  );
  
  // Body Text
  static const TextStyle bodyLarge = TextStyle(
    fontSize: 16,
    fontWeight: FontWeight.w400,
    color: AppColors.textPrimary,
    height: 1.5,
  );
  
  static const TextStyle body = TextStyle(
    fontSize: 14,
    fontWeight: FontWeight.w400,
    color: AppColors.textPrimary,
    height: 1.5,
  );
  
  static const TextStyle bodySmall = TextStyle(
    fontSize: 12,
    fontWeight: FontWeight.w400,
    color: AppColors.textSecondary,
    height: 1.4,
  );
  
  // Labels
  static const TextStyle label = TextStyle(
    fontSize: 14,
    fontWeight: FontWeight.w600,
    color: AppColors.textPrimary,
  );
  
  static const TextStyle labelSmall = TextStyle(
    fontSize: 12,
    fontWeight: FontWeight.w600,
    color: AppColors.textPrimary,
  );
  
  // Buttons
  static const TextStyle button = TextStyle(
    fontSize: 16,
    fontWeight: FontWeight.w700,
    color: Colors.white,
    letterSpacing: 0.5,
  );
}
```

### **Spacing System**

```dart
// lib/theme/app_spacing.dart

class AppSpacing {
  static const double xs = 4.0;
  static const double sm = 8.0;
  static const double md = 16.0;
  static const double lg = 24.0;
  static const double xl = 32.0;
  static const double xxl = 48.0;
  
  // Specific Use Cases
  static const double cardPadding = 16.0;
  static const double screenPadding = 16.0;
  static const double cardBorderRadius = 16.0;
  static const double buttonHeight = 56.0;
  static const double iconSize = 24.0;
  static const double avatarSize = 48.0;
}
```

### **Theme Configuration**

```dart
// lib/theme/app_theme.dart

import 'package:flutter/material.dart';
import 'app_colors.dart';
import 'app_text_styles.dart';

class AppTheme {
  static ThemeData get lightTheme {
    return ThemeData(
      useMaterial3: true,
      colorScheme: ColorScheme.fromSeed(
        seedColor: AppColors.primaryOrange,
        primary: AppColors.primaryOrange,
        secondary: AppColors.primaryRed,
        background: AppColors.background,
        surface: AppColors.cardBackground,
      ),
      scaffoldBackgroundColor: AppColors.background,
      fontFamily: 'Inter', // or your preferred font
      
      // Text Theme
      textTheme: const TextTheme(
        displayLarge: AppTextStyles.h1,
        displayMedium: AppTextStyles.h2,
        displaySmall: AppTextStyles.h3,
        bodyLarge: AppTextStyles.bodyLarge,
        bodyMedium: AppTextStyles.body,
        bodySmall: AppTextStyles.bodySmall,
        labelLarge: AppTextStyles.label,
      ),
      
      // App Bar Theme
      appBarTheme: const AppBarTheme(
        elevation: 0,
        backgroundColor: Colors.white,
        foregroundColor: AppColors.textPrimary,
        centerTitle: true,
        titleTextStyle: AppTextStyles.h3,
      ),
      
      // Elevated Button Theme
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: AppColors.primaryOrange,
          foregroundColor: Colors.white,
          textStyle: AppTextStyles.button,
          padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 16),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(28),
          ),
          elevation: 4,
        ),
      ),
      
      // Input Decoration Theme
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: Colors.white,
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: const BorderSide(color: AppColors.border),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: const BorderSide(color: AppColors.border),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: const BorderSide(
            color: AppColors.primaryOrange,
            width: 2,
          ),
        ),
        errorBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: const BorderSide(color: AppColors.error),
        ),
        contentPadding: const EdgeInsets.all(16),
      ),
      
      // Card Theme
      cardTheme: CardTheme(
        elevation: 2,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(AppSpacing.cardBorderRadius),
        ),
        color: AppColors.cardBackground,
      ),
    );
  }
}
```

---

## 📱 Screen List & Navigation

### **Complete Screen Inventory (25 Screens)**

```dart
// lib/routes/app_routes.dart

class AppRoutes {
  // Auth Flow
  static const String splash = '/';
  static const String getStarted = '/get-started';
  static const String signUp = '/sign-up';
  static const String signIn = '/sign-in';
  static const String emailConfirmation = '/email-confirmation';
  
  // Main App (Bottom Navigation)
  static const String home = '/home';
  static const String search = '/search';
  static const String favorites = '/favorites';
  static const String orders = '/orders';
  static const String cart = '/cart';
  
  // Restaurant
  static const String restaurantDetail = '/restaurant/:id';
  static const String restaurantReviews = '/restaurant/:id/reviews';
  static const String leaveReview = '/restaurant/:id/leave-review';
  static const String featuredRestaurants = '/featured/:type';
  static const String allStores = '/all-stores';
  
  // Checkout
  static const String checkout = '/checkout';
  static const String payment = '/payment';
  
  // Orders
  static const String orderDetail = '/order/:id';
  static const String orderTracking = '/order/:id/tracking';
  
  // Profile & Settings
  static const String profile = '/profile';
  static const String editProfile = '/profile/edit';
  static const String paymentMethods = '/profile/payment-methods';
  static const String deliveryAddresses = '/profile/addresses';
  static const String vouchers = '/profile/vouchers';
  static const String dietaryPreferences = '/profile/dietary';
  static const String notificationSettings = '/profile/notifications';
  static const String languageRegion = '/profile/language';
  static const String customerSupport = '/profile/support';
  static const String inviteFriends = '/profile/invite';
  static const String rateApp = '/profile/rate';
  static const String privacySecurity = '/profile/privacy';
  static const String termsConditions = '/profile/terms';
  static const String about = '/profile/about';
  
  // Other
  static const String notifications = '/notifications';
}
```

### **Navigation Structure**

```
App Entry
├── Splash Screen (3 seconds)
└── Get Started
    ├── Sign Up → Email Confirmation → Sign In
    └── Sign In → Main App

Main App (Bottom Navigation)
├── Home Tab
│   ├── Featured Sections (4)
│   │   └── Restaurant Detail
│   │       ├── Reviews
│   │       └── Leave Review
│   └── All Stores
│
├── Favorites Tab
│   └── Restaurant Detail
│
├── Search Tab
│   └── Restaurant Detail
│
├── Orders Tab
│   └── Order Detail
│       ├── Order Tracking
│       └── Leave Review
│
└── Cart Tab
    └── Checkout
        └── Payment

Profile (From header avatar)
└── Profile Screen
    ├── Edit Profile
    ├── Payment Methods
    ├── Delivery Addresses
    ├── Vouchers
    ├── Dietary Preferences
    ├── Notification Settings
    ├── Language & Region
    ├── Customer Support
    ├── Invite Friends
    ├── Rate ZippyEats
    ├── Privacy & Security
    ├── Terms & Conditions
    └── About ZippyEats

Notifications (From header bell)
└── Notifications List
```

---

## 🗂️ Project Structure

```
lib/
├── main.dart
├── app.dart
│
├── core/
│   ├── constants/
│   │   ├── api_constants.dart
│   │   └── app_constants.dart
│   ├── utils/
│   │   ├── validators.dart
│   │   └── formatters.dart
│   └── extensions/
│       └── context_extensions.dart
│
├── theme/
│   ├── app_theme.dart
│   ├── app_colors.dart
│   ├── app_text_styles.dart
│   └── app_spacing.dart
│
├── routes/
│   ├── app_routes.dart
│   └── app_router.dart
│
├── models/
│   ├── restaurant.dart
│   ├── menu_item.dart
│   ├── cart_item.dart
│   ├── order.dart
│   ├── review.dart
│   ├── user.dart
│   └── payment_card.dart
│
├── providers/
│   ├── auth_provider.dart
│   ├── cart_provider.dart
│   ├── favorites_provider.dart
│   ├── orders_provider.dart
│   └── user_provider.dart
│
├── services/
│   ├── supabase_service.dart
│   ├── auth_service.dart
│   ├── restaurant_service.dart
│   ├── order_service.dart
│   ├── review_service.dart
│   └── storage_service.dart
│
├── widgets/
│   ├── common/
│   │   ├── gradient_button.dart
│   │   ├── custom_app_bar.dart
│   │   ├── loading_indicator.dart
│   │   └── error_widget.dart
│   ├── restaurant/
│   │   ├── restaurant_card.dart
│   │   └── restaurant_list_tile.dart
│   ├── cart/
│   │   └── cart_item_widget.dart
│   └── review/
│       └── review_card.dart
│
└── screens/
    ├── auth/
    │   ├── splash_screen.dart
    │   ├── get_started_screen.dart
    │   ├── sign_up_screen.dart
    │   ├── sign_in_screen.dart
    │   └── email_confirmation_screen.dart
    │
    ├── home/
    │   ├── home_screen.dart
    │   ├── featured_restaurants_screen.dart
    │   └── all_stores_screen.dart
    │
    ├── restaurant/
    │   ├── restaurant_detail_screen.dart
    │   ├── restaurant_reviews_screen.dart
    │   └── leave_review_screen.dart
    │
    ├── search/
    │   └── search_screen.dart
    │
    ├── favorites/
    │   └── favorites_screen.dart
    │
    ├── cart/
    │   ├── cart_screen.dart
    │   ├── checkout_screen.dart
    │   └── payment_screen.dart
    │
    ├── orders/
    │   ├── orders_screen.dart
    │   ├── order_detail_screen.dart
    │   └── order_tracking_screen.dart
    │
    ├── profile/
    │   ├── profile_screen.dart
    │   ├── edit_profile_screen.dart
    │   ├── payment_methods_screen.dart
    │   ├── delivery_addresses_screen.dart
    │   ├── vouchers_screen.dart
    │   ├── dietary_preferences_screen.dart
    │   ├── notification_settings_screen.dart
    │   ├── language_region_screen.dart
    │   ├── customer_support_screen.dart
    │   ├── invite_friends_screen.dart
    │   ├── rate_zippyeats_screen.dart
    │   ├── privacy_security_screen.dart
    │   ├── terms_conditions_screen.dart
    │   └── about_zippyeats_screen.dart
    │
    └── notifications/
        └── notifications_screen.dart
```

---

## 📦 Dependencies (pubspec.yaml)

```yaml
name: zippyeats
description: A food delivery mobile application
version: 1.0.0+1

environment:
  sdk: '>=3.0.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  
  # State Management
  flutter_riverpod: ^2.4.0
  
  # Backend
  supabase_flutter: ^2.0.0
  
  # Navigation
  go_router: ^12.0.0
  
  # UI
  cached_network_image: ^3.3.0
  flutter_svg: ^2.0.9
  shimmer: ^3.0.0
  flutter_rating_bar: ^4.0.1
  
  # Storage
  shared_preferences: ^2.2.2
  
  # Utils
  intl: ^0.18.1
  uuid: ^4.2.0
  
  # Icons
  lucide_icons: ^0.259.0
  
dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^3.0.0

flutter:
  uses-material-design: true
  
  # Add your assets here
  assets:
    - assets/images/
    - assets/icons/
  
  # Add custom fonts if needed
  # fonts:
  #   - family: Inter
  #     fonts:
  #       - asset: fonts/Inter-Regular.ttf
  #       - asset: fonts/Inter-Bold.ttf
  #         weight: 700
```

---

## 🚀 Getting Started

### **Step 1: Create Flutter Project**

```bash
flutter create zippyeats
cd zippyeats
```

### **Step 2: Add Dependencies**

Copy the `pubspec.yaml` from above and run:

```bash
flutter pub get
```

### **Step 3: Configure Supabase**

```dart
// lib/main.dart

import 'package:flutter/material.dart';
import 'package:supabase_flutter/supabase_flutter.dart';
import 'app.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  
  await Supabase.initialize(
    url: 'YOUR_SUPABASE_URL',
    anonKey: 'YOUR_SUPABASE_ANON_KEY',
  );
  
  runApp(const ZippyEatsApp());
}
```

### **Step 4: Create Theme**

Create all theme files from the Design System section above.

### **Step 5: Build Screens**

Start with authentication flow, then main app screens. Refer to detailed screen specifications in separate documents.

---

## 🔐 Authentication Flow

### **Overview**

```
1. Splash Screen (3s) → Get Started
2. Get Started → Sign Up OR Sign In
3. Sign Up → Backend creates user → Email Confirmation
4. Email Confirmation → User confirms → Sign In
5. Sign In → Backend authenticates → Home
```

### **Implementation**

```dart
// lib/services/auth_service.dart

import 'package:supabase_flutter/supabase_flutter.dart';

class AuthService {
  final SupabaseClient _supabase = Supabase.instance.client;
  
  // Sign Up
  Future<AuthResponse> signUp({
    required String email,
    required String password,
    required String name,
  }) async {
    final response = await _supabase.auth.signUp(
      email: email,
      password: password,
      data: {'name': name},
    );
    return response;
  }
  
  // Sign In
  Future<AuthResponse> signIn({
    required String email,
    required String password,
  }) async {
    final response = await _supabase.auth.signInWithPassword(
      email: email,
      password: password,
    );
    return response;
  }
  
  // Sign Out
  Future<void> signOut() async {
    await _supabase.auth.signOut();
  }
  
  // Get Current User
  User? getCurrentUser() {
    return _supabase.auth.currentUser;
  }
  
  // Check if user is signed in
  bool isSignedIn() {
    return _supabase.auth.currentUser != null;
  }
  
  // Listen to auth state changes
  Stream<AuthState> get authStateChanges {
    return _supabase.auth.onAuthStateChange;
  }
}
```

---

## 📊 Data Models

### **Restaurant Model**

```dart
// lib/models/restaurant.dart

class Restaurant {
  final int id;
  final String name;
  final String image;
  final String deliveryFee;
  final String deliveryTime;
  final double rating;
  final String reviews;
  final bool isOpen;
  final String openingHours;
  final String minimumOrder;
  final String? badge;
  
  Restaurant({
    required this.id,
    required this.name,
    required this.image,
    required this.deliveryFee,
    required this.deliveryTime,
    required this.rating,
    required this.reviews,
    required this.isOpen,
    required this.openingHours,
    required this.minimumOrder,
    this.badge,
  });
  
  factory Restaurant.fromJson(Map<String, dynamic> json) {
    return Restaurant(
      id: json['id'],
      name: json['name'],
      image: json['image'],
      deliveryFee: json['deliveryFee'],
      deliveryTime: json['deliveryTime'],
      rating: json['rating'].toDouble(),
      reviews: json['reviews'],
      isOpen: json['isOpen'] ?? true,
      openingHours: json['openingHours'] ?? '',
      minimumOrder: json['minimumOrder'] ?? '',
      badge: json['badge'],
    );
  }
  
  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'image': image,
      'deliveryFee': deliveryFee,
      'deliveryTime': deliveryTime,
      'rating': rating,
      'reviews': reviews,
      'isOpen': isOpen,
      'openingHours': openingHours,
      'minimumOrder': minimumOrder,
      'badge': badge,
    };
  }
}
```

### **Cart Item Model**

```dart
// lib/models/cart_item.dart

class CartItem {
  final String id;
  final String name;
  final String price;
  final String image;
  final String restaurantName;
  int quantity;
  
  CartItem({
    required this.id,
    required this.name,
    required this.price,
    required this.image,
    required this.restaurantName,
    this.quantity = 1,
  });
  
  double get totalPrice {
    final priceValue = double.parse(
      price.replaceAll('€', '').replaceAll(',', '.').trim()
    );
    return priceValue * quantity;
  }
  
  factory CartItem.fromJson(Map<String, dynamic> json) {
    return CartItem(
      id: json['id'],
      name: json['name'],
      price: json['price'],
      image: json['image'],
      restaurantName: json['restaurantName'],
      quantity: json['quantity'] ?? 1,
    );
  }
  
  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'price': price,
      'image': image,
      'restaurantName': restaurantName,
      'quantity': quantity,
    };
  }
}
```

### **Order Model**

```dart
// lib/models/order.dart

enum OrderStatus {
  preparing,
  onTheWay,
  delivered,
  cancelled,
}

class Order {
  final String id;
  final String orderNumber;
  final DateTime date;
  final OrderStatus status;
  final List<CartItem> items;
  final double total;
  final String restaurantName;
  final String deliveryAddress;
  final String deliveryTime;
  
  Order({
    required this.id,
    required this.orderNumber,
    required this.date,
    required this.status,
    required this.items,
    required this.total,
    required this.restaurantName,
    required this.deliveryAddress,
    required this.deliveryTime,
  });
  
  factory Order.fromJson(Map<String, dynamic> json) {
    return Order(
      id: json['id'],
      orderNumber: json['orderNumber'],
      date: DateTime.parse(json['date']),
      status: OrderStatus.values.firstWhere(
        (e) => e.name == json['status'],
        orElse: () => OrderStatus.preparing,
      ),
      items: (json['items'] as List)
          .map((item) => CartItem.fromJson(item))
          .toList(),
      total: json['total'].toDouble(),
      restaurantName: json['restaurantName'],
      deliveryAddress: json['deliveryAddress'],
      deliveryTime: json['deliveryTime'],
    );
  }
  
  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'orderNumber': orderNumber,
      'date': date.toIso8601String(),
      'status': status.name,
      'items': items.map((item) => item.toJson()).toList(),
      'total': total,
      'restaurantName': restaurantName,
      'deliveryAddress': deliveryAddress,
      'deliveryTime': deliveryTime,
    };
  }
}
```

---

## 🎯 Next Steps

This is Part 1 of the documentation. Continue to:

1. **FLUTTER_API_INTEGRATION.md** - Complete Supabase API integration guide
2. **FLUTTER_SCREEN_SPECS.md** - Detailed specifications for all 25 screens
3. **FLUTTER_WIDGETS_GUIDE.md** - Reusable widget implementations
4. **FLUTTER_STATE_MANAGEMENT.md** - State management patterns
5. **FLUTTER_TESTING_GUIDE.md** - Testing strategies

---

**Ready to start building!** 🚀
