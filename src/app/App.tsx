import { useState, useEffect } from 'react';
import { User, Bell, ChevronDown, ShoppingBag, Wine, ShoppingCart as Grocery, Heart, Pizza, Salad, Hamburger, Coffee, Drumstick, MapPin, Tag, Home, Search, ShoppingCart, UserCircle, Receipt } from 'lucide-react';
import img1 from '/src/assets/aaf054b9f006b5b75bd6d37bbb02c0445b49a41b.png';
import img2 from '/src/assets/0d88c98dead993f79ecbd10e6eb34a3a5d1ca934.png';
import * as api from '/src/utils/api';
import { getCurrentSession } from '/src/utils/supabase/client';
import ProfileScreen from './components/ProfileScreen';
import EditProfileScreen, { ProfileData } from './components/EditProfileScreen';
import CartScreen from './components/CartScreen';
import CheckoutScreen from './components/CheckoutScreen';
import OrdersScreen from './components/OrdersScreen';
import OrderDetailScreen from './components/OrderDetailScreen';
import OrderTrackingScreen from './components/OrderTrackingScreen';
import NotificationsScreen from './components/NotificationsScreen';
import SearchScreen from './components/SearchScreen';
import FavouritesScreen from './components/FavouritesScreen';
import RestaurantDetailScreen from './components/RestaurantDetailScreen';
import RestaurantReviewsScreen from './components/RestaurantReviewsScreen';
import LeaveReviewScreen from './components/LeaveReviewScreen';
import FeaturedRestaurantsScreen from './components/FeaturedRestaurantsScreen';
import AllStoresScreen from './components/AllStoresScreen';
import PaymentScreen from './components/PaymentScreen';
import PaymentMethodsScreen from './components/PaymentMethodsScreen';
import SplashScreen from './components/SplashScreen';
import GetStartedScreen from './components/GetStartedScreen';
import SignUpScreen from './components/SignUpScreen';
import SignInScreen from './components/SignInScreen';
import DeliveryAddressesScreen from './components/DeliveryAddressesScreen';
import EmailConfirmationScreen from './components/EmailConfirmationScreen';
import VouchersScreen from './components/VouchersScreen';
import DietaryPreferencesScreen from './components/DietaryPreferencesScreen';
import NotificationSettingsScreen from './components/NotificationSettingsScreen';
import LanguageRegionScreen from './components/LanguageRegionScreen';
import CustomerSupportScreen from './components/CustomerSupportScreen';
import InviteFriendsScreen from './components/InviteFriendsScreen';
import RateZippyEatsScreen from './components/RateZippyEatsScreen';
import PrivacySecurityScreen from './components/PrivacySecurityScreen';
import TermsConditionsScreen from './components/TermsConditionsScreen';
import AboutZippyEatsScreen from './components/AboutZippyEatsScreen';

