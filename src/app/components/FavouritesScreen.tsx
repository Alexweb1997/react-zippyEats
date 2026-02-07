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

interface FavouritesScreenProps {
  onBack: () => void;
  favorites: number[];
  allRestaurants: Restaurant[];
  toggleFavorite: (id: number) => void;
  onSelectRestaurant: (restaurant: Restaurant) => void;
}

export default function FavouritesScreen({ onBack, favorites, allRestaurants, toggleFavorite, onSelectRestaurant }: FavouritesScreenProps) {
  const favoriteRestaurants = allRestaurants.filter(r => favorites.includes(r.id));

  return (
    <div className="flex-1 overflow-y-auto pb-20 bg-white">
      {/* Header */}
      <div className="px-4 py-4 flex items-center gap-4 border-b border-gray-200">
        <h1 className="text-xl font-bold flex-1 text-center">Your Favourites</h1>
      </div>

      {/* Favorites List */}
      <div className="px-4 py-6">
        {favoriteRestaurants.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 min-h-[60vh]">
            <div className="size-24 rounded-full bg-red-50 flex items-center justify-center mb-6">
              <Heart className="size-12 text-red-300" />
            </div>
            <h2 className="text-2xl font-bold mb-2">No favorites yet</h2>
            <p className="text-gray-600 text-center mb-8 px-8">
              Save your favorite restaurants here for quick access later
            </p>
            <button 
              onClick={onBack}
              className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-full font-medium hover:from-orange-600 hover:to-red-700 transition-colors"
            >
              Explore Restaurants
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-bold mb-4">Your Favorites</h2>
            <div className="space-y-4">
              {favoriteRestaurants.map((restaurant) => (
                <div 
                  key={restaurant.id} 
                  className="bg-white rounded-2xl overflow-hidden shadow-md cursor-pointer"
                  onClick={() => onSelectRestaurant(restaurant)}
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
                        <Heart className="size-5 fill-red-500 text-red-500" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}