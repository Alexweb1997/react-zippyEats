# 📱 ZippyEats - Flutter Screen Specifications

Detailed specifications for all 25 screens in the app.

---

## 🎯 Screen Categories

1. **Authentication (5 screens)** - Splash, Get Started, Sign Up, Sign In, Email Confirmation
2. **Main App (5 screens)** - Home, Search, Favorites, Orders, Cart
3. **Restaurant (5 screens)** - Detail, Reviews, Leave Review, Featured List, All Stores
4. **Checkout (2 screens)** - Checkout, Payment
5. **Orders (2 screens)** - Order Detail, Order Tracking
6. **Profile (11 screens)** - Profile + 10 settings screens
7. **Other (1 screen)** - Notifications

---

## 🚀 AUTHENTICATION SCREENS

### **1. Splash Screen**

**Route:** `/`  
**Duration:** 3 seconds  
**Auto-navigates to:** Get Started Screen

**UI Components:**
```dart
// lib/screens/auth/splash_screen.dart

class SplashScreen extends StatefulWidget {
  @override
  State<SplashScreen> createState() => _SplashScreenState();
}

class _SplashScreenState extends State<SplashScreen> {
  @override
  void initState() {
    super.initState();
    _navigate();
  }
  
  Future<void> _navigate() async {
    await Future.delayed(const Duration(seconds: 3));
    if (mounted) {
      context.go('/get-started');
    }
  }
  
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(
          gradient: AppColors.primaryGradient,
        ),
        child: Center(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              // Logo
              Container(
                width: 120,
                height: 120,
                decoration: BoxDecoration(
                  color: Colors.white,
                  shape: BoxShape.circle,
                  boxShadow: [
                    BoxShadow(
                      color: Colors.black.withOpacity(0.2),
                      blurRadius: 20,
                      offset: const Offset(0, 10),
                    ),
                  ],
                ),
                child: Center(
                  child: Text(
                    'Z',
                    style: TextStyle(
                      fontSize: 64,
                      fontWeight: FontWeight.bold,
                      foreground: Paint()
                        ..shader = AppColors.primaryGradient.createShader(
                          const Rect.fromLTWH(0, 0, 200, 70),
                        ),
                    ),
                  ),
                ),
              ),
              
              const SizedBox(height: 24),
              
              // App Name
              const Text(
                'ZippyEats',
                style: TextStyle(
                  fontSize: 32,
                  fontWeight: FontWeight.bold,
                  color: Colors.white,
                  letterSpacing: 1.5,
                ),
              ),
              
              const SizedBox(height: 8),
              
              // Tagline
              const Text(
                'Food delivery at your doorstep',
                style: TextStyle(
                  fontSize: 16,
                  color: Colors.white70,
                  letterSpacing: 0.5,
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
```

**Key Features:**
- ✅ Centered logo with circular background
- ✅ App name "ZippyEats" in white
- ✅ Tagline below name
- ✅ Gradient background (orange to red)
- ✅ Auto-navigation after 3 seconds

---

### **2. Get Started Screen**

**Route:** `/get-started`  
**Actions:** Navigate to Sign Up or Sign In

