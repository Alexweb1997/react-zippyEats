import { ArrowLeft, Check, Globe } from 'lucide-react';
import { useState } from 'react';

interface LanguageRegionScreenProps {
  onBack: () => void;
}

export default function LanguageRegionScreen({ onBack }: LanguageRegionScreenProps) {
  const [selectedLanguage, setSelectedLanguage] = useState('en-US');
  const [selectedCurrency, setSelectedCurrency] = useState('USD');

  const languages = [
    { code: 'en-US', name: 'English (US)', flag: '🇺🇸' },
    { code: 'en-GB', name: 'English (UK)', flag: '🇬🇧' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'it', name: 'Italiano', flag: '🇮🇹' },
    { code: 'pt', name: 'Português', flag: '🇵🇹' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
    { code: 'ko', name: '한국어', flag: '🇰🇷' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' },
    { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
    { code: 'ig', name: 'Igbo', flag: '🇳🇬' },
  ];

  const currencies = [
    { code: 'USD', name: 'US Dollar', symbol: '$' },
    { code: 'EUR', name: 'Euro', symbol: '€' },
    { code: 'GBP', name: 'British Pound', symbol: '£' },
    { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
    { code: 'CNY', name: 'Chinese Yuan', symbol: '¥' },
    { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
    { code: 'NGN', name: 'Nigerian Naira', symbol: '₦' },
    { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
    { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
  ];

  const handleSave = () => {
    alert('Language and region settings saved!');
    onBack();
  };

  return (
    <div className="flex-1 overflow-y-auto pb-20 bg-white">
      {/* Header */}
      <div className="px-4 py-4 flex items-center gap-4 border-b border-gray-200 bg-white sticky top-0 z-10">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="size-6" />
        </button>
        <h1 className="text-xl font-bold flex-1">Language & Region</h1>
      </div>

      <div className="px-6 py-6">
        {/* Language Section */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Globe className="size-5 text-gray-600" />
            <h2 className="text-lg font-bold">Language</h2>
          </div>
          <p className="text-sm text-gray-600 mb-4">Choose your preferred language</p>
          <div className="space-y-2">
            {languages.map((language) => (
              <button
                key={language.code}
                onClick={() => setSelectedLanguage(language.code)}
                className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                  selectedLanguage === language.code
                    ? 'border-orange-500 bg-orange-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{language.flag}</span>
                  <span className="font-semibold">{language.name}</span>
                </div>
                {selectedLanguage === language.code && (
                  <div className="p-1 bg-gradient-to-r from-orange-500 to-red-600 rounded-full">
                    <Check className="size-5 text-white" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="h-px bg-gray-200 mb-8"></div>

        {/* Currency Section */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xl">💰</span>
            <h2 className="text-lg font-bold">Currency</h2>
          </div>
          <p className="text-sm text-gray-600 mb-4">Select your preferred currency</p>
          <div className="space-y-2">
            {currencies.map((currency) => (
              <button
                key={currency.code}
                onClick={() => setSelectedCurrency(currency.code)}
                className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                  selectedCurrency === currency.code
                    ? 'border-orange-500 bg-orange-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-lg font-bold text-gray-700">
                    {currency.symbol}
                  </div>
                  <div className="text-left">
                    <div className="font-semibold">{currency.name}</div>
                    <div className="text-sm text-gray-500">{currency.code}</div>
                  </div>
                </div>
                {selectedCurrency === currency.code && (
                  <div className="p-1 bg-gradient-to-r from-orange-500 to-red-600 rounded-full">
                    <Check className="size-5 text-white" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Info Card */}
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
          <p className="text-sm text-blue-900">
            <strong>ℹ️ Note:</strong> Changing language will update the app interface. Currency changes will affect how prices are displayed.
          </p>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="w-full py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl font-semibold hover:from-orange-600 hover:to-red-700 transition-colors shadow-lg"
        >
          Save Settings
        </button>
      </div>
    </div>
  );
}