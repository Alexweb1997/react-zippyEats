import { ArrowLeft, Heart, Star, Clock, DollarSign } from 'lucide-react';

interface Restaurant {
  id: number;
  name: string;
  image: string;
  deliveryFee: string;
  deliveryTime: string;
  rating: number;
  reviews: string;
  badge?: string;
}

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
}

interface RestaurantDetailScreenProps {
  restaurant: Restaurant;
  onBack: () => void;
  isFavorite: boolean;
  toggleFavorite: (id: number) => void;
  addToCart: (item: any) => void;
  onViewReviews?: () => void;
}

export default function RestaurantDetailScreen({ 
  restaurant, 
  onBack, 
  isFavorite, 
  toggleFavorite,
  addToCart,
  onViewReviews
}: RestaurantDetailScreenProps) {
  const menuItems: MenuItem[] = [
    {
      id: 1,
      name: 'Classic Burger',
      description: 'Juicy beef patty with lettuce, tomato, and special sauce',
      price: '8.99 €',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      category: 'Burgers'
    },
    {
      id: 2,
      name: 'Margherita Pizza',
      description: 'Fresh mozzarella, tomato sauce, and basil',
      price: '12.50 €',
      image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      category: 'Pizza'
    },
    {
      id: 3,
      name: 'Caesar Salad',
      description: 'Crispy romaine lettuce with parmesan and croutons',
      price: '7.99 €',
      image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      category: 'Salads'
    },
    {
      id: 4,
      name: 'Chicken Wings',
      description: 'Spicy buffalo wings with blue cheese dip',
      price: '9.99 €',
      image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      category: 'Appetizers'
    },
    {
      id: 5,
      name: 'Pasta Carbonara',
      description: 'Creamy pasta with bacon and parmesan',
      price: '11.50 €',
      image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      category: 'Pasta'
    },
    {
      id: 6,
      name: 'Sushi Roll Combo',
      description: 'Assorted fresh sushi rolls with wasabi and ginger',
      price: '15.99 €',
      image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      category: 'Sushi'
    },
    {
      id: 7,
      name: 'Beef Tacos',
      description: 'Three soft tacos with seasoned beef and toppings',
      price: '10.99 €',
      image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      category: 'Mexican'
    },
    {
      id: 8,
      name: 'French Fries',
      description: 'Crispy golden fries with ketchup',
      price: '3.99 €',
      image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      category: 'Sides'
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto pb-20 bg-white">
      {/* Header Image */}
      <div className="relative">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-64 object-cover"
        />
        <button 
          onClick={onBack}
          className="absolute top-4 left-4 size-10 bg-white rounded-full flex items-center justify-center shadow-md"
        >
          <ArrowLeft className="size-5" />
        </button>
        <button 
          onClick={() => toggleFavorite(restaurant.id)}
          className="absolute top-4 right-4 size-10 bg-white rounded-full flex items-center justify-center shadow-md"
        >
          <Heart className={`size-5 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
        </button>
      </div>

      {/* Restaurant Info */}
      <div className="px-4 py-6">
        <h1 className="text-3xl font-bold mb-2">{restaurant.name}</h1>
        
        {/* Rating and Details */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-1">
            <Star className="size-5 fill-yellow-400 text-yellow-400" />
            <span className="font-medium">{restaurant.rating}</span>
            <span className="text-gray-600">({restaurant.reviews})</span>
          </div>
          <div className="flex items-center gap-1 text-gray-600">
            <Clock className="size-5" />
            <span>{restaurant.deliveryTime}</span>
          </div>
          <div className="flex items-center gap-1 text-gray-600">
            <DollarSign className="size-5" />
            <span>{restaurant.deliveryFee}</span>
          </div>
        </div>

        {restaurant.badge && (
          <div className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium mb-4">
            🏆 {restaurant.badge}
          </div>
        )}

        {/* Delivery Info */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <h3 className="font-bold mb-2">Delivery Information</h3>
          <div className="space-y-1 text-sm text-gray-600">
            <p>• Delivery time: {restaurant.deliveryTime}</p>
            <p>• Delivery fee: {restaurant.deliveryFee}</p>
            <p>• Minimum order: 10,00 €</p>
          </div>
        </div>

        {/* Reviews Preview */}
        {onViewReviews && (
          <div className="bg-white border border-gray-200 rounded-2xl p-4 mb-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-lg">Customer Reviews</h3>
              <button 
                onClick={onViewReviews}
                className="text-sm text-orange-600 font-medium hover:text-orange-700"
              >
                See all →
              </button>
            </div>
            
            <div className="flex items-center gap-4 mb-3">
              <div className="flex items-center gap-1">
                <Star className="size-5 fill-yellow-400 text-yellow-400" />
                <span className="font-bold text-lg">{restaurant.rating}</span>
              </div>
              <span className="text-gray-600">{restaurant.reviews} reviews</span>
            </div>

            {/* Sample Review */}
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <div className="size-8 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-white font-bold text-sm">
                  S
                </div>
                <div>
                  <p className="font-medium text-sm">Sarah Johnson</p>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="size-3 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-600 line-clamp-2">
                Amazing food! The sushi was incredibly fresh and the presentation was beautiful. Highly recommend!
              </p>
            </div>

            <button
              onClick={onViewReviews}
              className="w-full mt-3 py-2 bg-gray-100 text-gray-800 rounded-full font-medium hover:bg-gray-200 transition-colors text-sm"
            >
              Read More Reviews
            </button>
          </div>
        )}

        {/* Menu Section */}
        <h2 className="text-2xl font-bold mb-4">Menu</h2>
        <div className="space-y-4">
          {menuItems.map((item) => (
            <div 
              key={item.id} 
              className="flex gap-4 bg-white rounded-xl shadow-sm border border-gray-100 p-3 hover:shadow-md transition-shadow cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.name}
                className="size-24 rounded-lg object-cover"
              />
              <div className="flex-1">
                <h3 className="font-bold text-lg mb-1">{item.name}</h3>
                <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                  {item.description}
                </p>
                <p className="font-bold text-green-600">{item.price}</p>
              </div>
              <button 
                className="self-center bg-black text-white size-8 rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors"
                onClick={() => addToCart(item)}
              >
                +
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}