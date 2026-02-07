import { ArrowLeft, MapPin, Clock, Star } from 'lucide-react';

interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: 'Delivered' | 'On the way' | 'Preparing' | 'Cancelled';
  items: Array<{
    id: number;
    name: string;
    quantity: number;
    price: string;
    image?: string;
  }>;
  total: number;
  restaurantName?: string;
  deliveryAddress?: string;
  deliveryTime?: string;
  reviewed?: boolean;
}

interface OrderDetailScreenProps {
  onBack: () => void;
  order: Order;
  onTrackOrder?: () => void;
  onLeaveReview?: () => void;
}

export default function OrderDetailScreen({ onBack, order, onTrackOrder, onLeaveReview }: OrderDetailScreenProps) {
  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-700';
      case 'On the way':
        return 'bg-blue-100 text-blue-700';
      case 'Preparing':
        return 'bg-orange-100 text-orange-700';
      case 'Cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const calculateSubtotal = () => {
    return order.items.reduce((total, item) => {
      const price = parseFloat(item.price.replace(' €', '').replace(',', '.'));
      return total + (price * item.quantity);
    }, 0);
  };

  const subtotal = calculateSubtotal();
  const deliveryFee = 3.50;

  const canTrackOrder = order.status === 'Preparing' || order.status === 'On the way';

  return (
    <div className="flex-1 overflow-y-auto pb-20 bg-gray-50">
      {/* Header */}
      <div className="px-4 py-4 bg-white border-b border-gray-200">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="size-10 rounded-full bg-gray-100 flex items-center justify-center">
            <ArrowLeft className="size-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold">Order #{order.orderNumber}</h1>
            <p className="text-sm text-gray-600">{order.date}</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Status */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h2 className="font-bold text-lg mb-3">Order Status</h2>
          <span className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
            {order.status}
          </span>
        </div>

        {/* Track Order Button */}
        {canTrackOrder && onTrackOrder && (
          <button
            onClick={onTrackOrder}
            className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white py-4 rounded-full font-bold text-lg hover:from-orange-600 hover:to-red-700 transition-colors"
          >
            Track Order
          </button>
        )}

        {/* Restaurant Info */}
        {order.restaurantName && (
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <h2 className="font-bold text-lg mb-2">{order.restaurantName}</h2>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Clock className="size-4" />
              <span>{order.deliveryTime || '25-35 min'}</span>
            </div>
          </div>
        )}

        {/* Delivery Address */}
        {order.deliveryAddress && (
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <MapPin className="size-5 text-gray-600" />
              <h2 className="font-bold text-lg">Delivery Address</h2>
            </div>
            <p className="text-sm text-gray-600 ml-8">{order.deliveryAddress}</p>
          </div>
        )}

        {/* Order Items */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h2 className="font-bold text-lg mb-4">Order Items</h2>
          <div className="space-y-4">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex items-center gap-4">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="size-16 rounded-lg object-cover"
                  />
                ) : (
                  <div className="size-16 rounded-lg bg-gray-100" />
                )}
                <div className="flex-1">
                  <h3 className="font-bold">{item.name}</h3>
                  <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                </div>
                <p className="font-bold">{item.price}</p>
              </div>
            ))}
          </div>

          {/* Price Breakdown */}
          <div className="mt-4 pt-4 border-t border-gray-200 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium">{subtotal.toFixed(2)} €</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Delivery Fee</span>
              <span className="font-medium">{deliveryFee.toFixed(2)} €</span>
            </div>
            <div className="flex items-center justify-between text-lg font-bold pt-2 border-t border-gray-200">
              <span>Total</span>
              <span>{order.total.toFixed(2)} €</span>
            </div>
          </div>
        </div>

        {/* Reorder Button */}
        <button
          className="w-full bg-black text-white py-4 rounded-full font-bold text-lg hover:bg-gray-800 transition-colors"
        >
          Reorder
        </button>

        {/* Leave Review Button */}
        {order.status === 'Delivered' && !order.reviewed && onLeaveReview && (
          <button
            onClick={onLeaveReview}
            className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white py-4 rounded-full font-bold text-lg hover:from-orange-600 hover:to-red-700 transition-colors"
          >
            Leave Review
          </button>
        )}
      </div>
    </div>
  );
}