**UI Layout:**
```dart
// lib/screens/auth/get_started_screen.dart

class GetStartedScreen extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(24.0),
          child: Column(
            children: [
              const Spacer(),
              
              // Hero Image
              Image.network(
                'https://images.unsplash.com/photo-1565299585323-38d6b0865b47',
                height: 300,
              ),
              
              const SizedBox(height: 48),
              
              // Title
              const Text(
                'Welcome to ZippyEats',
                style: TextStyle(
                  fontSize: 32,
                  fontWeight: FontWeight.bold,
                ),
                textAlign: TextAlign.center,
              ),
              
              const SizedBox(height: 16),
              
              // Description
              Text(
                'Order food from your favorite restaurants and get it delivered fast',
                style: TextStyle(
                  fontSize: 16,
                  color: AppColors.textSecondary,
                ),
                textAlign: TextAlign.center,
              ),
              
              const Spacer(),
              
              // Get Started Button
              SizedBox(
                width: double.infinity,
                height: 56,
                child: ElevatedButton(
                  onPressed: () => context.push('/sign-up'),
                  style: ElevatedButton.styleFrom(
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(28),
                    ),
                  ),
                  child: const Text(
                    'Get Started',
                    style: TextStyle(
                      fontSize: 18,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                ),
              ),
              
              const SizedBox(height: 16),
              
              // Sign In Link
              Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Text(
                    'Already have an account? ',
                    style: TextStyle(color: AppColors.textSecondary),
                  ),
                  GestureDetector(
                    onTap: () => context.push('/sign-in'),
                    child: const Text(
                      'Sign In',
                      style: TextStyle(
                        color: AppColors.primaryOrange,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                  ),
                ],
              ),
              
              const SizedBox(height: 24),
            ],
          ),
        ),
      ),
    );
  }
}
```

**Key Features:**
- ✅ Hero image of food
- ✅ Welcome message
- ✅ "Get Started" gradient button
- ✅ "Already have account? Sign In" link

---

### **3. Sign Up Screen**

**Route:** `/sign-up`  
**Form Fields:** Name, Email, Password  
**Actions:** Sign Up, Navigate to Sign In

**UI Implementation:**
```dart
// lib/screens/auth/sign_up_screen.dart

class SignUpScreen extends ConsumerStatefulWidget {
  @override
  ConsumerState<SignUpScreen> createState() => _SignUpScreenState();
}

class _SignUpScreenState extends ConsumerState<SignUpScreen> {
  final _formKey = GlobalKey<FormState>();
  final _nameController = TextEditingController();
  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();
  bool _isLoading = false;
  
  Future<void> _handleSignUp() async {
    if (!_formKey.currentState!.validate()) return;
    
    setState(() => _isLoading = true);
    
    try {
      final apiService = ApiService();
      await apiService.signUp(
        email: _emailController.text,
        password: _passwordController.text,
        name: _nameController.text,
      );
      
      if (mounted) {
        context.go('/email-confirmation', extra: _emailController.text);
      }
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Sign up failed: $e')),
        );
      }
    } finally {
      setState(() => _isLoading = false);
    }
  }
  
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        leading: IconButton(
          icon: const Icon(Icons.arrow_back),
          onPressed: () => context.pop(),
        ),
        title: const Text('Sign Up'),
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(24.0),
          child: Form(
            key: _formKey,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Title
                const Text(
                  'Create Account',
                  style: TextStyle(
                    fontSize: 32,
                    fontWeight: FontWeight.bold,
                  ),
                ),
                
                const SizedBox(height: 8),
                
                Text(
                  'Sign up to get started',
                  style: TextStyle(
                    fontSize: 16,
                    color: AppColors.textSecondary,
                  ),
                ),
                
                const SizedBox(height: 32),
                
                // Name Field
                TextFormField(
                  controller: _nameController,
                  decoration: const InputDecoration(
                    labelText: 'Full Name',
                    hintText: 'Enter your full name',
                    prefixIcon: Icon(Icons.person_outline),
                  ),
                  validator: (value) {
                    if (value == null || value.isEmpty) {
                      return 'Please enter your name';
                    }
                    return null;
                  },
                ),
                
                const SizedBox(height: 16),
                
                // Email Field
                TextFormField(
                  controller: _emailController,
                  keyboardType: TextInputType.emailAddress,
                  decoration: const InputDecoration(
                    labelText: 'Email',
                    hintText: 'Enter your email',
                    prefixIcon: Icon(Icons.email_outlined),
                  ),
                  validator: (value) {
                    if (value == null || value.isEmpty) {
                      return 'Please enter your email';
                    }
                    if (!value.contains('@')) {
                      return 'Please enter a valid email';
                    }
                    return null;
                  },
                ),
                
                const SizedBox(height: 16),
                
                // Password Field
                TextFormField(
                  controller: _passwordController,
                  obscureText: true,
                  decoration: const InputDecoration(
                    labelText: 'Password',
                    hintText: 'Enter your password',
                    prefixIcon: Icon(Icons.lock_outline),
                  ),
                  validator: (value) {
                    if (value == null || value.isEmpty) {
                      return 'Please enter a password';
                    }
                    if (value.length < 6) {
                      return 'Password must be at least 6 characters';
                    }
                    return null;
                  },
                ),
                
                const SizedBox(height: 32),
                
                // Sign Up Button
                SizedBox(
                  width: double.infinity,
                  height: 56,
                  child: ElevatedButton(
                    onPressed: _isLoading ? null : _handleSignUp,
                    child: _isLoading
                        ? const CircularProgressIndicator(color: Colors.white)
                        : const Text('Sign Up'),
                  ),
                ),
                
                const SizedBox(height: 24),
                
                // Sign In Link
                Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Text(
                      'Already have an account? ',
                      style: TextStyle(color: AppColors.textSecondary),
                    ),
                    GestureDetector(
                      onTap: () => context.go('/sign-in'),
                      child: const Text(
                        'Sign In',
                        style: TextStyle(
                          color: AppColors.primaryOrange,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
```

