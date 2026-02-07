import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';

interface NotificationSettingsScreenProps {
  onBack: () => void;
}

export default function NotificationSettingsScreen({ onBack }: NotificationSettingsScreenProps) {
  const [settings, setSettings] = useState({
    orderUpdates: true,
    promotions: true,
    newRestaurants: false,
    deliveryStatus: true,
    paymentConfirmation: true,
    ratingReminders: true,
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    weeklyDigest: false,
  });

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings({ ...settings, [key]: !settings[key] });
  };

  const ToggleSwitch = ({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) => (
    <button
      onClick={onToggle}
      className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${
        enabled ? 'bg-gradient-to-r from-orange-500 to-red-600' : 'bg-gray-300'
      }`}
    >
      <span
        className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
          enabled ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );

  return (
    <div className="flex-1 overflow-y-auto pb-20 bg-white">
      {/* Header */}
      <div className="px-4 py-4 flex items-center gap-4 border-b border-gray-200 bg-white sticky top-0 z-10">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="size-6" />
        </button>
        <h1 className="text-xl font-bold flex-1">Notification Settings</h1>
      </div>

      <div className="px-6 py-6">
        {/* Order Notifications */}
        <div className="mb-8">
          <h2 className="text-lg font-bold mb-4">Order Notifications</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3">
              <div>
                <h3 className="font-semibold">Order Updates</h3>
                <p className="text-sm text-gray-600">Get notified about your order status</p>
              </div>
              <ToggleSwitch 
                enabled={settings.orderUpdates} 
                onToggle={() => toggleSetting('orderUpdates')} 
              />
            </div>

            <div className="flex items-center justify-between py-3">
              <div>
                <h3 className="font-semibold">Delivery Status</h3>
                <p className="text-sm text-gray-600">Live updates on your delivery</p>
              </div>
              <ToggleSwitch 
                enabled={settings.deliveryStatus} 
                onToggle={() => toggleSetting('deliveryStatus')} 
              />
            </div>

            <div className="flex items-center justify-between py-3">
              <div>
                <h3 className="font-semibold">Payment Confirmation</h3>
                <p className="text-sm text-gray-600">Receipts and payment updates</p>
              </div>
              <ToggleSwitch 
                enabled={settings.paymentConfirmation} 
                onToggle={() => toggleSetting('paymentConfirmation')} 
              />
            </div>
          </div>
        </div>

        <div className="h-px bg-gray-200 mb-8"></div>

        {/* Marketing Notifications */}
        <div className="mb-8">
          <h2 className="text-lg font-bold mb-4">Marketing & Promotions</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3">
              <div>
                <h3 className="font-semibold">Promotions & Offers</h3>
                <p className="text-sm text-gray-600">Special deals and discounts</p>
              </div>
              <ToggleSwitch 
                enabled={settings.promotions} 
                onToggle={() => toggleSetting('promotions')} 
              />
            </div>

            <div className="flex items-center justify-between py-3">
              <div>
                <h3 className="font-semibold">New Restaurants</h3>
                <p className="text-sm text-gray-600">Discover new places near you</p>
              </div>
              <ToggleSwitch 
                enabled={settings.newRestaurants} 
                onToggle={() => toggleSetting('newRestaurants')} 
              />
            </div>

            <div className="flex items-center justify-between py-3">
              <div>
                <h3 className="font-semibold">Weekly Digest</h3>
                <p className="text-sm text-gray-600">Weekly summary of offers</p>
              </div>
              <ToggleSwitch 
                enabled={settings.weeklyDigest} 
                onToggle={() => toggleSetting('weeklyDigest')} 
              />
            </div>
          </div>
        </div>

        <div className="h-px bg-gray-200 mb-8"></div>

        {/* App Notifications */}
        <div className="mb-8">
          <h2 className="text-lg font-bold mb-4">App Notifications</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3">
              <div>
                <h3 className="font-semibold">Rating Reminders</h3>
                <p className="text-sm text-gray-600">Rate your orders and restaurants</p>
              </div>
              <ToggleSwitch 
                enabled={settings.ratingReminders} 
                onToggle={() => toggleSetting('ratingReminders')} 
              />
            </div>
          </div>
        </div>

        <div className="h-px bg-gray-200 mb-8"></div>

        {/* Communication Channels */}
        <div className="mb-8">
          <h2 className="text-lg font-bold mb-4">Communication Channels</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3">
              <div>
                <h3 className="font-semibold">Push Notifications</h3>
                <p className="text-sm text-gray-600">Instant alerts on your device</p>
              </div>
              <ToggleSwitch 
                enabled={settings.pushNotifications} 
                onToggle={() => toggleSetting('pushNotifications')} 
              />
            </div>

            <div className="flex items-center justify-between py-3">
              <div>
                <h3 className="font-semibold">Email Notifications</h3>
                <p className="text-sm text-gray-600">Updates sent to your email</p>
              </div>
              <ToggleSwitch 
                enabled={settings.emailNotifications} 
                onToggle={() => toggleSetting('emailNotifications')} 
              />
            </div>

            <div className="flex items-center justify-between py-3">
              <div>
                <h3 className="font-semibold">SMS Notifications</h3>
                <p className="text-sm text-gray-600">Text message updates</p>
              </div>
              <ToggleSwitch 
                enabled={settings.smsNotifications} 
                onToggle={() => toggleSetting('smsNotifications')} 
              />
            </div>
          </div>
        </div>

        {/* Info Card */}
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
          <p className="text-sm text-blue-900">
            <strong>💡 Tip:</strong> Keep order updates and delivery status enabled to stay informed about your orders.
          </p>
        </div>
      </div>
    </div>
  );
}
