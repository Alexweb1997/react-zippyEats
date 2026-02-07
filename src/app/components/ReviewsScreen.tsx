import { ArrowLeft, Star, ThumbsUp, Filter } from 'lucide-react';
import { useState } from 'react';

interface Review {
  id: number;
  userName: string;
  userAvatar?: string;
  rating: number;
  date: string;
  comment: string;
  helpful: number;
  orderItems?: string[];
}

interface ReviewsScreenProps {
  onBack: () => void;
  restaurantName: string;
  restaurantRating: number;
  totalReviews: number;
  reviews: Review[];
}

export default function ReviewsScreen({ 
  onBack, 
  restaurantName, 
  restaurantRating, 
  totalReviews,
  reviews 
}: ReviewsScreenProps) {
  const [sortBy, setSortBy] = useState<'recent' | 'highest' | 'lowest'>('recent');
  const [filterRating, setFilterRating] = useState<number | null>(null);

  // Calculate rating breakdown
  const ratingCounts = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: reviews.filter(r => r.rating === rating).length,
    percentage: (reviews.filter(r => r.rating === rating).length / totalReviews) * 100
  }));

  // Filter and sort reviews
  const filteredReviews = reviews
    .filter(review => filterRating ? review.rating === filterRating : true)
    .sort((a, b) => {
      if (sortBy === 'highest') return b.rating - a.rating;
      if (sortBy === 'lowest') return a.rating - b.rating;
      return 0; // recent (default order)
    });

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`size-4 ${
          i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="flex-1 overflow-y-auto pb-20 bg-gray-50">
      {/* Header */}
      <div className="px-4 py-4 bg-white border-b border-gray-200">
        <div className="flex items-center gap-4 mb-4">
          <button 
            onClick={onBack} 
            className="size-10 rounded-full bg-gray-100 flex items-center justify-center"
          >
            <ArrowLeft className="size-5" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-bold">{restaurantName}</h1>
            <p className="text-sm text-gray-600">Reviews & Ratings</p>
          </div>
        </div>

        {/* Overall Rating Summary */}
        <div className="flex items-center gap-6 py-4">
          <div className="text-center">
            <div className="text-5xl font-bold mb-2">{restaurantRating}</div>
            <div className="flex items-center justify-center gap-1 mb-1">
              {renderStars(Math.round(restaurantRating))}
            </div>
            <p className="text-sm text-gray-600">{totalReviews} reviews</p>
          </div>

          {/* Rating Breakdown */}
          <div className="flex-1 space-y-2">
            {ratingCounts.map(({ rating, count, percentage }) => (
              <button
                key={rating}
                onClick={() => setFilterRating(filterRating === rating ? null : rating)}
                className={`w-full flex items-center gap-2 text-sm hover:opacity-70 transition-opacity ${
                  filterRating === rating ? 'opacity-100' : 'opacity-60'
                }`}
              >
                <span className="w-3">{rating}</span>
                <Star className="size-3 fill-yellow-400 text-yellow-400" />
                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-yellow-400 rounded-full transition-all"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="w-8 text-right">{count}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sort & Filter Bar */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center gap-3">
          <Filter className="size-4 text-gray-600" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <option value="recent">Most Recent</option>
            <option value="highest">Highest Rated</option>
            <option value="lowest">Lowest Rated</option>
          </select>
          {filterRating && (
            <button
              onClick={() => setFilterRating(null)}
              className="text-sm text-orange-600 font-medium"
            >
              Clear Filter
            </button>
          )}
        </div>
      </div>

      {/* Reviews List */}
      <div className="px-4 py-6 space-y-4">
        {filteredReviews.length === 0 ? (
          <div className="text-center py-12">
            <Star className="size-16 mx-auto text-gray-300 mb-4" />
            <h3 className="font-bold text-lg mb-2">No reviews found</h3>
            <p className="text-gray-600 text-sm">Try adjusting your filters</p>
          </div>
        ) : (
          filteredReviews.map((review) => (
            <div key={review.id} className="bg-white rounded-2xl p-4 shadow-sm">
              {/* Review Header */}
              <div className="flex items-start gap-3 mb-3">
                <div className="size-12 rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white font-bold flex-shrink-0">
                  {review.userName.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold">{review.userName}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex items-center gap-1">
                      {renderStars(review.rating)}
                    </div>
                    <span className="text-xs text-gray-500">• {review.date}</span>
                  </div>
                </div>
              </div>

              {/* Review Content */}
              <p className="text-gray-700 mb-3 leading-relaxed">{review.comment}</p>

              {/* Order Items */}
              {review.orderItems && review.orderItems.length > 0 && (
                <div className="mb-3 flex flex-wrap gap-2">
                  {review.orderItems.map((item, idx) => (
                    <span 
                      key={idx}
                      className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              )}

              {/* Helpful Button */}
              <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-orange-600 transition-colors">
                <ThumbsUp className="size-4" />
                <span>Helpful ({review.helpful})</span>
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