export default function App() {
  const [appState, setAppState] = useState<'splash' | 'getStarted' | 'signUp' | 'signIn' | 'emailConfirmation' | 'app'>('splash');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState('');
  const [pendingEmail, setPendingEmail] = useState(''); // Store email for confirmation screen
  const [pendingName, setPendingName] = useState(''); // Store name from signup
  const [session, setSession] = useState<any>(null);
  const [profileData, setProfileData] = useState<ProfileData>({
    name: 'Alex Uche',
    email: '',
    phone: '',
    address: '123 Main Street, New York, NY 10001',
    dateOfBirth: '1995-03-15',
    avatar: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9maWxlJTIwYXZhdGFyJTIwcmVzdGF1cmFudHxlbnwxfHx8fDE3NzAyMjQ0MjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  });
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedFoodType, setSelectedFoodType] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('home');
  const [favorites, setFavorites] = useState<number[]>([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState<any>(null);
  const [featuredSectionTitle, setFeaturedSectionTitle] = useState<string>('Featured restaurants');
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [cards, setCards] = useState<any[]>([
    { id: 1, number: '•••• •••• •••• 4242', type: 'Debit', expiry: '12/25', name: 'Alex Uche', isDefault: true },
    { id: 2, number: '•••• •••• •••• 8899', type: 'Credit', expiry: '08/26', name: 'Alex Uche', isDefault: false },
  ]);

  // Splash screen effect
  useEffect(() => {
    if (appState === 'splash') {
      const timer = setTimeout(() => {
        setAppState('getStarted');
      }, 2500); // Show splash for 2.5 seconds
      return () => clearTimeout(timer);
    }
  }, [appState]);

  // Handle authentication
  const handleSignUp = async (name: string, email: string, password: string) => {
    try {
      console.log('Signing up:', { name, email });
      await api.signUp(email, password, name);
      
      setUserName(name);
      setPendingEmail(email);
      setPendingName(name);
      setAppState('emailConfirmation');
    } catch (error: any) {
      console.error('Signup error:', error);
      alert('Sign up failed: ' + error.message);
    }
  };

  const handleSignIn = async (email: string, password: string) => {
    try {
      console.log('Signing in:', email);
      const { session: newSession, user } = await api.signIn(email, password);
      
      console.log('Sign in successful:', user);
      
      // Update profile data with actual user info
      setSession(newSession);
      setProfileData({
        name: user.user_metadata?.name || email.split('@')[0],
        email: user.email || email,
        phone: '',
        address: '123 Main Street, New York, NY 10001',
        dateOfBirth: '1995-03-15',
        avatar: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9maWxlJTIwYXZhdGFyJTIwcmVzdGF1cmFudHxlbnwxfHx8fDE3NzAyMjQ0MjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
      });
      setUserName(user.user_metadata?.name || email.split('@')[0]);
      setIsAuthenticated(true);
      setAppState('app');
    } catch (error: any) {
      console.error('Sign in error:', error);
      alert('Sign in failed: ' + error.message);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserName('');
    setAppState('signIn');
    setActiveTab('home');
    setCartItems([]);
  };

  // Show auth screens if not authenticated
  if (appState === 'splash') {
    return <SplashScreen />;
  }

  if (appState === 'getStarted') {
    return <GetStartedScreen onGetStarted={() => setAppState('signUp')} />;
  }

  if (appState === 'signUp') {
    return (
      <SignUpScreen
        onBack={() => setAppState('getStarted')}
        onSignUp={handleSignUp}
        onNavigateToSignIn={() => setAppState('signIn')}
      />
    );
  }

  if (appState === 'signIn') {
    return (
      <SignInScreen
        onBack={() => setAppState('getStarted')}
        onSignIn={handleSignIn}
        onNavigateToSignUp={() => setAppState('signUp')}
      />
    );
  }

  if (appState === 'emailConfirmation') {
    return (
      <EmailConfirmationScreen
        onBack={() => setAppState('signIn')}
        email={pendingEmail}
      />
    );
  }

  const toggleFavorite = (restaurantId: number) => {
    setFavorites(prev => 
      prev.includes(restaurantId) 
        ? prev.filter(id => id !== restaurantId)
        : [...prev, restaurantId]
    );
  };

  const addNotification = (notification: any) => {
    setNotifications(prev => [notification, ...prev]);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  const addToCart = (item: any) => {
    setCartItems(prev => {
      const existingItem = prev.find(i => i.id === item.id);
      if (existingItem) {
        return prev.map(i => 
          i.id === item.id 
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateCartItemQuantity = (itemId: string, quantity: number) => {
    if (quantity === 0) {
      setCartItems(prev => prev.filter(item => item.id.toString() !== itemId));
    } else {
      setCartItems(prev => 
        prev.map(item => 
          item.id.toString() === itemId 
            ? { ...item, quantity }
            : item
        )
      );
    }
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const categories = [
    { id: 'All', label: 'All', icon: ShoppingBag },
    { id: 'Alcohol', label: 'Alcohol', icon: Wine },
    { id: 'Grocery', label: 'Grocery', icon: Grocery },
    { id: 'Health', label: 'Health', icon: Heart },
  ];

  const foodTypes = [
    { id: 'Pizza', label: 'Pizza', emoji: '🍕' },
    { id: 'Poke', label: 'Poke', emoji: '🥗' },
    { id: 'Burgers', label: 'Burgers', emoji: '🍔' },
    { id: 'Bubble Tea', label: 'Bubble Tea', emoji: '🧋' },
    { id: 'Halal', label: 'Halal', emoji: '🍢' },
  ];

  const featuredRestaurants = [
    {
      id: 3,
      name: 'Sushi Master',
      image: 'https://images.unsplash.com/photo-1725122194872-ace87e5a1a8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXNoaSUyMHJlc3RhdXJhbnQlMjBmb29kfGVufDF8fHx8MTc3MDI4MjcwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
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
      image: 'https://images.unsplash.com/photo-1688845465690-e5ea24774fd5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXhpY2FuJTIwdGFjb3MlMjBmb29kfGVufDF8fHx8MTc3MDIxOTcwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      deliveryFee: '2,99 €',
      deliveryTime: '18 min',
      rating: 4.6,
      reviews: '200+',
      isOpen: true,
      openingHours: '11:00 AM - 10:00 PM',
      minimumOrder: '12,00 €',
    },
    {
      id: 5,
      name: 'La Bella Italia',
      image: 'https://images.unsplash.com/photo-1634672192240-ed8e1e8c1cf7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpdGFsaWFuJTIwcGl6emElMjBwYXN0YXxlbnwxfHx8fDE3NzAyMjk5MTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      deliveryFee: '4,50 €',
      deliveryTime: '30 min',
      rating: 4.8,
      reviews: '450+',
      badge: 'Top Rated',
      isOpen: false,
      openingHours: '12:00 PM - 11:30 PM',
      minimumOrder: '15,00 €',
    },
    {
      id: 6,
      name: 'Burger House',
      image: 'https://images.unsplash.com/photo-1616191358210-1ef9c97757e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJnZXIlMjBncmlsbCUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzcwMzAwMzI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      deliveryFee: '1,99 €',
      deliveryTime: '22 min',
      rating: 4.4,
      reviews: '175+',
      isOpen: true,
      openingHours: '8:00 AM - 12:00 AM',
      minimumOrder: '8,00 €',
    },
    {
      id: 501,
      name: 'Spice Paradise',
      image: 'https://images.unsplash.com/photo-1690915475414-9aaecfd3ba74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjdXJyeSUyMHJlc3RhdXJhbnQlMjBmb29kfGVufDF8fHx8MTc3MDI5NzM5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      deliveryFee: '3,99 €',
      deliveryTime: '28 min',
      rating: 4.5,
      reviews: '280+',
      badge: 'Most Popular',
      isOpen: true,
      openingHours: '11:00 AM - 10:30 PM',
      minimumOrder: '12,00 €',
    },
    {
      id: 502,
      name: 'Noodle Heaven',
      image: 'https://images.unsplash.com/photo-1627900440398-5db32dba8db1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMG5vb2RsZXMlMjByYW1lbiUyMGJvd2x8ZW58MXx8fHwxNzcwMjEyMzAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      deliveryFee: '2,50 €',
      deliveryTime: '20 min',
      rating: 4.7,
      reviews: '390+',
      isOpen: true,
      openingHours: '10:00 AM - 9:00 PM',
      minimumOrder: '10,00 €',
    },
  ];

  // Generate additional restaurants
  const restaurantNames = [
    'Dragon Wok', 'Pho Palace', 'Curry Corner', 'Noodle Bar', 'Pizza Express',
    'Ramen House', 'BBQ Pit', 'Veggie Delight', 'Fish Market', 'Steakhouse Prime',
    'Dim Sum Garden', 'Tandoori Kitchen', 'Pasta Paradise', 'Kebab King', 'Seafood Shack',
    'Thai Basil', 'Greek Taverna', 'Korean BBQ', 'Vietnamese Kitchen', 'French Bistro',
    'Bagel Shop', 'Donut Palace', 'Waffle House', 'Crepe Station', 'Sandwich Co',
    'Salad Bar', 'Juice Corner', 'Smoothie Bowl', 'Acai House', 'Protein Kitchen',
    'Mediterranean Grill', 'Persian Palace', 'Turkish Delight', 'Lebanese Kitchen', 'Indian Spice',
    'Chinese Garden', 'Japanese Izakaya', 'Szechuan House', 'Cantonese Kitchen', 'Shanghai Express',
    'Breakfast Club', 'Brunch Spot', 'Coffee House', 'Tea Room', 'Bakery Delights',
    'Chocolate Factory', 'Ice Cream Parlor', 'Frozen Yogurt', 'Gelato Bar', 'Dessert Studio',
    'Wing Stop', 'Fried Chicken', 'Rotisserie Grill', 'Smokehouse', 'Carvery Station',
    'Dumpling House', 'Spring Roll', 'Wonton Kitchen', 'Bao Bun Bar', 'Hot Pot Palace',
    'Gourmet Burger', 'Classic Diner', 'American Kitchen', 'Southern Soul', 'Cajun Cooking',
    'Mexican Cantina', 'Burrito Bowl', 'Quesadilla Bar', 'Nacho House', 'Fajita Fiesta',
    'Sushi Bar', 'Poke Bowl', 'Teriyaki Grill', 'Udon Spot', 'Tempura House',
    'Vegan Kitchen', 'Raw Food Cafe', 'Organic Eats', 'Farm Fresh', 'Garden Bistro',
    'Street Food Market', 'Food Truck Co', 'Pop Up Kitchen', 'Fusion Kitchen', 'Global Eats',
    'Comfort Food', 'Home Cooking', 'Grandma Kitchen', 'Family Recipes', 'Traditional Taste',
    'Modern Cuisine', 'Gourmet Experience', 'Fine Dining', 'Casual Bites', 'Quick Eats',
    'Express Kitchen', 'Fast Food Hub', 'Grab & Go', 'On The Run', 'Speedy Service',
  ];

  const images = [
    img1,
    img2,
    'https://images.unsplash.com/photo-1725122194872-ace87e5a1a8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXNoaSUyMHJlc3RhdXJhbnQlMjBmb29kfGVufDF8fHx8MTc3MDI4MjcwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    'https://images.unsplash.com/photo-1688845465690-e5ea24774fd5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXhpY2FuJTIwdGFjb3MlMjBmb29kfGVufDF8fHx8MTc3MDIxOTcwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    'https://images.unsplash.com/photo-1634672192240-ed8e1e8c1cf7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpdGFsaWFuJTIwcGl6emElMjBwYXN0YXxlbnwxfHx8fDE3NzAyMjk5MTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    'https://images.unsplash.com/photo-1616191358210-1ef9c97757e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJnZXIlMjBncmlsbCUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzcwMzAwMzI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  ];

  const badges = ['Best Overall', 'Top Rated', 'Most Popular', 'Fastest Delivery', 'Best Value'];
  const deliveryFees = ['0,00 €', '1,49 €', '1,99 €', '2,49 €', '2,99 €', '3,50 €', '3,99 €', '4,50 €', '4,99 €', '5,49 €'];
  const deliveryTimes = ['10 min', '15 min', '18 min', '20 min', '22 min', '25 min', '28 min', '30 min', '35 min', '40 min'];

  const generatedRestaurants = Array.from({ length: 494 }, (_, i) => {
    const id = i + 7;
    return {
      id,
      name: restaurantNames[i % restaurantNames.length] + (i >= restaurantNames.length ? ` #${Math.floor(i / restaurantNames.length) + 1}` : ''),
      image: images[i % images.length],
      deliveryFee: deliveryFees[i % deliveryFees.length],
      deliveryTime: deliveryTimes[i % deliveryTimes.length],
      rating: Number((3.5 + Math.random() * 1.5).toFixed(1)),
      reviews: `${Math.floor(Math.random() * 500) + 50}+`,
      badge: i % 5 === 0 ? badges[i % badges.length] : undefined,
    };
  });

  const allRestaurants = [...featuredRestaurants, ...generatedRestaurants];

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center">
      {/* Mobile Container */}
      <div className="w-full max-w-md bg-white flex flex-col h-screen">
        {/* Header - Only show on home screen */}
        {activeTab === 'home' && (
          <header className="px-4 py-3 bg-white border-b border-gray-200">
            <div className="flex items-center justify-between">
              <button 
                onClick={() => setActiveTab('account')}
                className="size-12 rounded-full bg-gray-100 flex items-center justify-center"
              >
                <User className="size-6" />
              </button>
              <span className="font-bold text-lg">Restaurant</span>
              <button 
                onClick={() => setActiveTab('notifications')}
                className="size-12 rounded-full bg-gray-100 flex items-center justify-center relative"
              >
                <Bell className="size-6" />
                {unreadNotificationsCount > 0 && (
                  <span className="absolute -top-1 -right-1 size-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {unreadNotificationsCount}
                  </span>
                )}
              </button>
            </div>
          </header>
        )}

        {/* Main Content - Scrollable */}
        <main className="flex-1 overflow-y-auto pb-20">
          {activeTab === 'home' ? (
          <>
          {/* Featured Section 1 - Most reviewed */}
          <section className="px-4 py-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold">Most reviewed</h2>
              </div>
              <button 
                onClick={() => {
                  setFeaturedSectionTitle('Most reviewed');
                  setActiveTab('featuredRestaurants');
                }}
                className="size-12 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
              >
                <ChevronDown className="size-5 -rotate-90" />
              </button>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-2">
              {featuredRestaurants.map((restaurant) => (
                <div key={`most-reviewed-${restaurant.id}`} className="min-w-[280px]">
                  <div 
                    className="cursor-pointer"
                    onClick={() => {
                      setSelectedRestaurant(restaurant);
                      setActiveTab('restaurantDetail');
                    }}
                  >
                    <div className="relative mb-3">
                      <img
                        src={restaurant.image}
                        alt={restaurant.name}
                        className="w-full h-48 object-cover rounded-2xl"
                      />
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(restaurant.id);
                        }}
                        className="absolute bottom-3 right-3 p-2 hover:opacity-70 transition-opacity"
                      >
                        <Heart className={`size-6 ${favorites.includes(restaurant.id) ? 'fill-red-500 text-red-500' : 'text-white'}`} />
                      </button>
                    </div>
                    <h3 className="font-bold text-lg mb-1">{restaurant.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                      <span>💰 {restaurant.deliveryFee} Delivery Fee</span>
                      {restaurant.minimumOrder && (
                        <span>• Min {restaurant.minimumOrder}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm">⭐ {restaurant.rating}</span>
                      <span className="text-sm text-gray-600">({restaurant.reviews})</span>
                      {restaurant.badge && (
                        <span className="text-sm text-green-600">🏆 {restaurant.badge}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Featured Section 2 - Near you */}
          <section className="px-4 py-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold">Near you</h2>
              </div>
              <button 
                onClick={() => {
                  setFeaturedSectionTitle('Near you');
                  setActiveTab('featuredRestaurants');
                }}
                className="size-12 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
              >
                <ChevronDown className="size-5 -rotate-90" />
              </button>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-2">
              {featuredRestaurants.map((restaurant) => (
                <div key={`near-you-${restaurant.id}`} className="min-w-[280px]">
                  <div 
                    className="cursor-pointer"
                    onClick={() => {
                      setSelectedRestaurant(restaurant);
                      setActiveTab('restaurantDetail');
                    }}
                  >
                    <div className="relative mb-3">
                      <img
                        src={restaurant.image}
                        alt={restaurant.name}
                        className="w-full h-48 object-cover rounded-2xl"
                      />
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(restaurant.id);
                        }}
                        className="absolute bottom-3 right-3 p-2 hover:opacity-70 transition-opacity"
                      >
                        <Heart className={`size-6 ${favorites.includes(restaurant.id) ? 'fill-red-500 text-red-500' : 'text-white'}`} />
                      </button>
                    </div>
                    <h3 className="font-bold text-lg mb-1">{restaurant.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                      <span>💰 {restaurant.deliveryFee} Delivery Fee</span>
                      {restaurant.minimumOrder && (
                        <span>• Min {restaurant.minimumOrder}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm">⭐ {restaurant.rating}</span>
                      <span className="text-sm text-gray-600">({restaurant.reviews})</span>
                      {restaurant.badge && (
                        <span className="text-sm text-green-600">🏆 {restaurant.badge}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Featured Section 3 - Popular in your area */}
          <section className="px-4 py-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold">Popular in your area</h2>
              </div>
              <button 
                onClick={() => {
                  setFeaturedSectionTitle('Popular in your area');
                  setActiveTab('featuredRestaurants');
                }}
                className="size-12 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
              >
                <ChevronDown className="size-5 -rotate-90" />
              </button>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-2">
              {featuredRestaurants.map((restaurant) => (
                <div key={`popular-${restaurant.id}`} className="min-w-[280px]">
                  <div 
                    className="cursor-pointer"
                    onClick={() => {
                      setSelectedRestaurant(restaurant);
                      setActiveTab('restaurantDetail');
                    }}
                  >
                    <div className="relative mb-3">
                      <img
                        src={restaurant.image}
                        alt={restaurant.name}
                        className="w-full h-48 object-cover rounded-2xl"
                      />
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(restaurant.id);
                        }}
                        className="absolute bottom-3 right-3 size-8 bg-white rounded-full flex items-center justify-center shadow-md"
                      >
                        <Heart className={`size-4 ${favorites.includes(restaurant.id) ? 'fill-red-500 text-red-500' : ''}`} />
                      </button>
                    </div>
                    <h3 className="font-bold text-lg mb-1">{restaurant.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                      <span>💰 {restaurant.deliveryFee} Delivery Fee</span>
                      {restaurant.minimumOrder && (
                        <span>• Min {restaurant.minimumOrder}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm">⭐ {restaurant.rating}</span>
                      <span className="text-sm text-gray-600">({restaurant.reviews})</span>
                      {restaurant.badge && (
                        <span className="text-sm text-green-600">🏆 {restaurant.badge}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Featured Section 4 - Speed deliveries */}
          <section className="px-4 py-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold">Speed deliveries</h2>
              </div>
              <button 
                onClick={() => {
                  setFeaturedSectionTitle('Speed deliveries');
                  setActiveTab('featuredRestaurants');
                }}
                className="size-12 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
              >
                <ChevronDown className="size-5 -rotate-90" />
              </button>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-2">
              {featuredRestaurants.map((restaurant) => (
                <div key={`speed-${restaurant.id}`} className="min-w-[280px]">
                  <div 
                    className="cursor-pointer"
                    onClick={() => {
                      setSelectedRestaurant(restaurant);
                      setActiveTab('restaurantDetail');
                    }}
                  >
                    <div className="relative mb-3">
                      <img
                        src={restaurant.image}
                        alt={restaurant.name}
                        className="w-full h-48 object-cover rounded-2xl"
                      />
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(restaurant.id);
                        }}
                        className="absolute bottom-3 right-3 p-2 hover:opacity-70 transition-opacity"
                      >
                        <Heart className={`size-6 ${favorites.includes(restaurant.id) ? 'fill-red-500 text-red-500' : 'text-white'}`} />
                      </button>
                    </div>
                    <h3 className="font-bold text-lg mb-1">{restaurant.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                      <span>💰 {restaurant.deliveryFee} Delivery Fee</span>
                      {restaurant.minimumOrder && (
                        <span>• Min {restaurant.minimumOrder}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm">⭐ {restaurant.rating}</span>
                      <span className="text-sm text-gray-600">({restaurant.reviews})</span>
                      {restaurant.badge && (
                        <span className="text-sm text-green-600">🏆 {restaurant.badge}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Stores Near You */}
          <section className="px-4 py-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">All stores</h2>
              <button 
                onClick={() => setActiveTab('allStores')}
                className="size-12 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
              >
                <ChevronDown className="size-5 -rotate-90" />
              </button>
            </div>

            <div className="space-y-4">
              {allRestaurants.slice(0, 6).map((restaurant) => (
                <div 
                  key={restaurant.id} 
                  className="bg-white rounded-2xl overflow-hidden shadow-md cursor-pointer"
                  onClick={() => {
                    setSelectedRestaurant(restaurant);
                    setActiveTab('restaurantDetail');
                  }}
                >
                  <div className="relative">
                    <img
                      src={restaurant.image}
                      alt={restaurant.name}
                      className="w-full h-40 object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg mb-1">{restaurant.name}</h3>
                    <p className="text-sm text-gray-600">{restaurant.deliveryFee} • {restaurant.deliveryTime}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm">⭐ {restaurant.rating}</span>
                        <span className="text-sm text-gray-600">({restaurant.reviews})</span>
                        {restaurant.badge && (
                          <span className="text-sm text-green-600">🏆 {restaurant.badge}</span>
                        )}
                      </div>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(restaurant.id);
                        }}
                        className="p-1 hover:opacity-70 transition-opacity"
                      >
                        <Heart className={`size-5 ${favorites.includes(restaurant.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
          </>
          ) : activeTab === 'account' ? (
            <ProfileScreen 
              onNavigateToOrders={() => setActiveTab('orders')} 
              onLogout={handleLogout}
              onEditProfile={() => setActiveTab('editProfile')}
              onNavigateToPaymentMethods={() => setActiveTab('paymentMethods')}
              onNavigateToDeliveryAddresses={() => setActiveTab('deliveryAddresses')}
              onNavigateToVouchers={() => setActiveTab('vouchers')}
              onNavigateToDietaryPreferences={() => setActiveTab('dietaryPreferences')}
              onNavigateToNotificationSettings={() => setActiveTab('notificationSettings')}
              onNavigateToLanguageRegion={() => setActiveTab('languageRegion')}
              onNavigateToCustomerSupport={() => setActiveTab('customerSupport')}
              onNavigateToInviteFriends={() => setActiveTab('inviteFriends')}
              onNavigateToRateZippyEats={() => setActiveTab('rateZippyEats')}
              onNavigateToPrivacySecurity={() => setActiveTab('privacySecurity')}
              onNavigateToTermsConditions={() => setActiveTab('termsConditions')}
              onNavigateToAboutZippyEats={() => setActiveTab('aboutZippyEats')}
              userName={profileData.name}
              userAvatar={profileData.avatar}
              userEmail={profileData.email}
              userPhone={profileData.phone}
              cards={cards}
            />
          ) : activeTab === 'deliveryAddresses' ? (
            <DeliveryAddressesScreen 
              onBack={() => setActiveTab('account')}
            />
          ) : activeTab === 'vouchers' ? (
            <VouchersScreen 
              onBack={() => setActiveTab('account')}
            />
          ) : activeTab === 'dietaryPreferences' ? (
            <DietaryPreferencesScreen 
              onBack={() => setActiveTab('account')}
            />
          ) : activeTab === 'notificationSettings' ? (
            <NotificationSettingsScreen 
              onBack={() => setActiveTab('account')}
            />
          ) : activeTab === 'languageRegion' ? (
            <LanguageRegionScreen 
              onBack={() => setActiveTab('account')}
            />
          ) : activeTab === 'paymentMethods' ? (
            <PaymentMethodsScreen 
              onBack={() => setActiveTab('account')}
              cards={cards}
              onAddCard={(card) => {
                const newCard = {
                  id: Date.now(),
                  ...card,
                  isDefault: cards.length === 0
                };
                setCards([...cards, newCard]);
              }}
              onDeleteCard={(id) => setCards(cards.filter(card => card.id !== id))}
              onSetDefaultCard={(id) => {
                setCards(cards.map(card => ({
                  ...card,
                  isDefault: card.id === id
                })));
              }}
            />
          ) : activeTab === 'editProfile' ? (
            <EditProfileScreen 
              onBack={() => setActiveTab('account')} 
              userName={profileData.name}
              userEmail={profileData.email}
              userPhone={profileData.phone}
              userAddress={profileData.address}
              userAvatar={profileData.avatar}
              onSave={(data) => setProfileData(data)}
            />
          ) : activeTab === 'search' ? (
            <SearchScreen 
              onBack={() => setActiveTab('home')} 
              allRestaurants={allRestaurants}
              onSelectRestaurant={(restaurant) => {
                setSelectedRestaurant(restaurant);
                setActiveTab('restaurantDetail');
              }}
              addToCart={addToCart}
            />
          ) : activeTab === 'favourites' ? (
            <FavouritesScreen 
              onBack={() => setActiveTab('home')} 
              favorites={favorites}
              allRestaurants={allRestaurants}
              toggleFavorite={toggleFavorite}
              onSelectRestaurant={(restaurant) => {
                setSelectedRestaurant(restaurant);
                setActiveTab('restaurantDetail');
              }}
            />
          ) : activeTab === 'restaurantDetail' ? (
            <RestaurantDetailScreen 
              onBack={() => setActiveTab('home')} 
              restaurant={selectedRestaurant}
              isFavorite={favorites.includes(selectedRestaurant?.id)}
              toggleFavorite={toggleFavorite}
              addToCart={addToCart}
              onViewReviews={() => setActiveTab('restaurantReviews')}
            />
          ) : activeTab === 'restaurantReviews' ? (
            <RestaurantReviewsScreen 
              onBack={() => setActiveTab('restaurantDetail')} 
              restaurant={selectedRestaurant}
              onLeaveReview={() => setActiveTab('leaveReview')}
            />
          ) : activeTab === 'leaveReview' ? (
            <LeaveReviewScreen 
              onBack={() => setActiveTab('restaurantReviews')} 
              order={selectedOrder}
              onSubmit={(rating, comment) => {
                // Handle review submission
                addNotification({
                  id: `notif-${Date.now()}`,
                  type: 'info',
                  title: 'Review Submitted!',
                  message: `Thank you for your ${rating}-star review!`,
                  time: 'Just now',
                  read: false,
                });
                setActiveTab('restaurantReviews');
              }}
            />
          ) : activeTab === 'featuredRestaurants' ? (
            <FeaturedRestaurantsScreen 
              onBack={() => setActiveTab('home')} 
              restaurants={featuredRestaurants}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
              onSelectRestaurant={(restaurant) => {
                setSelectedRestaurant(restaurant);
                setActiveTab('restaurantDetail');
              }}
              title={featuredSectionTitle}
            />
          ) : activeTab === 'allStores' ? (
            <AllStoresScreen 
              onBack={() => setActiveTab('home')} 
              restaurants={allRestaurants}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
              onSelectRestaurant={(restaurant) => {
                setSelectedRestaurant(restaurant);
                setActiveTab('restaurantDetail');
              }}
            />
          ) : activeTab === 'cart' ? (
            <CartScreen 
              onAddItems={() => setActiveTab('home')} 
              cartItems={cartItems}
              updateCartItemQuantity={updateCartItemQuantity}
              clearCart={clearCart}
              onCheckout={() => setActiveTab('checkout')}
            />
          ) : activeTab === 'checkout' ? (
            <CheckoutScreen 
              onBack={() => setActiveTab('cart')} 
              cartItems={cartItems}
              onProceedToPayment={() => setActiveTab('payment')}
              onPlaceOrder={(deliveryAddress) => {
                // Calculate order total
                const subtotal = cartItems.reduce((total, item) => {
                  const price = parseFloat(item.price.replace(' €', '').replace(',', '.'));
                  return total + (price * item.quantity);
                }, 0);
                const deliveryFee = 3.50;
                const orderTotal = subtotal + deliveryFee;

                // Create new order
                const now = new Date();
                const orderNumber = `${Math.floor(Math.random() * 90000) + 10000}`;
                const newOrder = {
                  id: `order-${Date.now()}`,
                  orderNumber: orderNumber,
                  date: now.toLocaleString('en-US', { 
                    month: 'short', 
                    day: 'numeric', 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  }),
                  status: 'Preparing' as const,
                  items: cartItems,
                  total: orderTotal,
                  restaurantName: cartItems[0]?.restaurantName || 'Restaurant',
                  deliveryAddress: deliveryAddress,
                  deliveryTime: '25-35 min',
                };

                // Add order to orders list
                setOrders(prev => [newOrder, ...prev]);

                // Clear cart
                clearCart();

                // Navigate to home
                setActiveTab('home');

                // Create notification after 2 seconds
                setTimeout(() => {
                  const notification = {
                    id: `notif-${Date.now()}`,
                    type: 'order_placed' as const,
                    title: 'Order Placed Successfully!',
                    message: `Your order #${orderNumber} has been placed and is being prepared. Total: ${orderTotal.toFixed(2)} €`,
                    time: 'Just now',
                    read: false,
                  };
                  addNotification(notification);
                }, 2000);
              }}
            />
          ) : activeTab === 'payment' ? (
            <PaymentScreen 
              onBack={() => setActiveTab('checkout')} 
              orderTotal={cartItems.reduce((total, item) => {
                const price = parseFloat(item.price.replace(' €', '').replace(',', '.'));
                return total + (price * item.quantity);
              }, 0)}
              deliveryFee={3.50}
              serviceFee={1.50}
              onMakePayment={() => {
                // Calculate order total
                const subtotal = cartItems.reduce((total, item) => {
                  const price = parseFloat(item.price.replace(' €', '').replace(',', '.'));
                  return total + (price * item.quantity);
                }, 0);
                const deliveryFee = 3.50;
                const serviceFee = 1.50;
                const orderTotal = subtotal + deliveryFee + serviceFee;

                // Create new order
                const now = new Date();
                const orderNumber = `${Math.floor(Math.random() * 90000) + 10000}`;
                const newOrder = {
                  id: `order-${Date.now()}`,
                  orderNumber: orderNumber,
                  date: now.toLocaleString('en-US', { 
                    month: 'short', 
                    day: 'numeric', 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  }),
                  status: 'Preparing' as const,
                  items: cartItems,
                  total: orderTotal,
                  restaurantName: cartItems[0]?.restaurantName || 'Restaurant',
                  deliveryAddress: '123 Main Street, Apt 4B, New York, NY 10001',
                  deliveryTime: '25-35 min',
                };

                // Add order to orders list
                setOrders(prev => [newOrder, ...prev]);

                // Clear cart
                clearCart();

                // Navigate to home
                setActiveTab('home');

                // Create notification after 1 second
                setTimeout(() => {
                  const notification = {
                    id: `notif-${Date.now()}`,
                    type: 'order_placed' as const,
                    title: 'Payment Successful!',
                    message: `Your order #${orderNumber} has been placed and is being prepared. Total: €${orderTotal.toFixed(2)}`,
                    time: 'Just now',
                    read: false,
                  };
                  addNotification(notification);
                }, 1000);
              }}
            />
          ) : activeTab === 'orders' ? (
            <OrdersScreen 
              onBack={() => setActiveTab('home')} 
              orders={orders}
              onSelectOrder={(order) => {
                setSelectedOrder(order);
                setActiveTab('orderDetail');
              }}
              onOrderAgain={(order) => {
                // Add all items from the order back to cart
                order.items.forEach(item => {
                  for (let i = 0; i < item.quantity; i++) {
                    addToCart(item);
                  }
                });
                // Navigate to cart
                setActiveTab('cart');
              }}
            />
          ) : activeTab === 'orderDetail' ? (
            <OrderDetailScreen 
              onBack={() => setActiveTab('orders')} 
              order={selectedOrder}
              onTrackOrder={() => setActiveTab('orderTracking')}
              onLeaveReview={() => setActiveTab('leaveReview')}
            />
          ) : activeTab === 'orderTracking' ? (
            <OrderTrackingScreen 
              onBack={() => setActiveTab('orderDetail')} 
              order={selectedOrder}
            />
          ) : activeTab === 'notifications' ? (
            <NotificationsScreen 
              onBack={() => setActiveTab('home')} 
              notifications={notifications}
              onMarkAsRead={markNotificationAsRead}
            />
          ) : activeTab === 'customerSupport' ? (
            <CustomerSupportScreen 
              onBack={() => setActiveTab('account')}
            />
          ) : activeTab === 'inviteFriends' ? (
            <InviteFriendsScreen 
              onBack={() => setActiveTab('account')}
            />
          ) : activeTab === 'rateZippyEats' ? (
            <RateZippyEatsScreen 
              onBack={() => setActiveTab('account')}
            />
          ) : activeTab === 'privacySecurity' ? (
            <PrivacySecurityScreen 
              onBack={() => setActiveTab('account')}
            />
          ) : activeTab === 'termsConditions' ? (
            <TermsConditionsScreen 
              onBack={() => setActiveTab('account')}
            />
          ) : activeTab === 'aboutZippyEats' ? (
            <AboutZippyEatsScreen 
              onBack={() => setActiveTab('account')}
            />
          ) : null}
        </main>

        {/* Bottom Navigation - Only show on main pages */}
        {['home', 'account', 'favourites', 'search', 'orders', 'cart'].includes(activeTab) && (
          <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-4 max-w-md mx-auto shadow-lg">
            <div className="flex items-center justify-between gap-3">
              <button 
                onClick={() => setActiveTab('home')}
                className={`size-14 rounded-full shadow-md flex items-center justify-center hover:shadow-lg transition-all ${
                  activeTab === 'home' 
                    ? 'bg-gradient-to-r from-orange-500 to-red-600' 
                    : 'bg-white'
                }`}
              >
                <Home className={`size-6 ${activeTab === 'home' ? 'text-white' : 'text-gray-600'}`} />
              </button>
              <button 
                onClick={() => setActiveTab('favourites')}
                className={`size-14 rounded-full shadow-md flex items-center justify-center hover:shadow-lg transition-all ${
                  activeTab === 'favourites' 
                    ? 'bg-gradient-to-r from-orange-500 to-red-600' 
                    : 'bg-white'
                }`}
              >
                <Heart className={`size-6 ${activeTab === 'favourites' ? 'text-white' : 'text-gray-600'}`} />
              </button>
              <button 
                onClick={() => setActiveTab('search')}
                className={`flex-1 flex items-center gap-3 px-6 py-4 rounded-full shadow-md hover:shadow-lg transition-all ${
                  activeTab === 'search' 
                    ? 'bg-gradient-to-r from-orange-500 to-red-600' 
                    : 'bg-white'
                }`}
              >
                <Search className={`size-5 ${activeTab === 'search' ? 'text-white' : 'text-gray-500'}`} />
                <span className={activeTab === 'search' ? 'text-white' : 'text-gray-500'}>Search</span>
              </button>
              <button 
                onClick={() => setActiveTab('orders')}
                className={`size-14 rounded-full shadow-md flex items-center justify-center hover:shadow-lg transition-all ${
                  activeTab === 'orders' 
                    ? 'bg-gradient-to-r from-orange-500 to-red-600' 
                    : 'bg-white'
                }`}
              >
                <Receipt className={`size-6 ${activeTab === 'orders' ? 'text-white' : 'text-gray-600'}`} />
              </button>
              <button 
                onClick={() => setActiveTab('cart')}
                className={`size-14 rounded-full shadow-md flex items-center justify-center hover:shadow-lg transition-all relative ${
                  activeTab === 'cart' 
                    ? 'bg-gradient-to-r from-orange-500 to-red-600' 
                    : 'bg-white'
                }`}
              >
                <ShoppingCart className={`size-6 ${activeTab === 'cart' ? 'text-white' : 'text-gray-600'}`} />
                {cartItems.length > 0 && (
                  <span className="absolute -top-1 -right-1 size-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {cartItems.reduce((total, item) => total + item.quantity, 0)}
                  </span>
                )}
              </button>
            </div>
          </nav>
        )}
      </div>
    </div>
  );
}