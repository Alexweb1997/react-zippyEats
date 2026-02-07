import { ArrowLeft, MapPin, CreditCard, Plus } from 'lucide-react';
import { useState } from 'react';

interface PaymentScreenProps {
  onBack: () => void;
  orderTotal: number;
  deliveryFee: number;
  serviceFee: number;
  onMakePayment: () => void;
}

export default function PaymentScreen({ onBack, orderTotal, deliveryFee, serviceFee, onMakePayment }: PaymentScreenProps) {
  const [selectedCard, setSelectedCard] = useState(1);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'card' | 'applepay'>('card');
  const [cards] = useState([
    { id: 1, number: '•••• •••• •••• 4242', type: 'Debit', expiry: '12/25' },
    { id: 2, number: '•••• •••• •••• 8899', type: 'Credit', expiry: '08/26' },
  ]);

  const subtotal = orderTotal;
  const total = subtotal + deliveryFee + serviceFee;

  const handlePayment = () => {
    // Handle payment logic
    alert('Payment processed successfully!');
    onMakePayment();
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 flex items-center gap-4">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="size-6" />
        </button>
        <h1 className="text-2xl font-bold">Payment</h1>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto pb-32">
        {/* Delivery Address */}
        <div className="px-6 py-6 border-b border-gray-200">
          <div className="flex items-center gap-3 mb-3">
            <MapPin className="size-5 text-gray-600" />
            <h2 className="font-bold text-lg">Delivery Address</h2>
          </div>
          <div className="ml-8">
            <p className="font-medium">Home</p>
            <p className="text-sm text-gray-600">123 Main Street, Apt 4B</p>
            <p className="text-sm text-gray-600">New York, NY 10001</p>
            <button className="text-blue-600 text-sm font-medium mt-2 hover:text-blue-700">
              Change Address
            </button>
          </div>
        </div>

        {/* Payment Method */}
        <div className="px-6 py-6 border-b border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <CreditCard className="size-5 text-gray-600" />
            <h2 className="font-bold text-lg">Payment Method</h2>
          </div>
          
          <div className="space-y-3 ml-8">
            {/* Apple Pay */}
            <button
              onClick={() => {
                setSelectedPaymentMethod('applepay');
              }}
              className={`w-full p-4 rounded-xl border-2 transition-all ${
                selectedPaymentMethod === 'applepay'
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`size-5 rounded-full border-2 flex items-center justify-center ${
                    selectedPaymentMethod === 'applepay' ? 'border-blue-600' : 'border-gray-300'
                  }`}>
                    {selectedPaymentMethod === 'applepay' && (
                      <div className="size-3 rounded-full bg-blue-600"></div>
                    )}
                  </div>
                  <div className="text-left flex items-center gap-2">
                    <svg className="size-8" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M24.769 16.515c-.015-3.306 2.699-4.9 2.82-4.973-1.536-2.247-3.928-2.556-4.779-2.588-2.036-.206-3.975 1.199-5.007 1.199-1.032 0-2.628-1.17-4.32-1.139-2.223.031-4.27 1.292-5.415 3.282-2.309 4.003-.591 9.935 1.658 13.183 1.1 1.592 2.412 3.381 4.134 3.319 1.691-.067 2.33-1.094 4.375-1.094 2.044 0 2.651 1.094 4.319 1.06 1.784-.031 2.938-1.608 4.037-3.208 1.271-1.852 1.795-3.644 1.826-3.738-.039-.018-3.503-1.344-3.538-5.303zm-3.273-9.668c.914-1.107 1.531-2.645 1.363-4.177-1.318.053-2.914.878-3.857 1.984-.847.98-1.588 2.545-1.39 4.048 1.47.114 2.97-.748 3.884-1.855z" fill="currentColor"/>
                    </svg>
                    <span className="font-medium">Apple Pay</span>
                  </div>
                </div>
              </div>
            </button>

            {/* Credit/Debit Cards */}
            {cards.map((card) => (
              <button
                key={card.id}
                onClick={() => {
                  setSelectedPaymentMethod('card');
                  setSelectedCard(card.id);
                }}
                className={`w-full p-4 rounded-xl border-2 transition-all ${
                  selectedPaymentMethod === 'card' && selectedCard === card.id
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`size-5 rounded-full border-2 flex items-center justify-center ${
                      selectedPaymentMethod === 'card' && selectedCard === card.id ? 'border-blue-600' : 'border-gray-300'
                    }`}>
                      {selectedPaymentMethod === 'card' && selectedCard === card.id && (
                        <div className="size-3 rounded-full bg-blue-600"></div>
                      )}
                    </div>
                    <div className="text-left">
                      <p className="font-medium">{card.type} Card</p>
                      <p className="text-sm text-gray-600">{card.number}</p>
                    </div>
                  </div>
                  <div className="text-sm text-gray-500">Expires {card.expiry}</div>
                </div>
              </button>
            ))}

            <button className="w-full p-4 rounded-xl border-2 border-dashed border-gray-300 hover:border-blue-600 hover:bg-blue-50 transition-all">
              <div className="flex items-center justify-center gap-2 text-blue-600">
                <Plus className="size-5" />
                <span className="font-medium">Add New Card</span>
              </div>
            </button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="px-6 py-6">
          <h2 className="font-bold text-lg mb-4">Order Summary</h2>
          
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium">€{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Delivery Fee</span>
              <span className="font-medium">€{deliveryFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Service Fee</span>
              <span className="font-medium">€{serviceFee.toFixed(2)}</span>
            </div>
            <div className="h-px bg-gray-200 my-3"></div>
            <div className="flex justify-between">
              <span className="font-bold text-lg">Total</span>
              <span className="font-bold text-lg">€{total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Payment Info */}
        <div className="px-6 pb-6">
          <div className="bg-blue-50 rounded-xl p-4 mb-6">
            <p className="text-sm text-gray-700">
              🔒 Your payment information is secure and encrypted. We never store your full card details.
            </p>
          </div>

          {/* Make Payment Button */}
          <button
            onClick={handlePayment}
            className="w-full bg-black text-white py-4 rounded-full font-bold text-lg hover:bg-gray-800 transition-colors"
          >
            Make Payment • €{total.toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  );
}