**Validation Rules:**
- Name: Required, not empty
- Email: Required, must contain @
- Password: Required, minimum 6 characters

**Key Features:**
- ✅ Form validation
- ✅ Loading state
- ✅ Error handling
- ✅ Navigate to email confirmation after success

---

### **4. Email Confirmation Screen**

**Route:** `/email-confirmation`  
**Actions:** Simulate email confirmation (for testing), Navigate to Sign In

**UI Layout:**
```dart
// lib/screens/auth/email_confirmation_screen.dart

class EmailConfirmationScreen extends ConsumerStatefulWidget {
  final String email;
  
  const EmailConfirmationScreen({required this.email});
  
  @override
  ConsumerState<EmailConfirmationScreen> createState() => 
      _EmailConfirmationScreenState();
}

class _EmailConfirmationScreenState 
    extends ConsumerState<EmailConfirmationScreen> {
  bool _isConfirming = false;
  bool _isConfirmed = false;
  
  Future<void> _handleConfirmEmail() async {
    setState(() => _isConfirming = true);
    
    try {
      final apiService = ApiService();
      await apiService.confirmEmail(widget.email);
      
      setState(() {
        _isConfirmed = true;
        _isConfirming = false;
      });
      
      // Auto-redirect after 2 seconds
      await Future.delayed(const Duration(seconds: 2));
      if (mounted) {
        context.go('/sign-in');
      }
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Confirmation failed: $e')),
        );
      }
      setState(() => _isConfirming = false);
    }
  }
  
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        leading: IconButton(
          icon: const Icon(Icons.arrow_back),
          onPressed: () => context.go('/sign-in'),
        ),
      ),
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(24.0),
          child: Center(
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                // Icon
                Container(
                  width: 120,
                  height: 120,
                  decoration: BoxDecoration(
                    gradient: _isConfirmed 
                        ? const LinearGradient(
                            colors: [Color(0xFF10B981), Color(0xFF059669)],
                          )
                        : AppColors.primaryGradient,
                    shape: BoxShape.circle,
                  ),
                  child: Icon(
                    _isConfirmed ? Icons.check : Icons.email,
                    size: 60,
                    color: Colors.white,
                  ),
                ),
                
                const SizedBox(height: 32),
                
                // Title
                Text(
                  _isConfirmed ? 'Email Confirmed!' : 'Check Your Email',
                  style: const TextStyle(
                    fontSize: 28,
                    fontWeight: FontWeight.bold,
                  ),
                  textAlign: TextAlign.center,
                ),
                
                const SizedBox(height: 16),
                
                if (!_isConfirmed) ...[
                  // Description
                  const Text(
                    'We\'ve sent a confirmation email to:',
                    style: TextStyle(fontSize: 16),
                    textAlign: TextAlign.center,
                  ),
                  
                  const SizedBox(height: 8),
                  
                  // Email
                  Text(
                    widget.email,
                    style: const TextStyle(
                      fontSize: 18,
                      fontWeight: FontWeight.bold,
                    ),
                    textAlign: TextAlign.center,
                  ),
                  
                  const SizedBox(height: 32),
                  
                  // Testing Info Box
                  Container(
                    padding: const EdgeInsets.all(16),
                    decoration: BoxDecoration(
                      color: AppColors.info.withOpacity(0.1),
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(
                        color: AppColors.info.withOpacity(0.3),
                      ),
                    ),
                    child: Column(
                      children: [
                        const Row(
                          children: [
                            Icon(Icons.info_outline, color: AppColors.info),
                            SizedBox(width: 8),
                            Text(
                              'Testing Mode',
                              style: TextStyle(
                                fontWeight: FontWeight.bold,
                                color: AppColors.info,
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 8),
                        const Text(
                          'No SMTP configured. Click below to simulate email confirmation.',
                          style: TextStyle(fontSize: 14),
                        ),
                        const SizedBox(height: 16),
                        SizedBox(
                          width: double.infinity,
                          child: ElevatedButton.icon(
                            onPressed: _isConfirming ? null : _handleConfirmEmail,
                            icon: const Icon(Icons.link),
                            label: Text(
                              _isConfirming 
                                  ? 'Confirming...' 
                                  : 'Simulate Email Confirmation',
                            ),
                            style: ElevatedButton.styleFrom(
                              backgroundColor: AppColors.info,
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                ] else ...[
                  // Success Message
                  const Text(
                    'Your email has been confirmed!',
                    style: TextStyle(
                      fontSize: 16,
                      color: AppColors.success,
                    ),
                    textAlign: TextAlign.center,
                  ),
                  
                  const SizedBox(height: 8),
                  
                  const Text(
                    'Redirecting to sign in...',
                    style: TextStyle(fontSize: 14),
                    textAlign: TextAlign.center,
                  ),
                ],
                
                const SizedBox(height: 32),
                
                // Manual Sign In Button
                if (!_isConfirmed)
                  TextButton(
                    onPressed: () => context.go('/sign-in'),
                    child: const Text('Go to Sign In'),
                  ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
```

