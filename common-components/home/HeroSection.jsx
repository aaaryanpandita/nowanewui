"use client";
import React from "react";
import { Rocket } from "lucide-react";

const HeroSection = () => {
  const [blinkingBoxes, setBlinkingBoxes] = React.useState([]);

  React.useEffect(() => {
    const timeouts = [];
    const maxActiveBoxes = 12;
    
    // Create individual timers for each box
    for (let i = 0; i < 360; i++) {
      const startDelay = Math.random() * 5000; // Random initial delay 0-5 seconds
      
      const timeout = setTimeout(() => {
        const toggleBox = () => {
          setBlinkingBoxes(prev => {
            if (prev.includes(i)) {
              // Box is on, turn it off
              return prev.filter(box => box !== i);
            } else {
              // Box is off, check if we can turn it on
              if (prev.length < maxActiveBoxes) {
                return [...prev, i];
              }
              return prev; // Don't add if max limit reached
            }
          });
          
          // Schedule next toggle with random delay
          const nextDelay = 2500 + Math.random() * 3500; // Random 1.5-5 seconds
          timeouts.push(setTimeout(toggleBox, nextDelay));
        };
        
        toggleBox(); // Start the cycle
      }, startDelay);
      
      timeouts.push(timeout);
    }

    return () => {
      timeouts.forEach(timeout => clearTimeout(timeout));
    };
  }, []);

  return (
    <>
      <style>{`
        .grid-container {
          display: grid;
          grid-template-columns: repeat(30, minmax(75px, 1fr));
          grid-template-rows: repeat(12, 70px);
          grid-auto-rows: 70px;
          justify-content: center;
          gap: 0;
          height: min-content;
          padding: 0;
          position: relative;
          overflow: hidden;
        }

        .grid-box {
          border: 1px solid rgba(16, 185, 129, 0.15);
          box-sizing: border-box;
          transform-origin: 50% 50% 0px;
          opacity: 1;
          transition: all 1s ease-in-out;
        }

        .grid-box.blink-active {
          background: rgba(16, 185, 129, 0.2);
          border-color: rgba(16, 185, 129, 0.5);
          box-shadow: 0 0 20px rgba(16, 185, 129, 0.3);
          opacity: 1;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(60px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 1.2s ease-out forwards;
        }

        .animate-delay-100 {
          animation-delay: 0.15s;
          opacity: 0;
        }

        .animate-delay-200 {
          animation-delay: 0.3s;
          opacity: 0;
        }

        .animate-delay-300 {
          animation-delay: 0.45s;
          opacity: 0;
        }

        .animate-delay-400 {
          animation-delay: 0.6s;
          opacity: 0;
        }
      `}</style>
      <div className="relative w-full min-h-screen bg-[#0a0e0d] flex flex-col items-center justify-center py-20 overflow-hidden">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
          <div className="grid-container absolute inset-0 opacity-40">
            {Array.from({ length: 360 }).map((_, i) => (
              <div 
                key={i} 
                className={`grid-box ${blinkingBoxes.includes(i) ? 'blink-active' : ''}`}
              ></div>
            ))}
          </div>

          {/* Radial Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-radial from-transparent via-[#0a0e0d]/50 to-[#0a0e0d]"></div>
        </div>

        {/* Content */}
        <div className="w-full relative z-10 px-4 sm:px-6 lg:px-8">
          {/* Top Badge */}
          <div className="flex justify-center mb-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 sm:px-5 py-2.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 backdrop-blur-sm">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse shrink-0"></div>
              <span className="text-[10px] sm:text-xs md:text-sm text-emerald-400 font-medium tracking-wider whitespace-nowrap overflow-hidden text-ellipsis">
                BLOCKCHAIN-FIRST • AI-POWERED • 100% DECENTRALIZED
              </span>
            </div>
          </div>

          {/* Main Logo/Title */}
          <div className="text-center mb-8 animate-fade-in-up animate-delay-100">
            <img
              src="/brand/NOWAA.png"
              alt="NOWA Logo"
              className="w-[260px] sm:w-[360px] lg:w-[480px] mx-auto mb-6 object-contain"
            />

            <div className="w-32 h-1 bg-emerald-400 mx-auto mb-8"></div>
          </div>

          {/* Subtitle */}
          <div className="text-center mb-8 animate-fade-in-up animate-delay-200">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl text-emerald-400 font-bold mb-6">
             Trade smarter On-chain
            </h2>
            <p className="text-base sm:text-lg text-gray-300 max-w-4xl mx-auto leading-relaxed px-4">
             NOWA gives you the power to trade with up to 10x leverage, straight from your wallet. No exchanges. No middlemen
            </p>
          </div>

          {/* Feature Tags */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 text-xs sm:text-sm text-emerald-400 font-medium px-4 animate-fade-in-up animate-delay-300">
            <span>Built on BSC</span>
            <span className="hidden sm:inline">•</span>
            <span>2x–10x Leverage</span>
            <span className="hidden sm:inline">•</span>
            <span>Non-Custodial</span>
            <span className="hidden sm:inline">•</span>
            <span>AI-Powered Future</span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-20 px-4 animate-fade-in-up animate-delay-400">
            {/* Launch DAPP Button */}
            <button className="group bg-[#00D58D] hover:bg-emerald-400 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_12px_rgba(16,185,129,0.6)]">
              <span className="text-lg group-hover:scale-105 transition-transform duration-300 flex items-center gap-2 cursor-pointer">
                <Rocket size={20} className="text-white" /> LAUNCH DAPPs
              </span>
            </button>

            {/* Read Litepaper Button */}
            <button className="border border-emerald-500 text-emerald-400 hover:bg-emerald-500/10 font-semibold px-8 py-3 rounded-full transition-all duration-300 cursor-pointer">
              Read Litepaper
            </button>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto px-2 sm:px-4">
            {/* Card 1 - Non-Custodial */}
            <div className="relative group animate-fade-in-up animate-delay-100">
              <div className="relative bg-radial-[at_5%_5%] from-[#00422C] to-[#000D09] to-25% border border-emerald-500/30 rounded-3xl p-8 sm:p-12 hover:border-emerald-500/50 transition-all duration-300">
                <div className="flex justify-center mb-8">
                  <svg
                    className="w-16 h-16 text-emerald-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <h3 className="framer-text text-xl font-bold text-center text-white mb-3">
                  Non-Custodial
                </h3>
                <p className="framer-text text-gray-400 text-center text-sm">
                 Your funds stay in your wallet.<br/>
                 Smart contracts do everything else.
                </p>
              </div>
            </div>

            {/* Card 2 - 10× Leverage */}
            <div className="relative group animate-fade-in-up animate-delay-200">
              <div className="relative bg-radial-[at_5%_5%] from-[#00422C] to-[#000D09] to-25% border border-emerald-500/30 rounded-3xl p-8 sm:p-12 hover:border-emerald-500/50 transition-all duration-300">
                <div className="flex justify-center mb-8">
                  <svg
                    className="w-16 h-16 text-emerald-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                    />
                  </svg>
                </div>
                <h3 className="framer-text text-xl font-bold text-center text-white mb-3">
                 Up to 10× Leverage
                </h3>
                <p className="framer-text text-gray-400 text-center text-sm">
                  Multiply your buying power <br/>
                  through subscription tiers.
                </p>
              </div>
            </div>

            {/* Card 3 - AI-Powered */}
            <div className="relative group animate-fade-in-up animate-delay-300">
              <div className="relative bg-radial-[at_5%_5%] from-[#00422C] to-[#000D09] to-25% border border-emerald-500/30 rounded-3xl p-8 sm:p-12 hover:border-emerald-500/50 transition-all duration-300">
                <div className="flex justify-center mb-8">
                  <svg
                    className="w-16 h-16 text-emerald-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h3 className="framer-text text-xl font-bold text-center text-white mb-3">
                  AI-Powered
                </h3>
                <p className="framer-text text-gray-400 text-center text-sm">
                 Future updates bring real-time signals
                 and prediction models.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HeroSection;