import { ArrowLeft, Smartphone, Users, MapPin, Trophy, Heart, Mail, Globe, ExternalLink } from 'lucide-react';

interface AboutZippyEatsScreenProps {
  onBack: () => void;
}

export default function AboutZippyEatsScreen({ onBack }: AboutZippyEatsScreenProps) {
  return (
    <div className="flex-1 overflow-y-auto pb-20 bg-white">
      {/* Header */}
      <div className="px-4 py-4 flex items-center gap-4 border-b border-gray-200 bg-white sticky top-0 z-10">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="size-6" />
        </button>
        <h1 className="text-xl font-bold flex-1">About ZippyEats</h1>
      </div>

      <div className="px-6 py-6">
        {/* Logo & Hero */}
        <div className="mb-8 text-center">
          <div className="size-24 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl font-bold text-white">Z</span>
          </div>
          <h2 className="text-3xl font-bold mb-2">ZippyEats</h2>
          <p className="text-gray-600 mb-1">Your Favorite Food, Delivered Fast</p>
          <p className="text-sm text-gray-500">Version 1.0.0</p>
        </div>

        {/* Mission Statement */}
        <section className="mb-8 p-6 bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl border border-orange-200">
          <h3 className="text-xl font-bold mb-3">Our Mission</h3>
          <p className="text-gray-700 leading-relaxed">
            At ZippyEats, we believe everyone deserves access to delicious food from their favorite 
            restaurants, delivered right to their door. We connect hungry customers with amazing 
            local restaurants, making every meal a delightful experience.
          </p>
        </section>

        {/* Stats */}
        <section className="mb-8">
          <h3 className="text-lg font-bold mb-4">ZippyEats by the Numbers</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-5 bg-white border-2 border-gray-200 rounded-xl text-center">
              <div className="text-3xl mb-2">🍕</div>
              <div className="text-2xl font-bold text-orange-600 mb-1">500+</div>
              <div className="text-sm text-gray-600">Partner Restaurants</div>
            </div>
            <div className="p-5 bg-white border-2 border-gray-200 rounded-xl text-center">
              <div className="text-3xl mb-2">👥</div>
              <div className="text-2xl font-bold text-orange-600 mb-1">100K+</div>
              <div className="text-sm text-gray-600">Happy Customers</div>
            </div>
            <div className="p-5 bg-white border-2 border-gray-200 rounded-xl text-center">
              <div className="text-3xl mb-2">🚀</div>
              <div className="text-2xl font-bold text-orange-600 mb-1">1M+</div>
              <div className="text-sm text-gray-600">Deliveries Completed</div>
            </div>
            <div className="p-5 bg-white border-2 border-gray-200 rounded-xl text-center">
              <div className="text-3xl mb-2">⭐</div>
              <div className="text-2xl font-bold text-orange-600 mb-1">4.8</div>
              <div className="text-sm text-gray-600">Average Rating</div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mb-8">
          <h3 className="text-lg font-bold mb-4">Why Choose ZippyEats?</h3>
          <div className="space-y-4">
            <div className="flex gap-4 p-4 bg-gray-50 rounded-xl">
              <div className="size-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Smartphone className="size-6 text-orange-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold mb-1">Easy to Use</h4>
                <p className="text-sm text-gray-600">
                  Simple, intuitive interface that makes ordering food a breeze
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-4 bg-gray-50 rounded-xl">
              <div className="size-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="size-6 text-orange-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold mb-1">Fast Delivery</h4>
                <p className="text-sm text-gray-600">
                  Real-time tracking and quick delivery from your favorite restaurants
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-4 bg-gray-50 rounded-xl">
              <div className="size-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Trophy className="size-6 text-orange-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold mb-1">Quality Partners</h4>
                <p className="text-sm text-gray-600">
                  We partner with the best local and chain restaurants in your area
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-4 bg-gray-50 rounded-xl">
              <div className="size-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Heart className="size-6 text-orange-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold mb-1">Customer First</h4>
                <p className="text-sm text-gray-600">
                  24/7 support and satisfaction guarantee on every order
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="mb-8">
          <h3 className="text-lg font-bold mb-4">Our Story</h3>
          <div className="p-5 bg-gray-50 rounded-xl">
            <p className="text-gray-700 mb-4 leading-relaxed">
              ZippyEats was founded in 2024 with a simple vision: to make food delivery faster, 
              easier, and more enjoyable for everyone. What started as a small startup has grown 
              into a thriving platform connecting thousands of restaurants with hungry customers 
              across multiple cities.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Today, we're proud to serve over 100,000 customers and work with more than 500 
              restaurant partners. But we're just getting started – our mission is to bring 
              delicious food to every doorstep, one delivery at a time.
            </p>
          </div>
        </section>

        {/* Contact & Social */}
        <section className="mb-8">
          <h3 className="text-lg font-bold mb-4">Get in Touch</h3>
          <div className="space-y-3">
            <a 
              href="mailto:info@zippyeats.com"
              className="w-full flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl hover:border-orange-300 transition-colors"
            >
              <Mail className="size-5 text-gray-600" />
              <div className="flex-1 text-left">
                <div className="font-semibold">Email Us</div>
                <div className="text-sm text-gray-600">info@zippyeats.com</div>
              </div>
              <ExternalLink className="size-5 text-gray-400" />
            </a>

            <a 
              href="https://zippyeats.com"
              className="w-full flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl hover:border-orange-300 transition-colors"
            >
              <Globe className="size-5 text-gray-600" />
              <div className="flex-1 text-left">
                <div className="font-semibold">Visit Our Website</div>
                <div className="text-sm text-gray-600">www.zippyeats.com</div>
              </div>
              <ExternalLink className="size-5 text-gray-400" />
            </a>
          </div>
        </section>

        {/* Social Media */}
        <section className="mb-8">
          <h3 className="text-lg font-bold mb-4">Follow Us</h3>
          <div className="grid grid-cols-4 gap-3">
            <button className="p-4 border-2 border-gray-200 rounded-xl hover:border-orange-300 transition-colors">
              <div className="text-3xl mb-1">📘</div>
              <div className="text-xs font-medium">Facebook</div>
            </button>
            <button className="p-4 border-2 border-gray-200 rounded-xl hover:border-orange-300 transition-colors">
              <div className="text-3xl mb-1">🐦</div>
              <div className="text-xs font-medium">Twitter</div>
            </button>
            <button className="p-4 border-2 border-gray-200 rounded-xl hover:border-orange-300 transition-colors">
              <div className="text-3xl mb-1">📸</div>
              <div className="text-xs font-medium">Instagram</div>
            </button>
            <button className="p-4 border-2 border-gray-200 rounded-xl hover:border-orange-300 transition-colors">
              <div className="text-3xl mb-1">💼</div>
              <div className="text-xs font-medium">LinkedIn</div>
            </button>
          </div>
        </section>

        {/* Legal */}
        <section className="mb-8">
          <h3 className="text-lg font-bold mb-4">Legal</h3>
          <div className="space-y-2 text-sm">
            <button className="w-full text-left py-2 px-3 hover:bg-gray-50 rounded-lg transition-colors">
              <span className="text-gray-700">Privacy Policy</span>
            </button>
            <button className="w-full text-left py-2 px-3 hover:bg-gray-50 rounded-lg transition-colors">
              <span className="text-gray-700">Terms of Service</span>
            </button>
            <button className="w-full text-left py-2 px-3 hover:bg-gray-50 rounded-lg transition-colors">
              <span className="text-gray-700">Cookie Policy</span>
            </button>
            <button className="w-full text-left py-2 px-3 hover:bg-gray-50 rounded-lg transition-colors">
              <span className="text-gray-700">Accessibility</span>
            </button>
          </div>
        </section>

        {/* Footer */}
        <div className="text-center text-sm text-gray-500 pt-6 border-t border-gray-200">
          <p className="mb-2">© 2026 ZippyEats. All rights reserved.</p>
          <p>Made with ❤️ for food lovers everywhere</p>
        </div>
      </div>
    </div>
  );
}