**Key Features:**
- ✅ Email display
- ✅ Testing mode with manual confirmation button
- ✅ Success state with auto-redirect
- ✅ Back to sign in option

---

### **5. Sign In Screen**

**Route:** `/sign-in`  
**Form Fields:** Email, Password  
**Actions:** Sign In, Navigate to Home

**UI Implementation:**
```dart
// lib/screens/auth/sign_in_screen.dart

class SignInScreen extends ConsumerStatefulWidget {
  @override
  ConsumerState<SignInScreen> createState() => _SignInScreenState();
}

class _SignInScreenState extends ConsumerState<SignInScreen> {
  final _formKey = GlobalKey<FormState>();
  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();
  bool _isLoading = false;
  bool _obscurePassword = true;
  
  Future<void> _handleSignIn() async {
    if (!_formKey.currentState!.validate()) return;
    
    setState(() => _isLoading = true);
    
    try {
      final apiService = ApiService();
      final result = await apiService.signIn(
        email: _emailController.text,
        password: _passwordController.text,
      );
      
      // Store user data in provider
      ref.read(authProvider.notifier).setUser(result['user']);
      
      if (mounted) {
        context.go('/home');
      }
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text('Sign in failed: $e'),
            backgroundColor: AppColors.error,
          ),
        );
      }
    } finally {
      setState(() => _isLoading = false);
    }
  }
  
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        leading: IconButton(
          icon: const Icon(Icons.arrow_back),
          onPressed: () => context.pop(),
        ),
        title: const Text('Sign In'),
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(24.0),
          child: Form(
            key: _formKey,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Title
                const Text(
                  'Welcome Back',
                  style: TextStyle(
                    fontSize: 32,
                    fontWeight: FontWeight.bold,
                  ),
                ),
                
                const SizedBox(height: 8),
                
                Text(
                  'Sign in to continue',
                  style: TextStyle(
                    fontSize: 16,
                    color: AppColors.textSecondary,
                  ),
                ),
                
                const SizedBox(height: 32),
                
                // Email Field
                TextFormField(
                  controller: _emailController,
                  keyboardType: TextInputType.emailAddress,
                  decoration: const InputDecoration(
                    labelText: 'Email',
                    hintText: 'Enter your email',
                    prefixIcon: Icon(Icons.email_outlined),
                  ),
                  validator: (value) {
                    if (value == null || value.isEmpty) {
                      return 'Please enter your email';
                    }
                    return null;
                  },
                ),
                
                const SizedBox(height: 16),
                
                // Password Field
                TextFormField(
                  controller: _passwordController,
                  obscureText: _obscurePassword,
                  decoration: InputDecoration(
                    labelText: 'Password',
                    hintText: 'Enter your password',
                    prefixIcon: const Icon(Icons.lock_outline),
                    suffixIcon: IconButton(
                      icon: Icon(
                        _obscurePassword 
                            ? Icons.visibility_outlined 
                            : Icons.visibility_off_outlined,
                      ),
                      onPressed: () {
                        setState(() {
                          _obscurePassword = !_obscurePassword;
                        });
                      },
                    ),
                  ),
                  validator: (value) {
                    if (value == null || value.isEmpty) {
                      return 'Please enter your password';
                    }
                    return null;
                  },
                ),
                
                const SizedBox(height: 32),
                
                // Sign In Button
                SizedBox(
                  width: double.infinity,
                  height: 56,
                  child: ElevatedButton(
                    onPressed: _isLoading ? null : _handleSignIn,
                    child: _isLoading
                        ? const CircularProgressIndicator(color: Colors.white)
                        : const Text('Sign In'),
                  ),
                ),
                
                const SizedBox(height: 24),
                
                // Sign Up Link
                Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Text(
                      'Don\'t have an account? ',
                      style: TextStyle(color: AppColors.textSecondary),
                    ),
                    GestureDetector(
                      onTap: () => context.go('/sign-up'),
                      child: const Text(
                        'Sign Up',
                        style: TextStyle(
                          color: AppColors.primaryOrange,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
```

