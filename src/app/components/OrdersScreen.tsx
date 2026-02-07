import { ArrowLeft, ChevronRight, Package } from 'lucide-react';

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
}

interface OrdersScreenProps {
  onBack: () => void;
  orders: Order[];
  onSelectOrder: (order: Order) => void;
  onOrderAgain?: (order: Order) => void;
}

export default function OrdersScreen({ onBack, orders, onSelectOrder, onOrderAgain }: OrdersScreenProps) {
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

  return (
    <div className="flex-1 overflow-y-auto pb-20 bg-gray-50">
      {/* Header */}
      <div className="px-4 py-4 bg-white border-b border-gray-200">
        <h1 className="text-xl font-bold text-center">My Orders</h1>
      </div>

      {orders.length === 0 ? (
        /* Empty State */
        <div className="flex flex-col items-center justify-center px-4 py-16 min-h-[60vh]">
          <div className="size-32 rounded-full bg-gray-100 flex items-center justify-center mb-6">
            <Package className="size-16 text-gray-400" />
          </div>
          <h2 className="text-xl font-bold mb-2">No orders yet</h2>
          <p className="text-gray-600 text-center mb-8">
            Your order history will appear here
          </p>
          <button
            onClick={onBack}
            className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-full font-medium hover:from-orange-600 hover:to-red-700 transition-colors"
          >
            Start ordering
          </button>
        </div>
      ) : (
        /* Orders List */
        <div className="px-4 py-6 space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              onClick={() => onSelectOrder(order)}
              className="bg-white rounded-2xl p-4 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
            >
              {/* Order Header */}
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-bold text-lg">Order #{order.orderNumber}</h3>
                  <p className="text-sm text-gray-600">{order.date}</p>
                </div>
                <ChevronRight className="size-5 text-gray-400" />
              </div>

              {/* Status Badge */}
              <div className="mb-3">
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                  {order.status}
                </span>
              </div>

              {/* Order Items Preview */}
              <div className="flex items-center gap-2 mb-3 overflow-x-auto pb-2">
                {order.items.slice(0, 3).map((item, idx) => (
                  <div key={idx} className="flex-shrink-0">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="size-12 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="size-12 rounded-lg bg-gray-100" />
                    )}
                  </div>
                ))}
                {order.items.length > 3 && (
                  <div className="size-12 rounded-lg bg-gray-100 flex items-center justify-center text-sm font-medium text-gray-600">
                    +{order.items.length - 3}
                  </div>
                )}
              </div>

              {/* Order Summary */}
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div>
                  <p className="text-sm text-gray-600">{order.items.length} item{order.items.length > 1 ? 's' : ''}</p>
                  {order.restaurantName && (
                    <p className="text-sm font-medium">{order.restaurantName}</p>
                  )}
                </div>
                <p className="text-lg font-bold">{order.total.toFixed(2)} €</p>
              </div>

              {/* Order Again Button */}
              {order.status === 'Delivered' && onOrderAgain && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onOrderAgain(order);
                  }}
                  className="w-full mt-3 bg-gradient-to-r from-orange-500 to-red-600 text-white py-3 rounded-full font-medium hover:opacity-90 transition-opacity"
                >
                  Order Again
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}