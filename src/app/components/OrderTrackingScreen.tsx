import { ArrowLeft, MapPin, Phone, MessageCircle, CheckCircle2, Clock, Package, Bike } from 'lucide-react';
import { useState, useEffect } from 'react';

interface OrderTrackingScreenProps {
  onBack: () => void;
  order: any;
}

export default function OrderTrackingScreen({ onBack, order }: OrderTrackingScreenProps) {
  const [currentStatus, setCurrentStatus] = useState(order.status);
  const [estimatedTime, setEstimatedTime] = useState('25-35 min');

  // Simulate real-time order tracking
  useEffect(() => {
    const statusSequence = ['Preparing', 'Ready for Pickup', 'On the way', 'Delivered'];
    const currentIndex = statusSequence.indexOf(currentStatus);
    
    if (currentIndex < statusSequence.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStatus(statusSequence[currentIndex + 1]);
        if (statusSequence[currentIndex + 1] === 'Ready for Pickup') {
          setEstimatedTime('15-20 min');
        } else if (statusSequence[currentIndex + 1] === 'On the way') {
          setEstimatedTime('10-15 min');
        } else if (statusSequence[currentIndex + 1] === 'Delivered') {
          setEstimatedTime('Arrived');
        }
      }, 15000); // Change status every 15 seconds for demo
      return () => clearTimeout(timer);
    }
  }, [currentStatus]);

  const trackingSteps = [
    {
      id: 'placed',
      label: 'Order Placed',
      icon: CheckCircle2,
      description: 'Your order has been confirmed',
      time: order.date,
      completed: true,
    },
    {
      id: 'preparing',
      label: 'Preparing',
      icon: Package,
      description: 'Restaurant is preparing your food',
      time: '',
      completed: currentStatus !== 'Preparing',
      active: currentStatus === 'Preparing',
    },
    {
      id: 'ready',
      label: 'Ready for Pickup',
      icon: Clock,
      description: 'Your order is ready',
      time: '',
      completed: ['On the way', 'Delivered'].includes(currentStatus),
      active: currentStatus === 'Ready for Pickup',
    },
    {
      id: 'on_the_way',
      label: 'On the way',
      icon: Bike,
      description: 'Driver is delivering your order',
      time: '',
      completed: currentStatus === 'Delivered',
      active: currentStatus === 'On the way',
    },
    {
      id: 'delivered',
      label: 'Delivered',
      icon: CheckCircle2,
      description: 'Enjoy your meal!',
      time: '',
      completed: currentStatus === 'Delivered',
      active: false,
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto pb-20">
      {/* Header */}
      <div className="px-4 py-4 bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="size-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200">
            <ArrowLeft className="size-5" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-bold">Track Order</h1>
            <p className="text-sm text-gray-600">Order #{order.orderNumber}</p>
          </div>
        </div>
      </div>

      {/* Estimated Time Card */}
      <div className="px-4 py-6">
        <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm opacity-90">Estimated Delivery</p>
            {currentStatus !== 'Delivered' && (
              <div className="size-3 rounded-full bg-white animate-pulse" />
            )}
          </div>
          <h2 className="text-3xl font-bold mb-2">{estimatedTime}</h2>
          <p className="text-sm opacity-90">{order.restaurantName}</p>
        </div>
      </div>

      {/* Live Map Placeholder */}
      <div className="px-4 pb-6">
        <div className="bg-gray-200 rounded-2xl h-48 flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-green-100 opacity-50" />
          <MapPin className="size-12 text-orange-500 relative z-10" />
          <p className="absolute bottom-4 left-4 right-4 text-center text-sm text-gray-600">
            Live tracking map would appear here
          </p>
        </div>
      </div>

      {/* Order Status Timeline */}
      <div className="px-4 pb-6">
        <h3 className="text-lg font-bold mb-4">Order Status</h3>
        <div className="space-y-4">
          {trackingSteps.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === trackingSteps.length - 1;
            
            return (
              <div key={step.id} className="relative">
                <div className="flex gap-4">
                  {/* Icon Circle */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`size-12 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                        step.completed
                          ? 'bg-green-500 text-white'
                          : step.active
                          ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white animate-pulse'
                          : 'bg-gray-200 text-gray-400'
                      }`}
                    >
                      <Icon className="size-6" />
                    </div>
                    {!isLast && (
                      <div
                        className={`w-0.5 h-16 mt-2 ${
                          step.completed ? 'bg-green-500' : 'bg-gray-200'
                        }`}
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-8">
                    <h4 className={`font-bold mb-1 ${step.active ? 'text-orange-600' : ''}`}>
                      {step.label}
                    </h4>
                    <p className="text-sm text-gray-600 mb-1">{step.description}</p>
                    {step.time && (
                      <p className="text-xs text-gray-500">{step.time}</p>
                    )}
                    {step.active && (
                      <div className="mt-2 flex items-center gap-2 text-sm text-orange-600 font-medium">
                        <div className="size-2 rounded-full bg-orange-500 animate-pulse" />
                        In Progress
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Delivery Address */}
      <div className="px-4 pb-6">
        <h3 className="text-lg font-bold mb-3">Delivery Address</h3>
        <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-start gap-3">
          <div className="size-10 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
            <MapPin className="size-5 text-gray-600" />
          </div>
          <div className="flex-1">
            <p className="font-medium mb-1">Home</p>
            <p className="text-sm text-gray-600">{order.deliveryAddress}</p>
          </div>
        </div>
      </div>

      {/* Driver Contact (only show when on the way) */}
      {currentStatus === 'On the way' && (
        <div className="px-4 pb-6">
          <h3 className="text-lg font-bold mb-3">Driver Details</h3>
          <div className="bg-white border border-gray-200 rounded-2xl p-4">
            <div className="flex items-center gap-4 mb-4">
              <div className="size-12 rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white font-bold text-lg">
                JD
              </div>
              <div className="flex-1">
                <p className="font-bold">John Driver</p>
                <p className="text-sm text-gray-600">⭐ 4.9 (230 deliveries)</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 bg-gradient-to-r from-orange-500 to-red-600 text-white py-3 rounded-full font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                <Phone className="size-4" />
                Call
              </button>
              <button className="flex-1 bg-gray-100 text-gray-800 py-3 rounded-full font-medium flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors">
                <MessageCircle className="size-4" />
                Message
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Order Items */}
      <div className="px-4 pb-6">
        <h3 className="text-lg font-bold mb-3">Order Items</h3>
        <div className="bg-white border border-gray-200 rounded-2xl p-4 space-y-3">
          {order.items.map((item: any, index: number) => (
            <div key={index} className="flex items-center gap-3">
              <div className="size-12 bg-gray-100 rounded-lg flex items-center justify-center font-bold text-gray-600">
                {item.quantity}x
              </div>
              <div className="flex-1">
                <p className="font-medium">{item.name}</p>
              </div>
              <p className="font-bold">{item.price}</p>
            </div>
          ))}
          <div className="border-t border-gray-200 pt-3 mt-3 flex items-center justify-between">
            <p className="font-bold">Total</p>
            <p className="font-bold text-lg">{order.total.toFixed(2)} €</p>
          </div>
        </div>
      </div>

      {/* Help Button */}
      <div className="px-4 pb-6">
        <button className="w-full bg-white border-2 border-gray-300 text-gray-800 py-4 rounded-full font-bold hover:bg-gray-50 transition-colors">
          Need Help?
        </button>
      </div>
    </div>
  );
}
