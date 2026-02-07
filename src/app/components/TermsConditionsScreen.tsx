import { ArrowLeft, FileText, ChevronRight } from 'lucide-react';

interface TermsConditionsScreenProps {
  onBack: () => void;
}

export default function TermsConditionsScreen({ onBack }: TermsConditionsScreenProps) {
  const lastUpdated = 'February 6, 2026';

  return (
    <div className="flex-1 overflow-y-auto pb-20 bg-white">
      {/* Header */}
      <div className="px-4 py-4 flex items-center gap-4 border-b border-gray-200 bg-white sticky top-0 z-10">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="size-6" />
        </button>
        <h1 className="text-xl font-bold flex-1">Terms & Conditions</h1>
      </div>

      <div className="px-6 py-6">
        {/* Last Updated */}
        <div className="mb-6 p-4 bg-orange-50 border border-orange-200 rounded-xl">
          <p className="text-sm text-orange-900">
            <strong>Last Updated:</strong> {lastUpdated}
          </p>
        </div>

        {/* Introduction */}
        <section className="mb-8">
          <h2 className="text-xl font-bold mb-4">Welcome to ZippyEats</h2>
          <p className="text-gray-700 mb-4">
            These Terms and Conditions ("Terms") govern your use of the ZippyEats platform and services. 
            By accessing or using ZippyEats, you agree to be bound by these Terms.
          </p>
        </section>

        {/* Quick Links */}
        <div className="mb-8 p-4 bg-gray-50 rounded-xl">
          <h3 className="font-bold mb-3">Quick Navigation</h3>
          <div className="space-y-2">
            {[
              'User Accounts',
              'Orders & Payments',
              'Delivery Services',
              'Cancellations & Refunds',
              'User Conduct',
              'Intellectual Property',
              'Privacy & Data',
              'Liability & Warranties',
            ].map((item) => (
              <button
                key={item}
                className="w-full flex items-center justify-between py-2 px-3 hover:bg-white rounded-lg transition-colors text-left"
              >
                <span className="text-sm font-medium">{item}</span>
                <ChevronRight className="size-4 text-gray-400" />
              </button>
            ))}
          </div>
        </div>

        {/* Terms Sections */}
        <section className="mb-8">
          <h2 className="text-lg font-bold mb-3">1. User Accounts</h2>
          <div className="space-y-3 text-gray-700">
            <p>
              <strong>1.1 Registration:</strong> You must create an account to use our services. 
              You agree to provide accurate, current, and complete information.
            </p>
            <p>
              <strong>1.2 Account Security:</strong> You are responsible for maintaining the 
              confidentiality of your account credentials and for all activities under your account.
            </p>
            <p>
              <strong>1.3 Age Requirement:</strong> You must be at least 18 years old to use ZippyEats.
            </p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-lg font-bold mb-3">2. Orders & Payments</h2>
          <div className="space-y-3 text-gray-700">
            <p>
              <strong>2.1 Order Acceptance:</strong> All orders are subject to acceptance by the 
              restaurant and ZippyEats. We reserve the right to refuse any order.
            </p>
            <p>
              <strong>2.2 Pricing:</strong> All prices are displayed in the selected currency and 
              include applicable taxes unless otherwise stated.
            </p>
            <p>
              <strong>2.3 Payment Methods:</strong> We accept credit/debit cards, digital wallets, 
              and other payment methods as displayed in the app.
            </p>
            <p>
              <strong>2.4 Payment Processing:</strong> Payment is processed when you place your order. 
              Your card will be charged immediately upon order confirmation.
            </p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-lg font-bold mb-3">3. Delivery Services</h2>
          <div className="space-y-3 text-gray-700">
            <p>
              <strong>3.1 Delivery Times:</strong> Estimated delivery times are approximate and may 
              vary based on restaurant preparation time, traffic, and other factors.
            </p>
            <p>
              <strong>3.2 Delivery Fees:</strong> Delivery fees are calculated based on distance, 
              time, and demand. Fees are displayed before order confirmation.
            </p>
            <p>
              <strong>3.3 Delivery Instructions:</strong> Please provide accurate delivery 
              instructions. We are not liable for failed deliveries due to incorrect information.
            </p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-lg font-bold mb-3">4. Cancellations & Refunds</h2>
          <div className="space-y-3 text-gray-700">
            <p>
              <strong>4.1 Cancellation Policy:</strong> You may cancel your order within 5 minutes 
              of placement for a full refund. After this period, cancellations are subject to 
              restaurant approval.
            </p>
            <p>
              <strong>4.2 Refunds:</strong> Refunds are processed within 5-7 business days to your 
              original payment method.
            </p>
            <p>
              <strong>4.3 Issues with Orders:</strong> If you have an issue with your order, please 
              contact customer support within 24 hours of delivery.
            </p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-lg font-bold mb-3">5. User Conduct</h2>
          <div className="space-y-3 text-gray-700">
            <p>
              <strong>5.1 Prohibited Activities:</strong> You may not use ZippyEats for any 
              illegal purposes or in violation of any laws.
            </p>
            <p>
              <strong>5.2 Respectful Behavior:</strong> Users must treat delivery personnel and 
              restaurant staff with respect. Abusive behavior may result in account suspension.
            </p>
            <p>
              <strong>5.3 Fraudulent Activity:</strong> Any attempt to defraud ZippyEats, 
              restaurants, or other users will result in immediate account termination and legal action.
            </p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-lg font-bold mb-3">6. Intellectual Property</h2>
          <div className="space-y-3 text-gray-700">
            <p>
              All content, trademarks, and intellectual property on the ZippyEats platform are 
              owned by or licensed to ZippyEats. You may not copy, modify, or distribute any content 
              without our written permission.
            </p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-lg font-bold mb-3">7. Privacy & Data Protection</h2>
          <div className="space-y-3 text-gray-700">
            <p>
              Your use of ZippyEats is also governed by our Privacy Policy. We collect and process 
              your personal data in accordance with applicable data protection laws.
            </p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-lg font-bold mb-3">8. Limitation of Liability</h2>
          <div className="space-y-3 text-gray-700">
            <p>
              <strong>8.1 Service Availability:</strong> We strive to provide uninterrupted service 
              but do not guarantee that ZippyEats will always be available or error-free.
            </p>
            <p>
              <strong>8.2 Food Quality:</strong> While we partner with reputable restaurants, 
              ZippyEats is not responsible for food quality, preparation, or allergic reactions.
            </p>
            <p>
              <strong>8.3 Maximum Liability:</strong> Our total liability to you for any claims 
              shall not exceed the amount paid by you for the specific order in question.
            </p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-lg font-bold mb-3">9. Changes to Terms</h2>
          <div className="space-y-3 text-gray-700">
            <p>
              We reserve the right to modify these Terms at any time. We will notify users of 
              significant changes via email or app notification. Continued use of ZippyEats after 
              changes constitutes acceptance of the new Terms.
            </p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-lg font-bold mb-3">10. Contact Information</h2>
          <div className="space-y-3 text-gray-700">
            <p>
              For questions about these Terms, please contact us at:
            </p>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p><strong>Email:</strong> legal@zippyeats.com</p>
              <p><strong>Phone:</strong> +1 (234) 567-890</p>
              <p><strong>Address:</strong> 123 Tech Street, San Francisco, CA 94105</p>
            </div>
          </div>
        </section>

        {/* Agreement Notice */}
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
          <p className="text-sm text-blue-900">
            <strong>📋 Important:</strong> By using ZippyEats, you acknowledge that you have read, 
            understood, and agree to be bound by these Terms and Conditions.
          </p>
        </div>
      </div>
    </div>
  );
}
