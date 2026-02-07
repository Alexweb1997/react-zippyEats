import { Search as SearchIcon, SlidersHorizontal, X } from 'lucide-react';
import { useState } from 'react';

interface Restaurant {
  id: number;
  name: string;
  image: string;
  deliveryFee: string;
  deliveryTime: string;
  rating: number;
  reviews: string;
  badge?: string;
  isOpen?: boolean;
  minimumOrder?: string;
}

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
  restaurant: string;
}

interface SearchScreenProps {
  onBack: () => void;
  allRestaurants: Restaurant[];
  onSelectRestaurant: (restaurant: Restaurant) => void;
  addToCart: (item: any) => void;
}

export default function SearchScreen({ onBack, allRestaurants, onSelectRestaurant, addToCart }: SearchScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<'rating' | 'deliveryTime' | 'deliveryFee' | 'none'>('none');
  const [filterRating, setFilterRating] = useState<number>(0);
  const [filterOpen, setFilterOpen] = useState(false);
  const [filterMaxDeliveryFee, setFilterMaxDeliveryFee] = useState<number>(0);

  const menuItems: MenuItem[] = [
    {
      id: 1,
      name: 'Classic Burger',
      description: 'Juicy beef patty with lettuce, tomato, and special sauce',
      price: '8.99 €',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      category: 'Burgers',
      restaurant: 'Burger House'
    },
    {
      id: 2,
      name: 'Margherita Pizza',
      description: 'Fresh mozzarella, tomato sauce, and basil',
      price: '12.50 €',
      image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      category: 'Pizza',
      restaurant: 'La Bella Italia'
    },
    {
      id: 3,
      name: 'Caesar Salad',
      description: 'Crispy romaine lettuce with parmesan and croutons',
      price: '7.99 €',
      image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      category: 'Salads',
      restaurant: 'Salad Bar'
    },
    {
      id: 4,
      name: 'Chicken Wings',
      description: 'Spicy buffalo wings with blue cheese dip',
      price: '9.99 €',
      image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      category: 'Appetizers',
      restaurant: 'Wing Stop'
    },
    {
      id: 5,
      name: 'Pasta Carbonara',
      description: 'Creamy pasta with bacon and parmesan',
      price: '11.50 €',
      image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      category: 'Pasta',
      restaurant: 'Pasta Paradise'
    },
    {
      id: 6,
      name: 'Sushi Roll Combo',
      description: 'Assorted fresh sushi rolls with wasabi and ginger',
      price: '15.99 €',
      image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      category: 'Sushi',
      restaurant: 'Sushi Master'
    },
    {
      id: 7,
      name: 'Beef Tacos',
      description: 'Three soft tacos with seasoned beef and toppings',
      price: '10.99 €',
      image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      category: 'Mexican',
      restaurant: 'Taco Fiesta'
    },
    {
      id: 8,
      name: 'French Fries',
      description: 'Crispy golden fries with ketchup',
      price: '3.99 €',
      image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      category: 'Sides',
      restaurant: 'Fast Food Hub'
    },
    {
      id: 9,
      name: 'Chocolate Cake',
      description: 'Rich chocolate cake with frosting',
      price: '6.50 €',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      category: 'Desserts',
      restaurant: 'Dessert Studio'
    },
    {
      id: 10,
      name: 'Ramen Bowl',
      description: 'Japanese noodle soup with pork and egg',
      price: '13.99 €',
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      category: 'Asian',
      restaurant: 'Ramen House'
    },
    {
      id: 11,
      name: 'Chicken Biryani',
      description: 'Fragrant rice with spiced chicken',
      price: '14.50 €',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      category: 'Indian',
      restaurant: 'Spice Paradise'
    },
    {
      id: 12,
      name: 'Pad Thai',
      description: 'Thai stir-fried noodles with shrimp',
      price: '12.99 €',
      image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      category: 'Thai',
      restaurant: 'Thai Basil'
    },
    {
      id: 13,
      name: 'BBQ Ribs',
      description: 'Tender pork ribs with BBQ sauce',
      price: '16.99 €',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      category: 'BBQ',
      restaurant: 'BBQ Pit'
    },
    {
      id: 14,
      name: 'Greek Salad',
      description: 'Fresh vegetables with feta cheese',
      price: '8.50 €',
      image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      category: 'Greek',
      restaurant: 'Greek Taverna'
    },
    {
      id: 15,
      name: 'Pho Soup',
      description: 'Vietnamese beef noodle soup',
      price: '11.99 €',
      image: 'https://images.unsplash.com/photo-1591814468924-caf88d1232e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      category: 'Vietnamese',
      restaurant: 'Pho Palace'
    },
    {
      id: 16,
      name: 'Pepperoni Pizza',
      description: 'Classic pizza with pepperoni and cheese',
      price: '13.99 €',
      image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      category: 'Pizza',
      restaurant: 'Pizza Express'
    },
    {
      id: 17,
      name: 'Salmon Sushi',
      description: 'Fresh salmon nigiri and rolls',
      price: '17.99 €',
      image: 'https://images.unsplash.com/photo-1583623025817-d180a2221d0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      category: 'Sushi',
      restaurant: 'Sushi Master'
    },
    {
      id: 18,
      name: 'Veggie Burger',
      description: 'Plant-based patty with fresh vegetables',
      price: '9.50 €',
      image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      category: 'Burgers',
      restaurant: 'Veggie Delight'
    },
    {
      id: 19,
      name: 'Fried Chicken',
      description: 'Crispy fried chicken pieces',
      price: '10.50 €',
      image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      category: 'Chicken',
      restaurant: 'Fried Chicken'
    },
    {
      id: 20,
      name: 'Spring Rolls',
      description: 'Crispy vegetable spring rolls',
      price: '5.99 €',
      image: 'https://images.unsplash.com/photo-1541014741259-de529411b96a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=300',
      category: 'Appetizers',
      restaurant: 'Spring Roll'
    },
  ];

  // Apply filters
  let filteredRestaurants = searchQuery
    ? allRestaurants.filter(restaurant =>
        restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.badge?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  // Apply rating filter
  if (filterRating > 0) {
    filteredRestaurants = filteredRestaurants.filter(r => r.rating >= filterRating);
  }

  // Apply open status filter
  if (filterOpen) {
    filteredRestaurants = filteredRestaurants.filter(r => r.isOpen);
  }

  // Apply delivery fee filter
  if (filterMaxDeliveryFee > 0) {
    filteredRestaurants = filteredRestaurants.filter(r => {
      const fee = parseFloat(r.deliveryFee.replace(',', '.'));
      return fee <= filterMaxDeliveryFee;
    });
  }

  // Apply sorting
  if (sortBy === 'rating') {
    filteredRestaurants = [...filteredRestaurants].sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'deliveryTime') {
    filteredRestaurants = [...filteredRestaurants].sort((a, b) => {
      const timeA = parseInt(a.deliveryTime);
      const timeB = parseInt(b.deliveryTime);
      return timeA - timeB;
    });
  } else if (sortBy === 'deliveryFee') {
    filteredRestaurants = [...filteredRestaurants].sort((a, b) => {
      const feeA = parseFloat(a.deliveryFee.replace(',', '.'));
      const feeB = parseFloat(b.deliveryFee.replace(',', '.'));
      return feeA - feeB;
    });
  }

  const filteredMenuItems = searchQuery
    ? menuItems.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const hasResults = filteredMenuItems.length > 0 || filteredRestaurants.length > 0;
  const totalResults = filteredMenuItems.length + filteredRestaurants.length;

  // Find restaurant by name
  const findRestaurantByName = (restaurantName: string) => {
    return allRestaurants.find(r => r.name.toLowerCase() === restaurantName.toLowerCase());
  };

  const clearFilters = () => {
    setSortBy('none');
    setFilterRating(0);
    setFilterOpen(false);
    setFilterMaxDeliveryFee(0);
  };

  const hasActiveFilters = sortBy !== 'none' || filterRating > 0 || filterOpen || filterMaxDeliveryFee > 0;

  return (
    <div className="flex-1 overflow-y-auto pb-20">
      {/* Search Header */}
      <div className="px-4 pt-4 pb-2 bg-white sticky top-0 z-20">
        <div className="flex items-center gap-3 bg-gray-100 rounded-full px-4 py-4 mb-3">
          <SearchIcon className="size-6 text-gray-400 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search for dishes, restaurants..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-transparent outline-none text-lg"
            autoFocus
          />
        </div>

        {/* Filter and Sort Bar */}
        {searchQuery && (
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full border-2 transition-colors flex-shrink-0 ${
                hasActiveFilters 
                  ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white border-transparent' 
                  : 'bg-white border-gray-300 hover:border-gray-400'
              }`}
            >
              <SlidersHorizontal className="size-4" />
              <span className="text-sm font-medium">Filters</span>
              {hasActiveFilters && (
                <span className="size-5 rounded-full bg-white text-orange-500 text-xs font-bold flex items-center justify-center">
                  {(sortBy !== 'none' ? 1 : 0) + (filterRating > 0 ? 1 : 0) + (filterOpen ? 1 : 0) + (filterMaxDeliveryFee > 0 ? 1 : 0)}
                </span>
              )}
            </button>

            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 px-3 py-2 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors text-sm font-medium flex-shrink-0"
              >
                <X className="size-4" />
                Clear
              </button>
            )}
          </div>
        )}
      </div>

      {/* Filters Panel */}
      {showFilters && searchQuery && (
        <div className="px-4 py-4 bg-white border-b border-gray-200 space-y-4">
          {/* Sort By */}
          <div>
            <label className="block text-sm font-bold mb-2">Sort By</label>
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setSortBy('rating')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  sortBy === 'rating'
                    ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white'
                    : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                ⭐ Rating
              </button>
              <button
                onClick={() => setSortBy('deliveryTime')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  sortBy === 'deliveryTime'
                    ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white'
                    : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                ⏱️ Fastest
              </button>
              <button
                onClick={() => setSortBy('deliveryFee')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  sortBy === 'deliveryFee'
                    ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white'
                    : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                💰 Lowest Fee
              </button>
            </div>
          </div>

          {/* Filter by Rating */}
          <div>
            <label className="block text-sm font-bold mb-2">Minimum Rating</label>
            <div className="flex gap-2">
              {[4.0, 4.5, 4.8].map(rating => (
                <button
                  key={rating}
                  onClick={() => setFilterRating(filterRating === rating ? 0 : rating)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    filterRating === rating
                      ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white'
                      : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  {rating}+ ⭐
                </button>
              ))}
            </div>
          </div>

          {/* Filter by Status */}
          <div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={filterOpen}
                onChange={(e) => setFilterOpen(e.target.checked)}
                className="size-5 rounded accent-orange-500"
              />
              <span className="text-sm font-medium">Open Now Only</span>
            </label>
          </div>

          {/* Filter by Max Delivery Fee */}
          <div>
            <label className="block text-sm font-bold mb-2">Max Delivery Fee</label>
            <div className="flex gap-2">
              {[5, 10, 15].map(fee => (
                <button
                  key={fee}
                  onClick={() => setFilterMaxDeliveryFee(filterMaxDeliveryFee === fee ? 0 : fee)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    filterMaxDeliveryFee === fee
                      ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white'
                      : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  {fee} €
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Search Results */}
      <div className="px-4 py-4">
        {!searchQuery ? (
          <div className="text-center py-12">
            <SearchIcon className="size-16 mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 text-lg">Search for dishes or restaurants</p>
            <p className="text-gray-400 text-sm mt-2">Try "burger", "sushi", or "pizza"</p>
          </div>
        ) : !hasResults ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No results found for "{searchQuery}"</p>
            <p className="text-gray-400 text-sm mt-2">Try searching for something else</p>
          </div>
        ) : (
          <>
            {/* Results Summary */}
            <p className="text-sm text-gray-600 mb-4">
              {totalResults} result{totalResults !== 1 ? 's' : ''} found{hasActiveFilters && ' (filtered)'}
            </p>

            {/* Menu Items Section */}
            {filteredMenuItems.length > 0 && (
              <div className="mb-6">
                <h2 className="text-lg font-bold mb-3">Dishes ({filteredMenuItems.length})</h2>
                <div className="space-y-3">
                  {filteredMenuItems.map((item) => {
                    const itemRestaurant = findRestaurantByName(item.restaurant);
                    return (
                      <div
                        key={`item-${item.id}`}
                        className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
                      >
                        <div className="flex gap-4 p-4">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="size-24 rounded-xl object-cover flex-shrink-0 cursor-pointer"
                            onClick={() => {
                              if (itemRestaurant) {
                                onSelectRestaurant(itemRestaurant);
                              }
                            }}
                          />
                          <div className="flex-1 min-w-0">
                            <h3 
                              className="font-bold text-lg mb-1 cursor-pointer hover:text-gray-700"
                              onClick={() => {
                                if (itemRestaurant) {
                                  onSelectRestaurant(itemRestaurant);
                                }
                              }}
                            >
                              {item.name}
                            </h3>
                            <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                              {item.description}
                            </p>
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-sm text-gray-500">{item.restaurant}</span>
                              <span className="font-bold text-lg">{item.price}</span>
                            </div>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                addToCart({
                                  id: item.id,
                                  name: item.name,
                                  price: item.price,
                                  image: item.image,
                                  restaurantName: item.restaurant,
                                });
                              }}
                              className="w-full bg-black text-white py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors"
                            >
                              Add to Cart
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Restaurants Section */}
            {filteredRestaurants.length > 0 && (
              <div>
                <h2 className="text-lg font-bold mb-3">Restaurants ({filteredRestaurants.length})</h2>
                <div className="space-y-3">
                  {filteredRestaurants.slice(0, 20).map((restaurant) => (
                    <div
                      key={`restaurant-${restaurant.id}`}
                      className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow cursor-pointer"
                      onClick={() => onSelectRestaurant(restaurant)}
                    >
                      <div className="flex gap-4 p-4">
                        <div className="relative">
                          <img
                            src={restaurant.image}
                            alt={restaurant.name}
                            className="size-24 rounded-xl object-cover flex-shrink-0"
                          />
                          {restaurant.isOpen !== undefined && (
                            <div className={`absolute top-1 left-1 px-2 py-0.5 rounded-full text-xs font-bold ${restaurant.isOpen ? 'bg-green-500 text-white' : 'bg-gray-800 text-white'}`}>
                              {restaurant.isOpen ? 'Open' : 'Closed'}
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-lg mb-1">{restaurant.name}</h3>
                          <div className="flex items-center gap-1 mb-2">
                            <span className="text-sm">⭐ {restaurant.rating}</span>
                            <span className="text-sm text-gray-600">({restaurant.reviews})</span>
                            {restaurant.badge && (
                              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full ml-1">
                                {restaurant.badge}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-500">{restaurant.deliveryTime}</span>
                            <span className="font-medium">{restaurant.deliveryFee}</span>
                          </div>
                          {restaurant.minimumOrder && (
                            <p className="text-xs text-gray-500 mt-1">Min. {restaurant.minimumOrder}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}