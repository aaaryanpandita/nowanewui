"use client";
import { IconRocket } from "@tabler/icons-react";

const HeroSection = () => {
  return (
    <>
      <div className="relative w-full min-h-screen bg-[#0a0e0d] flex flex-col items-center justify-center py-20 overflow-hidden ">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
          {/* Grid Pattern with Animation */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute inset-0 grid-background"></div>
          </div>

          {/* Radial Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/80"></div>
        </div>

        {/* Content */}
        <div className="w-full relative z-10 px-4 sm:px-6 lg:px-8">
          {/* Top Badge */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 sm:px-5 py-2.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 backdrop-blur-sm">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse flex-shrink-0"></div>
              <span className="text-[10px] sm:text-xs md:text-sm text-emerald-400 font-medium tracking-wider whitespace-nowrap overflow-hidden text-ellipsis">
                BLOCKCHAIN-FIRST • AI-POWERED • 100% DECENTRALIZED
              </span>
            </div>
          </div>

          {/* Main Logo/Title */}
          <div className="text-center mb-8">
            <img
              src="/brand/NOWAA.png"
              alt="NOWA Logo"
              className="w-[260px] sm:w-[360px] lg:w-[480px] mx-auto mb-6 object-contain"
            />

            <div className="w-32 h-1 bg-emerald-400 mx-auto mb-8"></div>
          </div>

          {/* Subtitle */}
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl text-emerald-400 font-bold mb-6">
              DeFi Leverage Meets AI
            </h2>
            <p className="text-base sm:text-lg text-gray-300 max-w-4xl mx-auto leading-relaxed px-4 ">
              The world's first hybrid protocol combining AI prediction models
              with smart-contract-based leveraged trading. Trade with up to 10x
              decentralized leverage, backed by transparent on-chain logic and
              zero custodial risk.
            </p>
          </div>

          {/* Feature Tags */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 text-xs sm:text-sm text-emerald-400 font-medium px-4">
            <span>BINANCE SMART CHAIN</span>
            <span className="hidden sm:inline">•</span>
            <span>NON-CUSTODIAL</span>
            <span className="hidden sm:inline">•</span>
            <span>FULLY TRANSPARENT</span>
            <span className="hidden sm:inline">•</span>
            <span>AI-ASSISTED SIGNALS</span>
          </div>

          {/* CTA Buttons */}
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-20 px-4">
            {/* Launch DAPP Button */}
            <button className="group bg-[#00D58D] hover:bg-emerald-400 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_12px_rgba(16,185,129,0.6)]">
              <span className="text-lg group-hover:scale-105 transition-transform duration-300 flex items-center gap-2">
                <IconRocket size={20} className="text-white" /> LAUNCH DAPPs
              </span>
            </button>

            {/* Read Litepaper Button */}
            <button className="border border-emerald-500 text-emerald-400 hover:bg-emerald-500/10 font-semibold px-8 py-3 rounded-full transition-all duration-300">
              Read Litepaper
            </button>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto px-2 sm:px-4">
            {/* Card 1 - Non-Custodial */}
            <div className="relative group">
              {/* Outer Blur Layer */}

              {/* Inner Card */}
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
                <h3 className="text-xl font-bold text-center text-white mb-3">
                  Non-Custodial
                </h3>
                <p className="text-gray-400 text-center text-sm">
                  Smart contracts hold your funds
                </p>
              </div>
            </div>

            {/* Card 2 - 10× Leverage */}
            <div className="relative group">
              {/* Inner Card */}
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
                <h3 className="text-xl font-bold text-center text-white mb-3">
                  10× Leverage
                </h3>
                <p className="text-gray-400 text-center text-sm">
                  Subscription-based tiers
                </p>
              </div>
            </div>

            {/* Card 3 - AI-Powered */}
            <div className="relative group">
              {/* Outer Blur Layer */}
              {/* Inner Card */}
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
                <h3 className="text-xl font-bold text-center text-white mb-3">
                  AI-Powered
                </h3>
                <p className="text-gray-400 text-center text-sm">
                  Real-time market signals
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
