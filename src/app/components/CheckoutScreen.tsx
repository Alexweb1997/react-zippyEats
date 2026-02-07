import { ArrowLeft, MapPin, CreditCard, CheckCircle } from 'lucide-react';
import { useState } from 'react';

interface CartItem {
  id: number;
  name: string;
  price: string;
  quantity: number;
  image?: string;
}

interface CheckoutScreenProps {
  onBack: () => void;
  cartItems: CartItem[];
  onPlaceOrder: (deliveryAddress: string, specialInstructions?: string, contactFree?: boolean) => void;
  onProceedToPayment: () => void;
}

export default function CheckoutScreen({ onBack, cartItems, onPlaceOrder, onProceedToPayment }: CheckoutScreenProps) {
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [contactFree, setContactFree] = useState(false);
  
  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => {
      const price = parseFloat(item.price.replace(' €', '').replace(',', '.'));
      return total + (price * item.quantity);
    }, 0);
  };

  const subtotal = calculateSubtotal();
  const deliveryFee = 3.50;
  const total = subtotal + deliveryFee;

  return (
    <div className="flex-1 overflow-y-auto pb-20 bg-gray-50">
      {/* Header */}
      <div className="px-4 py-4 bg-white border-b border-gray-200">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="size-10 rounded-full bg-gray-100 flex items-center justify-center">
            <ArrowLeft className="size-5" />
          </button>
          <h1 className="text-xl font-bold">Checkout</h1>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Delivery Address */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="size-10 bg-gray-100 rounded-full flex items-center justify-center">
              <MapPin className="size-5 text-gray-600" />
            </div>
            <h2 className="font-bold text-lg">Delivery Address</h2>
          </div>
          <div className="ml-13 space-y-1">
            <p className="font-medium">Home</p>
            <p className="text-sm text-gray-600">123 Main Street, Apt 4B</p>
            <p className="text-sm text-gray-600">New York, NY 10001</p>
            <button className="text-sm text-blue-600 font-medium mt-2">Change address</button>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="size-10 bg-gray-100 rounded-full flex items-center justify-center">
              <CreditCard className="size-5 text-gray-600" />
            </div>
            <h2 className="font-bold text-lg">Payment Method</h2>
          </div>
          <div className="ml-13 space-y-3">
            <div className="flex items-center gap-3">
              <div className="size-12 bg-gray-100 rounded-lg flex items-center justify-center">
                <CreditCard className="size-6" />
              </div>
              <div className="flex-1">
                <p className="font-medium">Credit Card</p>
                <p className="text-sm text-gray-600">•••• •••• •••• 4242</p>
              </div>
              <CheckCircle className="size-5 text-green-600" />
            </div>
            <button className="text-sm text-blue-600 font-medium">Add new card</button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h2 className="font-bold text-lg mb-4">Order Summary</h2>
          <div className="space-y-3">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center gap-3">
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="size-12 rounded-full object-cover"
                  />
                )}
                <div className="flex-1">
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                </div>
                <p className="font-bold text-gray-900">{item.price}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 mt-4 pt-4 space-y-2">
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
              <span>{total.toFixed(2)} €</span>
            </div>
          </div>
        </div>

        {/* Special Instructions */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h2 className="font-bold text-lg mb-3">Delivery Preferences</h2>
          <textarea
            placeholder="Add special instructions (e.g., ring doorbell, leave at door, gate code)"
            className="w-full p-3 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
            rows={3}
            value={specialInstructions}
            onChange={(e) => setSpecialInstructions(e.target.value)}
          />
          
          {/* Contact-Free Delivery Toggle */}
          <div className="mt-4 p-3 bg-gray-50 rounded-lg">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                className="size-5 rounded accent-orange-500 cursor-pointer"
                checked={contactFree}
                onChange={(e) => setContactFree(e.target.checked)}
              />
              <div className="flex-1">
                <p className="font-medium">Contact-Free Delivery</p>
                <p className="text-xs text-gray-600 mt-0.5">Driver will leave order at your door</p>
              </div>
            </label>
          </div>
        </div>
      </div>

      {/* Place Order Button - Fixed at bottom */}
      <div className="fixed bottom-20 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 px-4 py-4">
        <button
          onClick={onProceedToPayment}
          className="w-full bg-black text-white py-4 rounded-full font-bold text-lg hover:bg-gray-800 transition-colors"
        >
          Proceed to Payment • {total.toFixed(2)} €
        </button>
      </div>
    </div>
  );
}