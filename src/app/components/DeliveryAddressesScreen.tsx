import { ArrowLeft, MapPin, Plus, Trash2, Home, Briefcase, Star } from 'lucide-react';
import { useState } from 'react';

interface Address {
  id: number;
  label: string;
  type: 'home' | 'work' | 'other';
  street: string;
  city: string;
  isDefault: boolean;
}

interface DeliveryAddressesScreenProps {
  onBack: () => void;
}

export default function DeliveryAddressesScreen({ onBack }: DeliveryAddressesScreenProps) {
  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: 1,
      label: 'Home',
      type: 'home',
      street: '123 Main Street, Apt 4B',
      city: 'New York, NY 10001',
      isDefault: true,
    },
    {
      id: 2,
      label: 'Work',
      type: 'work',
      street: '456 Business Ave, Floor 12',
      city: 'New York, NY 10002',
      isDefault: false,
    },
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newAddress, setNewAddress] = useState({
    label: '',
    type: 'other' as 'home' | 'work' | 'other',
    street: '',
    city: '',
  });

  const handleAddAddress = () => {
    if (!newAddress.label || !newAddress.street || !newAddress.city) {
      alert('Please fill in all fields');
      return;
    }

    const address: Address = {
      id: addresses.length + 1,
      ...newAddress,
      isDefault: addresses.length === 0,
    };

    setAddresses([...addresses, address]);
    setShowAddForm(false);
    setNewAddress({ label: '', type: 'other', street: '', city: '' });
  };

  const handleDeleteAddress = (id: number) => {
    setAddresses(addresses.filter(addr => addr.id !== id));
  };

  const handleSetDefault = (id: number) => {
    setAddresses(addresses.map(addr => ({
      ...addr,
      isDefault: addr.id === id,
    })));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'home':
        return <Home className="size-5" />;
      case 'work':
        return <Briefcase className="size-5" />;
      default:
        return <MapPin className="size-5" />;
    }
  };

  return (
    <div className="flex-1 overflow-y-auto pb-20 bg-white">
      {/* Header */}
      <div className="px-4 py-4 flex items-center gap-4 border-b border-gray-200 bg-white sticky top-0 z-10">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="size-6" />
        </button>
        <h1 className="text-xl font-bold flex-1">Delivery Addresses</h1>
      </div>

      <div className="px-6 py-6">
        {/* Add Address Button */}
        {!showAddForm && (
          <button
            onClick={() => setShowAddForm(true)}
            className="w-full py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl font-semibold hover:from-orange-600 hover:to-red-700 transition-colors shadow-lg mb-6 flex items-center justify-center gap-2"
          >
            <Plus className="size-5" />
            Add New Address
          </button>
        )}

        {/* Add Address Form */}
        {showAddForm && (
          <div className="mb-6 p-6 bg-gray-50 rounded-2xl border border-gray-200">
            <h2 className="text-lg font-bold mb-4">New Address</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Address Label
                </label>
                <input
                  type="text"
                  placeholder="e.g., Home, Work, Mom's House"
                  value={newAddress.label}
                  onChange={(e) => setNewAddress({ ...newAddress, label: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Address Type
                </label>
                <select
                  value={newAddress.type}
                  onChange={(e) => setNewAddress({ ...newAddress, type: e.target.value as 'home' | 'work' | 'other' })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
                >
                  <option value="home">Home</option>
                  <option value="work">Work</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Street Address
                </label>
                <input
                  type="text"
                  placeholder="Street, Building, Apartment"
                  value={newAddress.street}
                  onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  City, State, ZIP
                </label>
                <input
                  type="text"
                  placeholder="City, State ZIP"
                  value={newAddress.city}
                  onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleAddAddress}
                  className="flex-1 py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl font-semibold hover:from-orange-600 hover:to-red-700 transition-colors"
                >
                  Save Address
                </button>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Addresses List */}
        <div className="space-y-4">
          {addresses.map((address) => (
            <div
              key={address.id}
              className="p-5 bg-white border-2 border-gray-200 rounded-2xl hover:border-orange-300 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
                    {getIcon(address.type)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-lg">{address.label}</h3>
                      {address.isDefault && (
                        <span className="px-2 py-0.5 bg-gradient-to-r from-orange-500 to-red-600 text-white text-xs font-medium rounded-full flex items-center gap-1">
                          <Star className="size-3 fill-white" />
                          Default
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500 capitalize">{address.type}</p>
                  </div>
                </div>
              </div>
              <div className="ml-11 mb-4">
                <p className="text-gray-700">{address.street}</p>
                <p className="text-gray-600">{address.city}</p>
              </div>
              <div className="ml-11 flex gap-2">
                {!address.isDefault && (
                  <button
                    onClick={() => handleSetDefault(address.id)}
                    className="px-4 py-2 text-sm bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg font-medium hover:from-orange-600 hover:to-red-700 transition-colors"
                  >
                    Set as Default
                  </button>
                )}
                <button
                  onClick={() => handleDeleteAddress(address.id)}
                  className="px-4 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-red-100 hover:text-red-600 transition-colors flex items-center gap-1"
                >
                  <Trash2 className="size-4" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {addresses.length === 0 && !showAddForm && (
          <div className="text-center py-12">
            <MapPin className="size-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">No addresses saved</h3>
            <p className="text-gray-500">Add your first delivery address</p>
          </div>
        )}
      </div>
    </div>
  );
}
