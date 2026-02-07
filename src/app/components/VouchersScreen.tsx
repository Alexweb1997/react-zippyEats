import { ArrowLeft, Tag, Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface Voucher {
  id: number;
  code: string;
  title: string;
  description: string;
  discount: string;
  minOrder: string;
  expiryDate: string;
  isActive: boolean;
}

interface VouchersScreenProps {
  onBack: () => void;
}

export default function VouchersScreen({ onBack }: VouchersScreenProps) {
  const [copiedId, setCopiedId] = useState<number | null>(null);
  
  const vouchers: Voucher[] = [
    {
      id: 1,
      code: 'ZIPPY20',
      title: '20% Off Your Order',
      description: 'Get 20% off on orders above $30',
      discount: '20%',
      minOrder: '$30',
      expiryDate: 'Mar 15, 2026',
      isActive: true,
    },
    {
      id: 2,
      code: 'FREESHIP',
      title: 'Free Delivery',
      description: 'Free delivery on all orders',
      discount: '$0 Delivery',
      minOrder: '$15',
      expiryDate: 'Feb 28, 2026',
      isActive: true,
    },
    {
      id: 3,
      code: 'WELCOME10',
      title: '$10 Off First Order',
      description: 'New customer exclusive offer',
      discount: '$10',
      minOrder: '$25',
      expiryDate: 'Dec 31, 2026',
      isActive: true,
    },
    {
      id: 4,
      code: 'LUNCH15',
      title: '15% Off Lunch Orders',
      description: 'Valid from 11 AM to 3 PM',
      discount: '15%',
      minOrder: '$20',
      expiryDate: 'Feb 20, 2026',
      isActive: true,
    },
    {
      id: 5,
      code: 'EXPIRED50',
      title: '$50 Off Large Orders',
      description: 'This voucher has expired',
      discount: '$50',
      minOrder: '$100',
      expiryDate: 'Jan 31, 2026',
      isActive: false,
    },
  ];

  const handleCopyCode = (code: string, id: number) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const activeVouchers = vouchers.filter(v => v.isActive);
  const expiredVouchers = vouchers.filter(v => !v.isActive);

  return (
    <div className="flex-1 overflow-y-auto pb-20 bg-gray-50">
      {/* Header */}
      <div className="px-4 py-4 flex items-center gap-4 border-b border-gray-200 bg-white sticky top-0 z-10">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="size-6" />
        </button>
        <h1 className="text-xl font-bold flex-1">Vouchers & Promo Codes</h1>
      </div>

      <div className="px-6 py-6">
        {/* Active Vouchers */}
        <div className="mb-8">
          <h2 className="text-lg font-bold mb-4">Available Vouchers ({activeVouchers.length})</h2>
          <div className="space-y-4">
            {activeVouchers.map((voucher) => (
              <div
                key={voucher.id}
                className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-200"
              >
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="p-2 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg">
                          <Tag className="size-5 text-white" />
                        </div>
                        <h3 className="font-bold text-lg">{voucher.title}</h3>
                      </div>
                      <p className="text-gray-600 text-sm mb-2">{voucher.description}</p>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-gray-500">Min. order: <span className="font-semibold text-gray-700">{voucher.minOrder}</span></span>
                        <span className="text-gray-500">Expires: <span className="font-semibold text-gray-700">{voucher.expiryDate}</span></span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="px-4 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg font-bold text-lg mb-2">
                        {voucher.discount}
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-gray-200 flex items-center gap-3">
                    <div className="flex-1 px-4 py-3 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300">
                      <code className="font-mono font-bold text-gray-800 text-lg">{voucher.code}</code>
                    </div>
                    <button
                      onClick={() => handleCopyCode(voucher.code, voucher.id)}
                      className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg font-semibold hover:from-orange-600 hover:to-red-700 transition-colors flex items-center gap-2"
                    >
                      {copiedId === voucher.id ? (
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
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Expired Vouchers */}
        {expiredVouchers.length > 0 && (
          <div>
            <h2 className="text-lg font-bold mb-4 text-gray-500">Expired Vouchers</h2>
            <div className="space-y-4">
              {expiredVouchers.map((voucher) => (
                <div
                  key={voucher.id}
                  className="bg-gray-100 rounded-2xl overflow-hidden border border-gray-300 opacity-60"
                >
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="p-2 bg-gray-400 rounded-lg">
                            <Tag className="size-5 text-white" />
                          </div>
                          <h3 className="font-bold text-lg text-gray-600">{voucher.title}</h3>
                        </div>
                        <p className="text-gray-500 text-sm mb-2">{voucher.description}</p>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-gray-400">Expired on: <span className="font-semibold">{voucher.expiryDate}</span></span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="px-4 py-2 bg-gray-400 text-white rounded-lg font-bold text-lg">
                          {voucher.discount}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Info Card */}
        <div className="mt-8 p-5 bg-blue-50 border border-blue-200 rounded-2xl">
          <h3 className="font-bold text-blue-900 mb-2">💡 How to use vouchers</h3>
          <ul className="space-y-1 text-sm text-blue-800">
            <li>• Copy the voucher code you want to use</li>
            <li>• Add items to your cart and proceed to checkout</li>
            <li>• Paste the code in the "Promo Code" field</li>
            <li>• The discount will be applied automatically</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
