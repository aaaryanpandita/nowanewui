import React from 'react';

export default function NowaFeatures() {
  const topFeatures = [
    {
      title: "Claim Your Airdrop",
      description: "Not 20000 NOWA tokens? It takes auto-made AI bets and Coin cubbies and Let people earn it every day!",
      image: "/main/Nowatimer.png",
      badgeColor: "bg-emerald-400"
    },
    {
      title: "Start Winning",
      description: "Make informed trading decisions. Participate in prediction contests. Earn rewards for accuracy.",
      image: "/main/BtcPred.png",
      stats: true
    },
    {
      title: "BSC-Powered Efficiency",
      description: "Enjoy low fees, high speed, and secure transactions.",
      image: "/main/Predictions.png",
     
    }
  ];

  const bottomFeatures = [
    {
      title: "Gamified Competitions",
      description: "Participate in daily, weekly, and monthly contests with leaderboard rankings.",
      image: "/main/Leaderboard.png"
    },
    {
      title: "Access Beta Platform",
      description: "Real-time market intelligence - User-friendly dashboard - Real-time market intelligence, User-friendly dashboard",
      image: "/main/maindash.png"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white p-4 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 px-2">
            Harness the power of <span className="text-emerald-400">AI</span> to forecast the market. Challenge
            the <span className="text-emerald-400">algorithm</span>, outperform it, and <span className="text-emerald-400">earn rewards</span>.
          </h1>
        </div>

        {/* Top 3 Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mb-4 sm:mb-5 md:mb-6">
          {topFeatures.map((feature, index) => (
            <div
              key={index}
              className="bg-radial-[at_5%_5%] from-[#00422C] to-[#000D09] to-25% border border-emerald-500/25 rounded-2xl p-4 sm:p-5 md:p-6 shadow-[0_8px_20px_rgba(0,0,0,0.45)] backdrop-blur-sm hover:border-emerald-600/50 transition-all"
            >
              {/* Image Container */}
              <div className="relative h-40 sm:h-44 md:h-48 mb-4 sm:mb-5 md:mb-6 rounded-xl overflow-hidden bg-emerald-950/30">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
                {feature.badge && (
                  <div className={`absolute top-3 sm:top-4 left-3 sm:left-4 ${feature.badgeColor} text-black px-2.5 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold`}>
                    {feature.badge}
                  </div>
                )}
                {feature.label && (
                  <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-emerald-500/20 backdrop-blur-sm text-emerald-300 px-2.5 sm:px-3 py-1 rounded-lg text-xs sm:text-sm font-semibold border border-emerald-500/30">
                    {feature.label}
                  </div>
                )}
              </div>

              {/* Content */}
              <div>
                <h3 className="text-lg sm:text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom 2 Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
          {bottomFeatures.map((feature, index) => (
            <div
              key={index}
              className="bg-radial-[at_5%_5%] from-[#00422C] to-[#000D09] to-25% border border-emerald-500/30 shadow-[0_8px_20px_rgba(0,0,0,0.45)] rounded-2xl p-4 sm:p-5 md:p-6 backdrop-blur-sm hover:border-emerald-600/50 transition-all"
            >
              {/* Image Container */}
              <div className="relative h-auto mb-4 sm:mb-5 md:mb-6 rounded-xl overflow-hidden bg-emerald-950/30">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>

              {/* Content */}
              <div>
                <h3 className="text-lg sm:text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}