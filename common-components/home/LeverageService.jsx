"use client";

import { useEffect, useRef, useState } from 'react';

export default function LeverageService() {
  const [visibleCards, setVisibleCards] = useState([]);
  const cardsRef = useRef([]);
  const exampleBoxRef = useRef(null);
  const [isExampleVisible, setIsExampleVisible] = useState(false);

  const plans = [
    {
      name: "Starter",
      badge: "Basic",
      subtitle: "Entry-level trading",
      leverage: "2x",
      leverageText: "Maximum leverage",
      amount: "0.1 BNB",
      period: "/per year",
      popular: false,
    },
    {
      name: "Standard",
      badge: "Most Popular",
      subtitle: "Most popular choice",
      leverage: "5x",
      leverageText: "Maximum leverage",
      amount: "0.5 BNB",
      period: "/per year",
      popular: true,
    },
    {
      name: "Pro",
      badge: "⭐",
      subtitle: "Maximum leverage access",
      leverage: "10x",
      leverageText: "Maximum leverage",
      amount: "1 BNB",
      period: "/per year",
      popular: false,
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = cardsRef.current.indexOf(entry.target);
            if (index !== -1 && !visibleCards.includes(index)) {
              setVisibleCards((prev) => [...prev, index]);
            }
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, [visibleCards]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsExampleVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.3 }
    );

    if (exampleBoxRef.current) {
      observer.observe(exampleBoxRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto ">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 border border-emerald-500/40 rounded-full px-4 py-2 mb-6">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-emerald-500 text-xs font-semibold tracking-wide">
              SUBSCRIPTION MODEL
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
            Leverage as a <span className="text-emerald-400">Service</span>
          </h1>

          <p className="text-gray-400 text-base md:text-lg mb-8 max-w-2xl mx-auto">
            Unlock decentralized leverage with a one-time yearly subscription
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
            <button className="bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 text-emerald-400 font-semibold px-6 py-2.5 rounded-lg transition-all text-sm">
              1-Year Validity
            </button>
            <button className="bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 text-emerald-400 font-semibold px-6 py-2.5 rounded-lg transition-all text-sm">
              No Recurring Charges
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
          {plans.map((plan, index) => (
            <div
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
              className={`
        bg-radial-[at_5%_5%] from-[#00422C] to-[#000D09] to-25%
         rounded-2xl p-6 border border-emerald-500/25
        flex flex-col justify-between
        backdrop-blur-sm transition-all duration-700
        h-auto md:h-[440px] 
        relative overflow-hidden
        ${
          visibleCards.includes(index)
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-8'
        }
      `}
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              {/* Bottom Dark Border Glow */}
              <div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-black/50 to-transparent pointer-events-none"></div>

              {/* Header */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold">{plan.name}</h3>
                  <span
                    className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                      plan.popular
                        ? "bg-emerald-500 text-black"
                        : "bg-gray-800/80 text-gray-400"
                    }`}
                  >
                    {plan.badge}
                  </span>
                </div>

                <p className="text-gray-500 text-xs mb-8">{plan.subtitle}</p>
              </div>
              <div className="w-full h-px bg-emerald-500/20 mb-4"></div>

              {/* Leverage */}
              <div className="text-center mb-10">
                <div className="text-6xl font-bold mb-2">{plan.leverage}</div>
                <div className="text-gray-500 text-xs">{plan.leverageText}</div>
              </div>

              {/* Price */}
              <div className="text-center mb-6">
                <div className="text-2xl font-bold">
                  {plan.amount}
                  <span className="text-gray-500 text-xs font-normal ml-2">
                    {plan.period}
                  </span>
                </div>
              </div>

              {/* CTA Button */}
              <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-black font-bold py-2.5 rounded-lg transition-all shadow-lg shadow-emerald-500/30 text-sm mt-auto cursor-pointer">
                Get Started
              </button>
            </div>
          ))}
        </div>

        {/* Example Trade Scenario */}
        <div 
          ref={exampleBoxRef}
          className={`bg-radial-[at_5%_5%] from-[#00FFA91A] to-[#00FFA91A] to-10% border border-gray-800/50 rounded-2xl p-6 md:p-8 backdrop-blur-sm transition-all duration-1000 ${
            isExampleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <h2 className="text-xl md:text-2xl font-bold mb-6">
            Example Trade Scenario
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6">
            <div className="bg-gray-950 border border-gray-600/50 rounded-lg p-4">
              <div className="text-gray-500 text-xs mb-2 font-semibold">
                DEPOSIT
              </div>
              <div className="text-2xl md:text-3xl font-bold text-emerald-400 mb-1">
                500
              </div>
              <div className="text-gray-500 text-xs">USDT</div>
            </div>

            <div className="bg-gray-950 border border-gray-600/50 rounded-lg p-4">
              <div className="text-gray-500 text-xs mb-2 font-semibold">
                TIER
              </div>
              <div className="text-2xl md:text-3xl font-bold text-emerald-400 mb-1">
                Starter
              </div>
              <div className="text-gray-500 text-xs">2× Leverage</div>
            </div>

            <div className="bg-gray-950 border border-gray-600/50 rounded-lg p-4">
              <div className="text-gray-500 text-xs mb-2 font-semibold">
                CAPACITY
              </div>
              <div className="text-2xl md:text-3xl font-bold text-emerald-400 mb-1">
                1,000
              </div>
              <div className="text-gray-500 text-xs">USDT to trade</div>
            </div>

            <div className="bg-gray-950 border border-gray-600/50 rounded-lg p-4">
              <div className="text-gray-500 text-xs mb-2 font-semibold">
                SETTLEMENT
              </div>
              <div className="text-2xl md:text-3xl font-bold text-emerald-400 mb-1">
                Instant
              </div>
              <div className="text-gray-500 text-xs">On-chain exit</div>
            </div>
          </div>

          {/* Features */}
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                <svg
                  className="w-2.5 h-2.5 text-black"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={4}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <span className="text-gray-300 text-sm">
                Live P/L updates tracked by smart contract
              </span>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                <svg
                  className="w-2.5 h-2.5 text-black"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={4}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <span className="text-gray-300 text-sm">
                Exit anytime for instant settlement
              </span>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                <svg
                  className="w-2.5 h-2.5 text-black"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={4}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <span className="text-gray-300 text-sm">
                All calculations performed fully on-chain
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}