interface GetStartedScreenProps {
  onGetStarted: () => void;
}

export default function GetStartedScreen({ onGetStarted }: GetStartedScreenProps) {
  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Hero Image Section */}
      <div className="flex-1 bg-gradient-to-br from-orange-500 to-red-600 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Large Decorative Icon */}
          <div className="relative">
            <div className="size-64 bg-white/20 rounded-full absolute -top-20 -left-20 blur-3xl"></div>
            <div className="size-64 bg-white/20 rounded-full absolute -bottom-20 -right-20 blur-3xl"></div>
            
            <div className="relative z-10 text-center">
              <div className="mb-6">
                <svg className="size-40 mx-auto" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Main circular plate */}
                  <circle cx="50" cy="50" r="35" fill="white" stroke="white" strokeWidth="3"/>
                  
                  {/* Inner plate rim */}
                  <circle cx="50" cy="50" r="30" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5"/>
                  
                  {/* Stylized "Z" for Zippy */}
                  <path d="M35 38 L55 38 L38 58 L58 58" stroke="#F97316" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
                  
                  {/* Speed lines - left side */}
                  <path d="M8 35 L20 35" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.8"/>
                  <path d="M5 45 L20 45" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
                  <path d="M8 55 L20 55" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.8"/>
                  
                  {/* Speed lines - right side */}
                  <path d="M80 35 L92 35" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.8"/>
                  <path d="M80 45 L95 45" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
                  <path d="M80 55 L92 55" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.8"/>
                  
                  {/* Small accent dots */}
                  <circle cx="50" cy="68" r="2.5" fill="#F97316"/>
                  <circle cx="44" cy="68" r="2" fill="#F97316" opacity="0.7"/>
                  <circle cx="56" cy="68" r="2" fill="#F97316" opacity="0.7"/>
                </svg>
              </div>
              
              <h1 className="text-6xl font-bold text-white mb-4">ZippyEats</h1>
              <p className="text-white text-xl opacity-90">Fast Food, Faster Delivery</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="px-8 py-12 bg-white">
        <div className="max-w-md mx-auto text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">Welcome to ZippyEats</h2>
          <p className="text-gray-600 text-lg">
            Order from thousands of restaurants and get your favorite food delivered right to your door in minutes.
          </p>
        </div>

        {/* Features */}
        <div className="space-y-4 mb-8 max-w-md mx-auto">
          <div className="flex items-center gap-4">
            <div className="size-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-2xl">🍕</span>
            </div>
            <div>
              <h3 className="font-bold">Wide Selection</h3>
              <p className="text-sm text-gray-600">Browse 500+ restaurants</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="size-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-2xl">⚡</span>
            </div>
            <div>
              <h3 className="font-bold">Fast Delivery</h3>
              <p className="text-sm text-gray-600">Get food in 20-30 minutes</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="size-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-2xl">💳</span>
            </div>
            <div>
              <h3 className="font-bold">Easy Payment</h3>
              <p className="text-sm text-gray-600">Pay with card or Apple Pay</p>
            </div>
          </div>
        </div>

        {/* Get Started Button */}
        <button
          onClick={onGetStarted}
          className="w-full bg-black text-white py-4 rounded-full font-bold text-lg hover:bg-gray-800 transition-colors max-w-md mx-auto block"
        >
          Get Started
        </button>
      </div>
    </div>
  );
}