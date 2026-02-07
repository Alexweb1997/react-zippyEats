import { ArrowLeft, Star, Camera } from 'lucide-react';
import { useState } from 'react';

interface LeaveReviewScreenProps {
  onBack: () => void;
  order: any;
  onSubmit: (rating: number, comment: string) => void;
}

export default function LeaveReviewScreen({ 
  onBack, 
  order,
  onSubmit 
}: LeaveReviewScreenProps) {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState('');

  const handleSubmit = () => {
    if (rating > 0) {
      onSubmit(rating, comment);
    }
  };

  const isValid = rating > 0;

  const restaurantName = order?.restaurantName || 'Restaurant';
  const orderItems = order?.items?.map((item: any) => item.name) || [];

  return (
    <div className="flex-1 overflow-y-auto pb-20 bg-gray-50">
      {/* Header */}
      <div className="px-4 py-4 bg-white border-b border-gray-200">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack} 
            className="size-10 rounded-full bg-gray-100 flex items-center justify-center"
          >
            <ArrowLeft className="size-5" />
          </button>
          <h1 className="text-xl font-bold">Leave a Review</h1>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Restaurant Info */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-4">
            {order?.restaurantImage ? (
              <img 
                src={order.restaurantImage} 
                alt={restaurantName}
                className="size-16 rounded-xl object-cover"
              />
            ) : (
              <div className="size-16 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white font-bold text-2xl">
                {restaurantName.charAt(0).toUpperCase()}
              </div>
            )}
            <div className="flex-1">
              <h2 className="font-bold text-lg">{restaurantName}</h2>
              <p className="text-sm text-gray-600">How was your order?</p>
            </div>
          </div>
        </div>

        {/* Rating Selection */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-lg mb-4 text-center">Rate your experience</h3>
          <div className="flex items-center justify-center gap-3 mb-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
                className="transition-transform hover:scale-110"
              >
                <Star
                  className={`size-12 ${
                    star <= (hoveredRating || rating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  } transition-colors`}
                />
              </button>
            ))}
          </div>
          <p className="text-center text-sm text-gray-600">
            {rating === 0 && 'Tap a star to rate'}
            {rating === 1 && 'Poor'}
            {rating === 2 && 'Fair'}
            {rating === 3 && 'Good'}
            {rating === 4 && 'Very Good'}
            {rating === 5 && 'Excellent!'}
          </p>
        </div>

        {/* Order Items */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="font-bold mb-3">Your Order</h3>
          <div className="space-y-2">
            {orderItems.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <div className="size-2 rounded-full bg-orange-500" />
                <span className="text-sm text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Written Review */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="font-bold mb-3">Write a Review (Optional)</h3>
          <textarea
            placeholder="Share details of your experience (e.g., food quality, delivery speed, packaging)"
            className="w-full p-4 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
            rows={5}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            maxLength={500}
          />
          <div className="flex items-center justify-between mt-2">
            <p className="text-xs text-gray-500">
              {comment.length}/500 characters
            </p>
          </div>
        </div>

        {/* Quick Tags */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="font-bold mb-3">Quick Tags</h3>
          <div className="flex flex-wrap gap-2">
            {[
              '🍕 Great Food',
              '⚡ Fast Delivery',
              '📦 Good Packaging',
              '💰 Good Value',
              '🌟 Fresh Ingredients',
              '🔥 Hot Food',
              '👍 As Expected',
              '😊 Friendly Driver'
            ].map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  const tagText = tag.split(' ').slice(1).join(' ');
                  if (!comment.includes(tagText)) {
                    setComment(prev => prev ? `${prev}. ${tagText}` : tagText);
                  }
                }}
                className="px-3 py-2 bg-gray-100 hover:bg-orange-50 text-sm rounded-full transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Submit Button - Fixed at bottom */}
      <div className="fixed bottom-20 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 px-4 py-4">
        <button
          onClick={handleSubmit}
          disabled={!isValid}
          className={`w-full py-4 rounded-full font-bold text-lg transition-all ${
            isValid
              ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white hover:from-orange-600 hover:to-red-700 shadow-lg'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          Submit Review
        </button>
      </div>
    </div>
  );
}