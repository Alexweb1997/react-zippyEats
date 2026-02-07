import { ShoppingCart, Minus, Plus, Trash2 } from 'lucide-react';

interface CartItem {
  id: number;
  name: string;
  price: string;
  quantity: number;
  description?: string;
  image?: string;
}

interface CartScreenProps {
  onAddItems: () => void;
  cartItems: CartItem[];
  updateCartItemQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  onCheckout: () => void;
}

export default function CartScreen({ onAddItems, cartItems, updateCartItemQuantity, clearCart, onCheckout }: CartScreenProps) {
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = parseFloat(item.price.replace(' €', '').replace(',', '.'));
      return total + (price * item.quantity);
    }, 0).toFixed(2);
  };

  return (
    <div className="flex-1 overflow-y-auto pb-20 bg-white">
      {/* Header */}
      <div className="px-4 py-4 border-b border-gray-200">
        <h1 className="text-xl font-bold text-center">Your cart</h1>
      </div>

      {cartItems.length === 0 ? (
        /* Empty Cart State */
        <div className="flex flex-col items-center justify-center px-4 py-16 min-h-[60vh]">
          <div className="size-32 rounded-full bg-orange-50 flex items-center justify-center mb-6">
            <ShoppingCart className="size-16 text-orange-300" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
          <p className="text-gray-600 text-center mb-8 px-8">
            Looks like you haven't added anything to your cart yet
          </p>
          <button
            onClick={onAddItems}
            className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-full font-medium hover:from-orange-600 hover:to-red-700 transition-colors shadow-lg"
          >
            Browse Restaurants
          </button>
        </div>
      ) : (
        /* Cart Items */
        <div className="flex flex-col h-full">
          <div className="flex-1 overflow-y-auto px-4 py-6">
            {/* Cart Items List */}
            <div className="space-y-4 mb-6">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-white border border-gray-200 rounded-xl p-4">
                  <div className="flex items-start gap-4">
                    {/* Item Image */}
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="size-16 rounded-full object-cover flex-shrink-0"
                      />
                    )}
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="font-bold text-lg flex-1">{item.name}</h3>
                        <button
                          onClick={() => updateCartItemQuantity(item.id.toString(), 0)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="size-5" />
                        </button>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-green-600">{item.price}</span>
                        
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => updateCartItemQuantity(item.id.toString(), item.quantity - 1)}
                            className="size-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200"
                          >
                            <Minus className="size-4" />
                          </button>
                          <span className="font-bold text-lg min-w-[20px] text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateCartItemQuantity(item.id.toString(), item.quantity + 1)}
                            className="size-8 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800"
                          >
                            <Plus className="size-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cart Summary - Fixed at Bottom */}
          <div className="border-t border-gray-200 bg-white px-4 py-4">
            <div className="flex items-center justify-between mb-4">
              <span className="text-lg font-bold">Total</span>
              <span className="text-2xl font-bold">{calculateTotal()} €</span>
            </div>
            <button
              onClick={onCheckout}
              className="w-full bg-black text-white py-4 rounded-full font-bold text-lg hover:bg-gray-800 transition-colors"
            >
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}