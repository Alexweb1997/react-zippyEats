import { ArrowLeft, X } from 'lucide-react';
import { useState } from 'react';

interface Card {
  id: number;
  number: string;
  type: string;
  expiry: string;
  isDefault: boolean;
  name: string;
}

interface PaymentMethodsScreenProps {
  onBack: () => void;
  cards: Card[];
  onAddCard: (card: Omit<Card, 'id' | 'isDefault'>) => void;
  onDeleteCard: (id: number) => void;
  onSetDefaultCard: (id: number) => void;
}

export default function PaymentMethodsScreen({ 
  onBack, 
  cards, 
  onAddCard, 
  onDeleteCard, 
  onSetDefaultCard 
}: PaymentMethodsScreenProps) {
  const [showAddCardForm, setShowAddCardForm] = useState(false);
  const [newCard, setNewCard] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: '',
    type: 'Debit'
  });

  const handleAddCard = () => {
    if (!newCard.number || !newCard.expiry || !newCard.name) {
      alert('Please fill in all required fields');
      return;
    }

    // Format card number for display (mask all but last 4 digits)
    const lastFour = newCard.number.slice(-4);
    const maskedNumber = `•••• •••• •••• ${lastFour}`;

    onAddCard({
      number: maskedNumber,
      type: newCard.type,
      expiry: newCard.expiry,
      name: newCard.name,
    });

    setShowAddCardForm(false);
    setNewCard({
      number: '',
      expiry: '',
      cvv: '',
      name: '',
      type: 'Debit'
    });
  };

  const handleCancelAddCard = () => {
    setShowAddCardForm(false);
    setNewCard({
      number: '',
      expiry: '',
      cvv: '',
      name: '',
      type: 'Debit'
    });
  };

  return (
    <div className="flex-1 overflow-y-auto pb-20 bg-white">
      {/* Header */}
      <div className="px-4 py-4 flex items-center gap-4 border-b border-gray-200 bg-white sticky top-0 z-10">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="size-6" />
        </button>
        <h1 className="text-xl font-bold flex-1">Payment Methods</h1>
      </div>

      <div className="px-6 py-6">
        {/* Add Card Button */}
        {!showAddCardForm && cards.length < 3 && (
          <button
            onClick={() => setShowAddCardForm(true)}
            className="w-full py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl font-semibold hover:from-orange-600 hover:to-red-700 transition-colors shadow-lg mb-6"
          >
            + Add New Card
          </button>
        )}

        {/* Add Card Form */}
        {showAddCardForm && (
          <div className="mb-6 p-6 bg-gray-50 rounded-2xl border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">Add New Card</h2>
              <button
                onClick={handleCancelAddCard}
                className="p-1 hover:bg-gray-200 rounded-full transition-colors"
              >
                <X className="size-5 text-gray-600" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Card Number
                </label>
                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  value={newCard.number}
                  onChange={(e) => setNewCard({ ...newCard, number: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
                  maxLength={16}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Expiry Date
                  </label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    value={newCard.expiry}
                    onChange={(e) => setNewCard({ ...newCard, expiry: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
                    maxLength={5}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    CVV
                  </label>
                  <input
                    type="text"
                    placeholder="123"
                    value={newCard.cvv}
                    onChange={(e) => setNewCard({ ...newCard, cvv: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
                    maxLength={3}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cardholder Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={newCard.name}
                  onChange={(e) => setNewCard({ ...newCard, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Card Type
                </label>
                <select
                  value={newCard.type}
                  onChange={(e) => setNewCard({ ...newCard, type: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
                >
                  <option value="Debit">Debit Card</option>
                  <option value="Credit">Credit Card</option>
                  <option value="Gold">Gold Card</option>
                </select>
              </div>
              <button
                onClick={handleAddCard}
                className="w-full py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl font-semibold hover:from-orange-600 hover:to-red-700 transition-colors shadow-lg"
              >
                Add Card
              </button>
            </div>
          </div>
        )}

        {/* Card Limit Message */}
        {cards.length >= 3 && (
          <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl">
            <p className="text-sm text-amber-800 text-center font-medium">
              Maximum of 3 cards reached
            </p>
          </div>
        )}

        {/* Cards List */}
        <div className="space-y-4">
          {cards.map((card) => (
            <div
              key={card.id}
              className="relative rounded-2xl p-6 text-white shadow-lg overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 50%, #3b82f6 100%)',
              }}
            >
              {/* Card Content */}
              <div className="relative z-10 h-full flex flex-col justify-between">
                {/* Card Type Logo and Cardholder Name */}
                <div className="flex items-center justify-between mb-10">
                  <div className="flex items-center gap-3">
                    <div className="text-base font-medium opacity-90">
                      {card.type}
                    </div>
                    <div className="text-sm opacity-90 uppercase tracking-wide">
                      {card.name}
                    </div>
                  </div>
                  {card.isDefault && (
                    <span className="text-xs bg-white bg-opacity-30 px-2 py-1 rounded-full">
                      Default
                    </span>
                  )}
                </div>

                {/* Card Number */}
                <div className="text-xl font-mono mb-6 tracking-wider">
                  {card.number}
                </div>

                {/* Card Footer */}
                <div className="flex items-center justify-between">
                  <div className="text-sm opacity-90">
                    Expires {card.expiry}
                  </div>
                  <div className="flex gap-2">
                    {!card.isDefault && (
                      <button
                        onClick={() => onSetDefaultCard(card.id)}
                        className="text-xs bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 px-3 py-1.5 rounded-full transition-colors font-medium"
                      >
                        Set Default
                      </button>
                    )}
                    <button
                      onClick={() => onDeleteCard(card.id)}
                      className="text-xs bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 px-3 py-1.5 rounded-full transition-colors font-medium"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}