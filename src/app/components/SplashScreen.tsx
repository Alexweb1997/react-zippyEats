export default function SplashScreen() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-orange-500 to-red-600">
      {/* Logo */}
      <div className="mb-8">
        <svg className="size-32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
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

      {/* App Name */}
      <h1 className="text-5xl font-bold text-white mb-2">ZippyEats</h1>
      <p className="text-white text-lg opacity-90">Fast Food, Faster Delivery</p>

      {/* Loading Indicator */}
      <div className="mt-12">
        <div className="flex gap-2">
          <div className="size-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
          <div className="size-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
          <div className="size-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
      </div>
    </div>
  );
}