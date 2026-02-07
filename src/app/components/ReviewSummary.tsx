import { Star, ChevronRight } from 'lucide-react';

interface Review {
  id: number;
  userName: string;
  rating: number;
  date: string;
  comment: string;
}

interface ReviewSummaryProps {
  rating: number;
  totalReviews: number;
  recentReviews: Review[];
  onViewAll: () => void;
}

export default function ReviewSummary({ rating, totalReviews, recentReviews, onViewAll }: ReviewSummaryProps) {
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
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-lg">Reviews & Ratings</h3>
        <button 
          onClick={onViewAll}
          className="flex items-center gap-1 text-sm text-orange-600 font-medium hover:text-orange-700"
        >
          View All
          <ChevronRight className="size-4" />
        </button>
      </div>

      {/* Overall Rating */}
      <div className="flex items-center gap-4 mb-6 pb-4 border-b border-gray-200">
        <div className="text-center">
          <div className="text-4xl font-bold mb-2">{rating}</div>
          <div className="flex items-center justify-center gap-1 mb-1">
            {renderStars(Math.round(rating))}
          </div>
          <p className="text-xs text-gray-600">{totalReviews} reviews</p>
        </div>
        <div className="flex-1">
          <p className="text-sm text-gray-600 mb-2">Based on {totalReviews} customer reviews</p>
          <button 
            onClick={onViewAll}
            className="text-sm text-orange-600 font-medium hover:text-orange-700"
          >
            See detailed breakdown →
          </button>
        </div>
      </div>

      {/* Recent Reviews Preview */}
      <div className="space-y-4">
        <h4 className="font-bold text-sm text-gray-700">Recent Reviews</h4>
        {recentReviews.slice(0, 3).map((review) => (
          <div key={review.id} className="border-b border-gray-100 last:border-0 pb-4 last:pb-0">
            <div className="flex items-start gap-3 mb-2">
              <div className="size-10 rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                {review.userName.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h5 className="font-bold text-sm">{review.userName}</h5>
                  <span className="text-xs text-gray-500">{review.date}</span>
                </div>
                <div className="flex items-center gap-1 mb-2">
                  {renderStars(review.rating)}
                </div>
                <p className="text-sm text-gray-700 line-clamp-2">{review.comment}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View All Button */}
      {totalReviews > 3 && (
        <button 
          onClick={onViewAll}
          className="w-full mt-4 py-3 border-2 border-gray-200 rounded-xl font-medium text-sm hover:border-orange-500 hover:text-orange-600 transition-colors"
        >
          View All {totalReviews} Reviews
        </button>
      )}
    </div>
  );
}
