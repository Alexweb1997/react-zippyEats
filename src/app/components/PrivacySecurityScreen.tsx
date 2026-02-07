import { ArrowLeft, Shield, Lock, Eye, EyeOff, Trash2, Download, AlertCircle } from 'lucide-react';
import { useState } from 'react';

interface PrivacySecurityScreenProps {
  onBack: () => void;
}

export default function PrivacySecurityScreen({ onBack }: PrivacySecurityScreenProps) {
  const [settings, setSettings] = useState({
    twoFactorAuth: false,
    biometricLogin: true,
    savePaymentInfo: true,
    shareActivityData: false,
    marketingEmails: true,
    locationTracking: true,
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
        <h1 className="text-xl font-bold flex-1">Privacy & Security</h1>
      </div>

      <div className="px-6 py-6">
        {/* Security Settings */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="size-5 text-orange-600" />
            <h2 className="text-lg font-bold">Security</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3">
              <div className="flex-1">
                <h3 className="font-semibold">Two-Factor Authentication</h3>
                <p className="text-sm text-gray-600">Add an extra layer of security</p>
              </div>
              <ToggleSwitch
                enabled={settings.twoFactorAuth}
                onToggle={() => toggleSetting('twoFactorAuth')}
              />
            </div>

            <div className="flex items-center justify-between py-3">
              <div className="flex-1">
                <h3 className="font-semibold">Biometric Login</h3>
                <p className="text-sm text-gray-600">Use fingerprint or Face ID</p>
              </div>
              <ToggleSwitch
                enabled={settings.biometricLogin}
                onToggle={() => toggleSetting('biometricLogin')}
              />
            </div>

            <div className="flex items-center justify-between py-3">
              <div className="flex-1">
                <h3 className="font-semibold">Save Payment Information</h3>
                <p className="text-sm text-gray-600">Securely store cards for faster checkout</p>
              </div>
              <ToggleSwitch
                enabled={settings.savePaymentInfo}
                onToggle={() => toggleSetting('savePaymentInfo')}
              />
            </div>
          </div>
        </div>

        <div className="h-px bg-gray-200 mb-8"></div>

        {/* Privacy Settings */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Lock className="size-5 text-orange-600" />
            <h2 className="text-lg font-bold">Privacy</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3">
              <div className="flex-1">
                <h3 className="font-semibold">Share Activity Data</h3>
                <p className="text-sm text-gray-600">Help improve our service</p>
              </div>
              <ToggleSwitch
                enabled={settings.shareActivityData}
                onToggle={() => toggleSetting('shareActivityData')}
              />
            </div>

            <div className="flex items-center justify-between py-3">
              <div className="flex-1">
                <h3 className="font-semibold">Marketing Emails</h3>
                <p className="text-sm text-gray-600">Receive promotional offers</p>
              </div>
              <ToggleSwitch
                enabled={settings.marketingEmails}
                onToggle={() => toggleSetting('marketingEmails')}
              />
            </div>

            <div className="flex items-center justify-between py-3">
              <div className="flex-1">
                <h3 className="font-semibold">Location Tracking</h3>
                <p className="text-sm text-gray-600">For delivery and nearby restaurants</p>
              </div>
              <ToggleSwitch
                enabled={settings.locationTracking}
                onToggle={() => toggleSetting('locationTracking')}
              />
            </div>
          </div>
        </div>

        <div className="h-px bg-gray-200 mb-8"></div>

        {/* Password Management */}
        <div className="mb-8">
          <h2 className="text-lg font-bold mb-4">Password & Account</h2>
          <div className="space-y-3">
            <button className="w-full flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl hover:border-orange-300 transition-colors">
              <Lock className="size-5 text-gray-600" />
              <div className="flex-1 text-left">
                <div className="font-semibold">Change Password</div>
                <div className="text-sm text-gray-600">Last changed 3 months ago</div>
              </div>
            </button>

            <button className="w-full flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl hover:border-orange-300 transition-colors">
              <Eye className="size-5 text-gray-600" />
              <div className="flex-1 text-left">
                <div className="font-semibold">Active Sessions</div>
                <div className="text-sm text-gray-600">Manage logged-in devices</div>
              </div>
            </button>
          </div>
        </div>

        <div className="h-px bg-gray-200 mb-8"></div>

        {/* Data Management */}
        <div className="mb-8">
          <h2 className="text-lg font-bold mb-4">Data Management</h2>
          <div className="space-y-3">
            <button className="w-full flex items-center gap-4 p-4 border-2 border-blue-200 bg-blue-50 rounded-xl hover:border-blue-300 transition-colors">
              <Download className="size-5 text-blue-600" />
              <div className="flex-1 text-left">
                <div className="font-semibold text-blue-900">Download My Data</div>
                <div className="text-sm text-blue-700">Get a copy of your information</div>
              </div>
            </button>

            <button className="w-full flex items-center gap-4 p-4 border-2 border-red-200 bg-red-50 rounded-xl hover:border-red-300 transition-colors">
              <Trash2 className="size-5 text-red-600" />
              <div className="flex-1 text-left">
                <div className="font-semibold text-red-900">Delete Account</div>
                <div className="text-sm text-red-700">Permanently remove your account</div>
              </div>
            </button>
          </div>
        </div>

        {/* Security Info */}
        <div className="p-4 bg-green-50 border border-green-200 rounded-xl">
          <div className="flex items-start gap-2 mb-2">
            <AlertCircle className="size-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-green-900 mb-1">Your data is safe</h4>
              <p className="text-sm text-green-800">
                We use industry-standard encryption to protect your personal information and payment details.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
