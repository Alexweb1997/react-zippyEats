import { ArrowLeft, Copy, Share2, Gift, Users, Check } from 'lucide-react';
import { useState } from 'react';

interface InviteFriendsScreenProps {
  onBack: () => void;
}

export default function InviteFriendsScreen({ onBack }: InviteFriendsScreenProps) {
  const [referralCode] = useState('ZIPPY-ALEX-2024');
  const [copied, setCopied] = useState(false);
  const referralLink = `https://zippyeats.com/ref/${referralCode}`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(referralLink);
    alert('Link copied to clipboard!');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Join ZippyEats',
        text: `Get €10 off your first order! Use my referral code: ${referralCode}`,
        url: referralLink,
      });
    } else {
      handleCopyLink();
    }
  };

  return (
    <div className="flex-1 overflow-y-auto pb-20 bg-gradient-to-b from-orange-50 to-white">
      {/* Header */}
      <div className="px-4 py-4 flex items-center gap-4 border-b border-gray-200 bg-white sticky top-0 z-10">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="size-6" />
        </button>
        <h1 className="text-xl font-bold flex-1">Invite Friends</h1>
      </div>

      <div className="px-6 py-6">
        {/* Hero Section */}
        <div className="mb-8 text-center">
          <div className="size-24 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Gift className="size-12 text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Give €10, Get €10</h2>
          <p className="text-gray-600">
            Share ZippyEats with your friends and you both get rewarded!
          </p>
        </div>

        {/* How it Works */}
        <div className="mb-8">
          <h3 className="text-lg font-bold mb-4">How it Works</h3>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="size-10 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                1
              </div>
              <div className="flex-1">
                <h4 className="font-semibold mb-1">Share your code</h4>
                <p className="text-sm text-gray-600">Send your unique referral code to friends</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="size-10 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                2
              </div>
              <div className="flex-1">
                <h4 className="font-semibold mb-1">They sign up & order</h4>
                <p className="text-sm text-gray-600">Your friend gets €10 off their first order</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="size-10 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                3
              </div>
              <div className="flex-1">
                <h4 className="font-semibold mb-1">You get rewarded</h4>
                <p className="text-sm text-gray-600">Receive €10 credit for your next order</p>
              </div>
            </div>
          </div>
        </div>

        {/* Referral Code */}
        <div className="mb-6">
          <h3 className="text-lg font-bold mb-4">Your Referral Code</h3>
          <div className="p-5 bg-white border-2 border-orange-500 rounded-2xl">
            <div className="flex items-center justify-between mb-4">
              <code className="text-2xl font-mono font-bold text-orange-600">{referralCode}</code>
              <button
                onClick={handleCopyCode}
                className="px-4 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg font-semibold hover:from-orange-600 hover:to-red-700 transition-colors flex items-center gap-2"
              >
                {copied ? (
                  <>
                    <Check className="size-5" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="size-5" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <div className="pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-600 mb-3">Or share the link:</p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={referralLink}
                  readOnly
                  className="flex-1 px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm"
                />
                <button
                  onClick={handleCopyLink}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                >
                  <Copy className="size-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Share Button */}
        <button
          onClick={handleShare}
          className="w-full py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl font-semibold hover:from-orange-600 hover:to-red-700 transition-colors shadow-lg flex items-center justify-center gap-2 mb-6"
        >
          <Share2 className="size-5" />
          Share with Friends
        </button>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="p-4 bg-white border border-gray-200 rounded-xl text-center">
            <div className="text-3xl font-bold text-orange-600 mb-1">0</div>
            <div className="text-sm text-gray-600">Friends Invited</div>
          </div>
          <div className="p-4 bg-white border border-gray-200 rounded-xl text-center">
            <div className="text-3xl font-bold text-orange-600 mb-1">€0</div>
            <div className="text-sm text-gray-600">Total Earned</div>
          </div>
        </div>

        {/* Terms */}
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
          <h4 className="font-bold text-blue-900 mb-2">📋 Terms & Conditions</h4>
          <ul className="space-y-1 text-xs text-blue-800">
            <li>• Valid for new users only</li>
            <li>• Minimum order value €25</li>
            <li>• Credit expires after 90 days</li>
            <li>• Cannot be combined with other offers</li>
            <li>• Limited to 20 referrals per user</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
