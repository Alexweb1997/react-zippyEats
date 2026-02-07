import { Users, HelpCircle, UserPlus, ChevronRight, MapPin, Bell, Globe, Utensils, Tag, MessageCircle, Star, FileText } from 'lucide-react';

interface ProfileScreenProps {
  onNavigateToOrders: () => void;
  onLogout?: () => void;
  onEditProfile?: () => void;
  onNavigateToPaymentMethods?: () => void;
  onNavigateToDeliveryAddresses?: () => void;
  onNavigateToVouchers?: () => void;
  onNavigateToDietaryPreferences?: () => void;
  onNavigateToNotificationSettings?: () => void;
  onNavigateToLanguageRegion?: () => void;
  onNavigateToCustomerSupport?: () => void;
  onNavigateToInviteFriends?: () => void;
  onNavigateToRateZippyEats?: () => void;
  onNavigateToPrivacySecurity?: () => void;
  onNavigateToTermsConditions?: () => void;
  onNavigateToAboutZippyEats?: () => void;
  userName?: string;
  userAvatar?: string;
  userEmail?: string;
  userPhone?: string;
  cards: any[];
}

export default function ProfileScreen({ 
  onNavigateToOrders, 
  onLogout, 
  onEditProfile, 
  onNavigateToPaymentMethods,
  onNavigateToDeliveryAddresses,
  onNavigateToVouchers,
  onNavigateToDietaryPreferences,
  onNavigateToNotificationSettings,
  onNavigateToLanguageRegion,
  onNavigateToCustomerSupport,
  onNavigateToInviteFriends,
  onNavigateToRateZippyEats,
  onNavigateToPrivacySecurity,
  onNavigateToTermsConditions,
  onNavigateToAboutZippyEats,
  userName, 
  userAvatar, 
  userEmail, 
  userPhone, 
  cards 
}: ProfileScreenProps) {
  return (
    <div className="flex-1 overflow-y-auto pb-20">
      {/* Header with Name and Avatar */}
      <div className="px-6 pt-6 pb-4 flex items-center justify-between">
        <div className="flex-1">
          <h1 className="text-4xl font-bold">{userName || 'Alex Uche'}</h1>
        </div>
        <button 
          onClick={onEditProfile}
          className="size-20 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors cursor-pointer overflow-hidden flex-shrink-0"
        >
          {userAvatar ? (
            <img src={userAvatar} alt="Profile" className="size-full object-cover" />
          ) : (
            <svg className="size-12 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          )}
        </button>
      </div>

      {/* Payment Cards Section */}
      <div className="px-6 pb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Payment Methods</h2>
          <button 
            onClick={onNavigateToPaymentMethods}
            className="text-sm bg-gradient-to-r from-orange-500 to-red-600 text-white px-4 py-2 rounded-full font-medium hover:from-orange-600 hover:to-red-700 transition-colors"
          >
            + Add Card
          </button>
        </div>
        
        <div className="space-y-3">
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
            {cards.map((card) => (
              <div
                key={card.id}
                className="relative rounded-2xl p-6 text-white shadow-lg overflow-hidden min-h-[180px] min-w-[320px] flex-shrink-0 snap-center"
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
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-6 space-y-1">
        <button 
          onClick={onNavigateToDeliveryAddresses}
          className="w-full flex items-center gap-4 py-4 hover:bg-gray-50 rounded-lg px-2 transition-colors"
        >
          <MapPin className="size-6" />
          <div className="flex-1 text-left">
            <div className="font-medium">Delivery Addresses</div>
            <div className="text-sm text-gray-500">Manage your saved addresses</div>
          </div>
          <ChevronRight className="size-5 text-gray-400" />
        </button>

        <button 
          onClick={onNavigateToVouchers}
          className="w-full flex items-center gap-4 py-4 hover:bg-gray-50 rounded-lg px-2 transition-colors"
        >
          <Tag className="size-6" />
          <div className="flex-1 text-left">
            <div className="font-medium">Vouchers & Promo Codes</div>
            <div className="text-sm text-gray-500">View your available offers</div>
          </div>
          <ChevronRight className="size-5 text-gray-400" />
        </button>

        <button 
          onClick={onNavigateToDietaryPreferences}
          className="w-full flex items-center gap-4 py-4 hover:bg-gray-50 rounded-lg px-2 transition-colors"
        >
          <Utensils className="size-6" />
          <div className="flex-1 text-left">
            <div className="font-medium">Dietary Preferences</div>
            <div className="text-sm text-gray-500">Set your food preferences</div>
          </div>
          <ChevronRight className="size-5 text-gray-400" />
        </button>

        <button 
          onClick={onNavigateToNotificationSettings}
          className="w-full flex items-center gap-4 py-4 hover:bg-gray-50 rounded-lg px-2 transition-colors"
        >
          <Bell className="size-6" />
          <div className="flex-1 text-left">
            <div className="font-medium">Notification Settings</div>
            <div className="text-sm text-gray-500">Manage your notifications</div>
          </div>
          <ChevronRight className="size-5 text-gray-400" />
        </button>

        <button 
          onClick={onNavigateToLanguageRegion}
          className="w-full flex items-center gap-4 py-4 hover:bg-gray-50 rounded-lg px-2 transition-colors"
        >
          <Globe className="size-6" />
          <div className="flex-1 text-left">
            <div className="font-medium">Language & Region</div>
            <div className="text-sm text-gray-500">English (US)</div>
          </div>
          <ChevronRight className="size-5 text-gray-400" />
        </button>

        <button 
          onClick={onNavigateToCustomerSupport}
          className="w-full flex items-center gap-4 py-4 hover:bg-gray-50 rounded-lg px-2 transition-colors"
        >
          <MessageCircle className="size-6" />
          <div className="flex-1 text-left">
            <div className="font-medium">Customer Support</div>
            <div className="text-sm text-gray-500">Chat with us anytime</div>
          </div>
          <ChevronRight className="size-5 text-gray-400" />
        </button>

        <button 
          onClick={onNavigateToInviteFriends}
          className="w-full flex items-center gap-4 py-4 hover:bg-gray-50 rounded-lg px-2 transition-colors"
        >
          <UserPlus className="size-6" />
          <div className="flex-1 text-left">
            <div className="font-medium">Invite friends</div>
            <div className="text-sm text-gray-500">Get €10 off your order</div>
          </div>
          <ChevronRight className="size-5 text-gray-400" />
        </button>

        <button 
          onClick={onNavigateToRateZippyEats}
          className="w-full flex items-center gap-4 py-4 hover:bg-gray-50 rounded-lg px-2 transition-colors"
        >
          <Star className="size-6" />
          <div className="flex-1 text-left">
            <div className="font-medium">Rate ZippyEats</div>
            <div className="text-sm text-gray-500">Share your feedback</div>
          </div>
          <ChevronRight className="size-5 text-gray-400" />
        </button>

        {/* Divider */}
        <div className="h-px bg-gray-200 my-4"></div>

        {/* Additional Settings */}
        <button 
          onClick={onNavigateToPrivacySecurity}
          className="w-full flex items-center gap-4 py-4 hover:bg-gray-50 rounded-lg px-2 transition-colors"
        >
          <svg className="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <div className="flex-1 text-left">
            <div className="font-medium">Privacy & Security</div>
          </div>
          <ChevronRight className="size-5 text-gray-400" />
        </button>

        <button 
          onClick={onNavigateToTermsConditions}
          className="w-full flex items-center gap-4 py-4 hover:bg-gray-50 rounded-lg px-2 transition-colors"
        >
          <FileText className="size-6" />
          <div className="flex-1 text-left">
            <div className="font-medium">Terms & Conditions</div>
          </div>
          <ChevronRight className="size-5 text-gray-400" />
        </button>

        <button 
          onClick={onNavigateToAboutZippyEats}
          className="w-full flex items-center gap-4 py-4 hover:bg-gray-50 rounded-lg px-2 transition-colors"
        >
          <svg className="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div className="flex-1 text-left">
            <div className="font-medium">About ZippyEats</div>
            <div className="text-sm text-gray-500">Version 1.0.0</div>
          </div>
          <ChevronRight className="size-5 text-gray-400" />
        </button>

        {/* Logout Button */}
        <div className="pt-6 pb-4">
          <button 
            onClick={onLogout}
            className="w-full py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl font-medium hover:from-orange-600 hover:to-red-700 transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}