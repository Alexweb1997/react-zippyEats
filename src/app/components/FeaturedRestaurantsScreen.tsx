import { ArrowLeft, Heart } from 'lucide-react';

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

interface FeaturedRestaurantsScreenProps {
  onBack: () => void;
  restaurants: Restaurant[];
  favorites: number[];
  toggleFavorite: (id: number) => void;
  onSelectRestaurant: (restaurant: Restaurant) => void;
  title?: string;
}

export default function FeaturedRestaurantsScreen({ 
  onBack, 
  restaurants, 
  favorites, 
  toggleFavorite,
  onSelectRestaurant,
  title = 'Featured restaurants'
}: FeaturedRestaurantsScreenProps) {
  return (
    <div className="flex-1 overflow-y-auto pb-20 bg-white">
      {/* Header */}
      <div className="px-4 py-4 flex items-center gap-4 border-b border-gray-200">
        <button onClick={onBack} className="p-2">
          <ArrowLeft className="size-6" />
        </button>
        <h1 className="text-xl font-bold flex-1 text-center mr-12">{title}</h1>
      </div>

      {/* Restaurant Grid */}
      <div className="px-4 py-6">
        <div className="space-y-4">
          {restaurants.map((restaurant) => (
            <div 
              key={restaurant.id} 
              className="bg-white rounded-2xl overflow-hidden shadow-md cursor-pointer"
              onClick={() => onSelectRestaurant(restaurant)}
            >
              <div className="relative">
                <img
                  src={restaurant.image}
                  alt={restaurant.name}
                  className="w-full h-48 object-cover"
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
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1">{restaurant.name}</h3>
                <p className="text-sm text-gray-600">{restaurant.deliveryFee} • {restaurant.deliveryTime}</p>
                <div className="flex items-center gap-2 mt-2">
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
      </div>
    </div>
  );
}