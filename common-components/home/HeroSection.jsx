"use client";
import React from "react";

const HeroSection = () => {
  return (
    <>
      <style>{`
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
      <div className="relative w-full min-h-screen bg-black flex flex-col items-center justify-center py-20 overflow-hidden">
        {/* Static Grid Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none opacity-20">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
              linear-gradient(rgba(16, 185, 129, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(16, 185, 129, 0.1) 1px, transparent 1px)
            `,
              backgroundSize: "80px 80px",
            }}
          ></div>
        </div>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black/80"></div>

        {/* Content */}
        <div className="w-full relative z-10 px-4 sm:px-6 lg:px-8">
          {/* Top Badge */}
          <div className="mx-auto flex w-full justify-center mb-12">
            <div
              className="relative inline-flex items-center justify-center rounded-full p-[1.5px]"
              style={{
                background:
                  "linear-gradient(to left, #00FFA9, rgba(0, 255, 169, 0.5), rgba(0, 255, 169, 0.2), rgba(0, 255, 169, 0.1))",
              }}
            >
              <div className="px-8 py-2 rounded-full bg-gray-900">
                <span className="text-lg text-white font-normal tracking-wide">
                  Smart AI. Smarter Leverage.
                </span>
              </div>
            </div>
          </div>

          {/* Main Title */}
          <div className="text-center mb-8 animate-fade-in-up animate-delay-200">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white font-bold mb-2 leading-tight">
              AI-Powered Decentralized
            </h1>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white font-bold mb-8 leading-tight">
              Leverage Trading
            </h1>
          </div>

          {/* Subtitle */}
          <div className="text-center mb-12 animate-fade-in-up animate-delay-300">
            <p className="text-base sm:text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed px-4">
              The world's first AI-powered hybrid trading protocol
            </p>
            <p className="text-base sm:text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed px-4">
              decentralized, transparent and up to 10× leverage
            </p>
          </div>

          {/* CTA Button */}
          <div className="flex justify-center mb-20 px-4 animate-fade-in-up animate-delay-400">
            <div
              className="relative inline-flex items-center justify-center rounded-full p-[1.5px] cursor-pointer"
              style={{
                background:
                  "linear-gradient(to left, #00FFA9, rgba(0,255,169,0.5), rgba(0,255,169,0.2), rgba(0,255,169,0.1))",
              }}
              onClick={() => console.log("Litepaper clicked")} // optional
            >
              <div className="flex items-center gap-2 px-8 py-2 rounded-full bg-gray-900">
                <span className="text-lg text-white font-normal tracking-wide">
                  Read Litepaper
                </span>

                {/* Icon (kept same) */}
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Feature Cards */}
       {/* Feature Cards */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">

  {/* Card 1 */}
  <div className="flex items-center gap-4 bg-[#000D09] border border-white/10 rounded-2xl px-6 py-5 transition-all duration-300 hover:border-emerald-500/40 hover:shadow-[0_0_20px_rgba(0,255,169,0.15)] animate-fade-in-up animate-delay-100">
    <div className="flex items-center justify-center w-14 h-14 ">
      <svg
        className="w-8 h-8 text-[#00FFA9]"  
        fill="none"
        stroke="currentColor"
        viewBox="0 0 30 30"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    </div>
    <div>
      <h3 className="text-white font-semibold mb-1 text-lg">Non-Custodial</h3>
      <p className="text-gray-400 text-sm">Smart contracts hold your funds</p>
    </div>
  </div>

  {/* Card 2 */}
  <div className="flex items-center gap-4 bg-[#000D09] border border-white/10 rounded-2xl px-6 py-5 transition-all duration-300 hover:border-emerald-500/40 hover:shadow-[0_0_20px_rgba(0,255,169,0.15)] animate-fade-in-up animate-delay-200">
    <div className="flex items-center justify-center w-14 h-14 ">
      <svg
        className="w-8 h-8 text-[#00FFA9]"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 30 30"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
        />
      </svg>
    </div>
    <div>
      <h3 className="text-white font-semibold mb-1 text-lg">10× Leverage</h3>
      <p className="text-gray-400 text-sm">Subscription-based tiers</p>
    </div>
  </div>

  {/* Card 3 */}
  <div className="flex items-center gap-4 bg-[#000D09] border border-white/10 rounded-2xl px-6 py-5 transition-all duration-300 hover:border-emerald-500/40 hover:shadow-[0_0_20px_rgba(0,255,169,0.15)] animate-fade-in-up animate-delay-300">
    <div className="flex items-center justify-center w-14 h-14 ">
      <svg
        className="w-8 h-8 text-[#00FFA9]"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 30 30"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    </div>
    <div>
      <h3 className="text-white font-semibold mb-1 text-lg">AI-Powered</h3>
      <p className="text-gray-400 text-sm">Real-time market signals</p>
    </div>
  </div>

</div>

        </div>
      </div>
    </>
  );
};

export default HeroSection;
