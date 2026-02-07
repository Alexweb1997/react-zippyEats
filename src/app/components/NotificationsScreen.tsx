import { ArrowLeft, Package, CheckCircle, Clock, AlertCircle } from 'lucide-react';

interface Notification {
  id: string;
  type: 'order_placed' | 'order_delivered' | 'order_preparing' | 'promotion';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

interface NotificationsScreenProps {
  onBack: () => void;
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
}

export default function NotificationsScreen({ onBack, notifications, onMarkAsRead }: NotificationsScreenProps) {
  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'order_placed':
        return <Package className="size-6 text-blue-600" />;
      case 'order_delivered':
        return <CheckCircle className="size-6 text-green-600" />;
      case 'order_preparing':
        return <Clock className="size-6 text-orange-600" />;
      case 'promotion':
        return <AlertCircle className="size-6 text-purple-600" />;
      default:
        return <Package className="size-6 text-gray-600" />;
    }
  };

  const getBackgroundColor = (type: Notification['type']) => {
    switch (type) {
      case 'order_placed':
        return 'bg-blue-50';
      case 'order_delivered':
        return 'bg-green-50';
      case 'order_preparing':
        return 'bg-orange-50';
      case 'promotion':
        return 'bg-purple-50';
      default:
        return 'bg-gray-50';
    }
  };

  return (
    <div className="flex-1 overflow-y-auto pb-20 bg-gray-50">
      {/* Header */}
      <div className="px-4 py-4 bg-white border-b border-gray-200">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="size-10 rounded-full bg-gray-100 flex items-center justify-center">
            <ArrowLeft className="size-5" />
          </button>
          <h1 className="text-xl font-bold">Notifications</h1>
        </div>
      </div>

      {notifications.length === 0 ? (
        /* Empty State */
        <div className="flex flex-col items-center justify-center px-4 py-16 min-h-[60vh]">
          <div className="size-32 rounded-full bg-gray-100 flex items-center justify-center mb-6">
            <Package className="size-16 text-gray-400" />
          </div>
          <h2 className="text-xl font-bold mb-2">No notifications yet</h2>
          <p className="text-gray-600 text-center">
            You'll see updates about your orders here
          </p>
        </div>
      ) : (
        /* Notifications List */
        <div className="px-4 py-6 space-y-3">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              onClick={() => onMarkAsRead(notification.id)}
              className={`${getBackgroundColor(notification.type)} rounded-2xl p-4 cursor-pointer hover:shadow-md transition-shadow ${
                !notification.read ? 'border-2 border-blue-500' : 'border border-gray-200'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="size-12 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                  {getIcon(notification.type)}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-1">{notification.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">{notification.message}</p>
                  <p className="text-xs text-gray-500">{notification.time}</p>
                </div>
                {!notification.read && (
                  <div className="size-3 rounded-full bg-blue-600 flex-shrink-0 mt-2" />
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