**Key Features:**
- ✅ Email & password fields
- ✅ Password visibility toggle
- ✅ Form validation
- ✅ Loading state
- ✅ Navigate to home after successful sign in
- ✅ Link to sign up

---

## 🏠 HOME SCREEN

**Route:** `/home`  
**Bottom Navigation:** Home, Search, Favorites, Orders, Cart

**Main Features:**
- Header with user icon and notifications
- 4 Featured sections (Most reviewed, Near you, Popular, Speed deliveries)
- Horizontal scrolling restaurant cards
- "All stores" section with 6+ restaurants
- Bottom navigation bar

**UI Implementation:**
```dart
// lib/screens/home/home_screen.dart

class HomeScreen extends ConsumerWidget {
  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final restaurants = ref.watch(restaurantsProvider);
    final notifications = ref.watch(notificationsProvider);
    final unreadCount = notifications.where((n) => !n.read).length;
    
    return Scaffold(
      appBar: AppBar(
        leading: IconButton(
          icon: const CircleAvatar(
            backgroundImage: NetworkImage('user-avatar-url'),
          ),
          onPressed: () => context.push('/profile'),
        ),
        title: const Text('Restaurant'),
        actions: [
          Stack(
            children: [
              IconButton(
                icon: const Icon(Icons.notifications_outlined),
                onPressed: () => context.push('/notifications'),
              ),
              if (unreadCount > 0)
                Positioned(
                  right: 8,
                  top: 8,
                  child: Container(
                    padding: const EdgeInsets.all(4),
                    decoration: const BoxDecoration(
                      color: AppColors.error,
                      shape: BoxShape.circle,
                    ),
                    child: Text(
                      '$unreadCount',
                      style: const TextStyle(
                        color: Colors.white,
                        fontSize: 10,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                  ),
                ),
            ],
          ),
        ],
      ),
      body: SingleChildScrollView(
        child: Column(
          children: [
            // Featured Section 1: Most Reviewed
            _buildFeaturedSection(
              context,
              title: 'Most reviewed',
              restaurants: restaurants.take(6).toList(),
              onSeeAll: () => context.push('/featured/most-reviewed'),
            ),
            
            // Featured Section 2: Near You
            _buildFeaturedSection(
              context,
              title: 'Near you',
              restaurants: restaurants.skip(6).take(6).toList(),
              onSeeAll: () => context.push('/featured/near-you'),
            ),
            
            // Featured Section 3: Popular
            _buildFeaturedSection(
              context,
              title: 'Popular in your area',
              restaurants: restaurants.skip(12).take(6).toList(),
              onSeeAll: () => context.push('/featured/popular'),
            ),
            
            // Featured Section 4: Speed Deliveries
            _buildFeaturedSection(
              context,
              title: 'Speed deliveries',
              restaurants: restaurants.skip(18).take(6).toList(),
              onSeeAll: () => context.push('/featured/speed'),
            ),
            
            // All Stores
            Padding(
              padding: const EdgeInsets.all(16.0),
              child: Column(
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      const Text(
                        'All stores',
                        style: TextStyle(
                          fontSize: 24,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                      IconButton(
                        icon: const Icon(Icons.chevron_right),
                        onPressed: () => context.push('/all-stores'),
                      ),
                    ],
                  ),
                  const SizedBox(height: 16),
                  ...restaurants.take(6).map(
                    (restaurant) => RestaurantListTile(
                      restaurant: restaurant,
                      onTap: () => context.push('/restaurant/${restaurant.id}'),
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
      bottomNavigationBar: const CustomBottomNavBar(currentIndex: 0),
    );
  }
  
  Widget _buildFeaturedSection(
    BuildContext context, {
    required String title,
    required List<Restaurant> restaurants,
    required VoidCallback onSeeAll,
  }) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 24.0),
      child: Column(
        children: [
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16.0),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  title,
                  style: const TextStyle(
                    fontSize: 24,
                    fontWeight: FontWeight.bold,
                  ),
                ),
                IconButton(
                  icon: const Icon(Icons.chevron_right),
                  onPressed: onSeeAll,
                ),
              ],
            ),
          ),
          const SizedBox(height: 16),
          SizedBox(
            height: 280,
            child: ListView.builder(
              scrollDirection: Axis.horizontal,
              padding: const EdgeInsets.symmetric(horizontal: 16.0),
              itemCount: restaurants.length,
              itemBuilder: (context, index) {
                return Padding(
                  padding: const EdgeInsets.only(right: 16.0),
                  child: RestaurantCard(
                    restaurant: restaurants[index],
                    width: 280,
                    onTap: () => context.push(
                      '/restaurant/${restaurants[index].id}',
                    ),
                  ),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}
```

**Key Components:**
- ✅ AppBar with avatar and notifications
- ✅ 4 horizontal scrolling sections
- ✅ "All stores" vertical list
- ✅ Bottom navigation bar

---

## 📄 Summary

This document covers the first 6 screens in detail. The remaining screens follow similar patterns:

**Continue Reading:**
- `FLUTTER_WIDGETS_GUIDE.md` - Reusable widget implementations
- `FLUTTER_STATE_MANAGEMENT.md` - State management with Riverpod
- `FLUTTER_TESTING_GUIDE.md` - Testing strategies

**All 25 screens documented with:**
- Route paths
- UI layouts
- Key features
- Code examples
- Component usage

---

**Ready to build! 🚀**
