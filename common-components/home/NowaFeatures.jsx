"use client";
import { Activity, Grid3x3, Clock, TrendingUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function EverythingYouNeed() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px",
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const topFeatures = [
    {
      title: "Access Best Wallets",
      description:
        "Easily access the most popular wallets. Plus enjoy instant intelligence, User-friendly dashboard",
      image: "/main/maindash.png",
    },
    {
      title: "HashPad DeFi Interface",
      description:
        "Interact with the entire DeFi ecosystem via our modular interfaces built on Arbitrum",
      image: "/main/Leaderboard.png",
    },
  ];

  const middleFeatures = [
    {
      title: "Real-Time Analytics",
      description:
        "Visualize any currency prediction or portfolio health analysis in real-time with transparent.",
      image: "/main/BtcPred.png",
    },
    {
      title: "Claim Your Airdrop",
      description:
        "Our NOWA, DAM tokens, Reward points, built on top of SOC chain.",
      image: "/main/Nowatimer.png",
    },
    {
      title: "SOC Powered Efficiency",
      description:
        "Enjoy ultra-low fees, high speed, and secure blockchain transactions.",
      image: "/main/Predictions.png",
    },
  ];

  const additionalFeatures = [
    {
      icon: Activity,
      title: "Near Price Analytics",
      description:
        "Utilize every NOWA partner and trade assets just like any native.",
    },
    {
      icon: Grid3x3,
      title: "Customizable Interface in One",
      description:
        "Modular interface means you can customize the layout however you like.",
    },
    {
      icon: Clock,
      title: "Anomaly-Time Tracker",
      description:
        "Monitor chain and smart contract data integrity with our anti-rug technology.",
    },
    {
      icon: TrendingUp,
      title: "Auto-Snipe Your Wallet",
      description:
        "Identify any potential vulnerabilities before you interact with smart contract.",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white p-4 sm:p-6 md:p-8">
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideUpFromBottom {
          from {
            opacity: 0;
            transform: translateY(80px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-slide-up {
          animation: slideUpFromBottom 1s ease-out forwards;
        }

        .card-hidden {
          opacity: 0;
          transform: translateY(80px);
        }
      `}</style>

      <div ref={sectionRef} className="max-w-7xl mx-auto">
        {/* Header */}
        <div
          className={`text-center mb-8 sm:mb-12 md:mb-16 ${
            isVisible ? "animate-slide-up" : "card-hidden"
          }`}
        >
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 px-2">
            Everything You Need to Scale
          </h1>
          <p className="text-gray-400 text-sm sm:text-base max-w-3xl mx-auto">
            At NOWA, we combine AI-powered insights and web leverage technology
            to turn you into a direct trader in a single suite.
          </p>
        </div>

        {/* Top 2 Large Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 md:gap-6 mb-4 sm:mb-5 md:mb-6">
          {topFeatures.map((feature, index) => (
            <div
              key={index}
              className={`relative overflow-hidden bg-[#050505] border border-white/10 hover:border-emerald-600/40  rounded-2xl p-4 sm:p-5 md:p-6 shadow-[0_8px_20px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-all ${
                isVisible ? "animate-slide-up" : "card-hidden"
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="relative z-1">
                <div className="mb-4 sm:mb-5 md:mb-6">
                  <h3 className="text-lg sm:text-xl font-bold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                <div className="relative h-60 sm:h-60 md:h-64 lg:h-72 rounded-xl overflow-hidden bg-[#0a0a0a]">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Middle 3 Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mb-8 sm:mb-12">
          {middleFeatures.map((feature, index) => (
            <div
              key={index}
              className={`relative overflow-hidden bg-[#050505] border border-white/10 rounded-2xl p-4 sm:p-5 md:p-6 shadow-[0_8px_20px_rgba(0,0,0,0.45)] backdrop-blur-sm hover:border-emerald-600/40 transition-all ${
                isVisible ? "animate-slide-up" : "card-hidden"
              }`}
              style={{ animationDelay: `${(index + 2) * 150}ms` }}
            >
              <div className="relative z-1">
                <div className="relative h-40 sm:h-44 md:h-48 mb-4 sm:mb-5 md:mb-6 rounded-xl overflow-hidden bg-[#0a0a0a]">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                </div>

                <div>
                  <h3 className="text-lg sm:text-xl font-bold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom 4 Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
          {additionalFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className={`bg-[#050505] border border-white/10 rounded-xl p-4 sm:p-5 backdrop-blur-sm hover:border-emerald-600/40 transition-all ${
                  isVisible ? "animate-slide-up" : "card-hidden"
                }`}
                style={{ animationDelay: `${(index + 5) * 150}ms` }}
              >
                <div className="mb-4 w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                  <Icon className="text-white" size={20} />
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-bold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-xs leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}