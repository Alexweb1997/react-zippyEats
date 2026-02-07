import { ArrowLeft, Star, ThumbsUp, Filter } from 'lucide-react';
import { useState } from 'react';

interface Review {
  id: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  date: string;
  comment: string;
  likes: number;
  orderedItems?: string[];
}

interface RestaurantReviewsScreenProps {
  onBack: () => void;
  restaurant: any;
  onLeaveReview: () => void;
}

export default function RestaurantReviewsScreen({ onBack, restaurant, onLeaveReview }: RestaurantReviewsScreenProps) {
  const [sortBy, setSortBy] = useState<'recent' | 'highest' | 'lowest'>('recent');
  const [filterRating, setFilterRating] = useState<number>(0);

  // Mock reviews data
  const allReviews: Review[] = [
    {
      id: '1',
      userName: 'Sarah Johnson',
      userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
      rating: 5,
      date: '2 days ago',
      comment: 'Amazing food! The sushi was incredibly fresh and the presentation was beautiful. Delivery was quick too. Highly recommend!',
      likes: 24,
      orderedItems: ['Salmon Roll', 'Tuna Sashimi'],
    },
    {
      id: '2',
      userName: 'Michael Chen',
      userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
      rating: 4,
      date: '5 days ago',
      comment: 'Great quality food and generous portions. Only issue was the delivery took a bit longer than expected, but the food was still warm.',
      likes: 15,
      orderedItems: ['Dragon Roll'],
    },
    {
      id: '3',
      userName: 'Emma Williams',
      userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
      rating: 5,
      date: '1 week ago',
      comment: 'Best sushi in town! Fresh ingredients, perfect rice, and amazing customer service. This is my go-to place now.',
      likes: 42,
    },
    {
      id: '4',
      userName: 'James Rodriguez',
      userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
      rating: 3,
      date: '1 week ago',
      comment: 'Food was okay but not exceptional. Expected more based on the ratings. Portion sizes were smaller than I thought.',
      likes: 8,
    },
    {
      id: '5',
      userName: 'Lisa Anderson',
      userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
      rating: 5,
      date: '2 weeks ago',
      comment: 'Absolutely delicious! Every roll was perfect. The spicy tuna is a must-try. Will definitely order again!',
      likes: 31,
    },
    {
      id: '6',
      userName: 'David Kim',
      userAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100',
      rating: 4,
      date: '2 weeks ago',
      comment: 'Very good sushi, fresh fish and good variety. Prices are reasonable for the quality. Would give 5 stars if packaging was better.',
      likes: 19,
    },
  ];

  // Calculate rating breakdown
  const totalReviews = allReviews.length;
  const averageRating = restaurant.rating || 4.7;
  const ratingBreakdown = {
    5: allReviews.filter(r => r.rating === 5).length,
    4: allReviews.filter(r => r.rating === 4).length,
    3: allReviews.filter(r => r.rating === 3).length,
    2: allReviews.filter(r => r.rating === 2).length,
    1: allReviews.filter(r => r.rating === 1).length,
  };

  // Apply filters and sorting
  let filteredReviews = filterRating > 0 
    ? allReviews.filter(r => r.rating === filterRating)
    : allReviews;

  if (sortBy === 'highest') {
    filteredReviews = [...filteredReviews].sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'lowest') {
    filteredReviews = [...filteredReviews].sort((a, b) => a.rating - b.rating);
  }

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`size-4 ${
              star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="flex-1 overflow-y-auto pb-20 bg-gray-50">
      {/* Header */}
      <div className="px-4 py-4 bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="size-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200">
            <ArrowLeft className="size-5" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-bold">Reviews</h1>
            <p className="text-sm text-gray-600">{restaurant.name}</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Rating Summary */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-6 mb-6">
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">{averageRating}</div>
              {renderStars(Math.round(averageRating))}
              <p className="text-sm text-gray-600 mt-2">{totalReviews} reviews</p>
            </div>

            {/* Rating Breakdown */}
            <div className="flex-1 space-y-2">
              {[5, 4, 3, 2, 1].map((star) => {
                const count = ratingBreakdown[star as keyof typeof ratingBreakdown];
                const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
                
                return (
                  <button
                    key={star}
                    onClick={() => setFilterRating(filterRating === star ? 0 : star)}
                    className={`w-full flex items-center gap-2 hover:bg-gray-50 p-1 rounded transition-colors ${
                      filterRating === star ? 'bg-orange-50' : ''
                    }`}
                  >
                    <span className="text-sm font-medium w-4">{star}</span>
                    <Star className="size-3 fill-yellow-400 text-yellow-400" />
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-yellow-400"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-600 w-8 text-right">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Leave Review Button */}
          <button
            onClick={onLeaveReview}
            className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white py-3 rounded-full font-medium hover:opacity-90 transition-opacity"
          >
            Leave a Review
          </button>
        </div>

        {/* Sort & Filter */}
        <div className="flex items-center gap-2 overflow-x-auto">
          <button
            onClick={() => setSortBy('recent')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex-shrink-0 ${
              sortBy === 'recent'
                ? 'bg-black text-white'
                : 'bg-white border border-gray-300 hover:border-gray-400'
            }`}
          >
            Most Recent
          </button>
          <button
            onClick={() => setSortBy('highest')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex-shrink-0 ${
              sortBy === 'highest'
                ? 'bg-black text-white'
                : 'bg-white border border-gray-300 hover:border-gray-400'
            }`}
          >
            Highest Rated
          </button>
          <button
            onClick={() => setSortBy('lowest')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex-shrink-0 ${
              sortBy === 'lowest'
                ? 'bg-black text-white'
                : 'bg-white border border-gray-300 hover:border-gray-400'
            }`}
          >
            Lowest Rated
          </button>
          {filterRating > 0 && (
            <button
              onClick={() => setFilterRating(0)}
              className="px-4 py-2 rounded-full text-sm font-medium bg-orange-100 text-orange-600 hover:bg-orange-200 transition-colors flex-shrink-0"
            >
              Clear Filter
            </button>
          )}
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          {filteredReviews.map((review) => (
            <div key={review.id} className="bg-white rounded-2xl p-4 shadow-sm">
              {/* User Info */}
              <div className="flex items-start gap-3 mb-3">
                {review.userAvatar ? (
                  <img
                    src={review.userAvatar}
                    alt={review.userName}
                    className="size-12 rounded-full object-cover"
                  />
                ) : (
                  <div className="size-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-bold">
                    {review.userName.charAt(0)}
                  </div>
                )}
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-bold">{review.userName}</h4>
                    <span className="text-sm text-gray-600">{review.date}</span>
                  </div>
                  {renderStars(review.rating)}
                </div>
              </div>

              {/* Review Content */}
              <p className="text-gray-800 mb-3">{review.comment}</p>

              {/* Ordered Items */}
              {review.orderedItems && review.orderedItems.length > 0 && (
                <div className="mb-3">
                  <p className="text-xs text-gray-500 mb-1">Ordered:</p>
                  <div className="flex gap-2 flex-wrap">
                    {review.orderedItems.map((item, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-600"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Helpful Button */}
              <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-800 transition-colors">
                <ThumbsUp className="size-4" />
                <span>Helpful ({review.likes})</span>
              </button>
            </div>
          ))}
        </div>

        {filteredReviews.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No reviews match your filter</p>
          </div>
        )}
      </div>
    </div>
  );
}
