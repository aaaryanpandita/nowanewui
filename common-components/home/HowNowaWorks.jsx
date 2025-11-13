"use client";

import { useEffect, useRef, useState } from 'react';

export default function HowNowaWorks() {
  const [visibleCards, setVisibleCards] = useState([]);
  const cardsRef = useRef([]);
  const bottomBoxRef = useRef(null);
  const [isBottomVisible, setIsBottomVisible] = useState(false);

  const steps = [
    {
      id: "01",
      title: "Connect Wallet",
      subtitle: "Access NOWA on BSC and keep full custody of your funds.",
      step: "Step 1 of 6",
      icon: "/icons/wallet.png",
    },
    {
      id: "02",
      title: "Choose Your Plan",
      subtitle: "Select a subscription tier and set your leverage level.",
      step: "Step 2 of 6",
      icon: "/icons/tick.png",
    },
    {
      id: "03",
      title: "Activate Subscription",
      subtitle: "Pay once and unlock leverage for the next 12 months.",
      step: "Step 3 of 6",
      icon: "/icons/dollar.png",
    },
    {
      id: "04",
      title: "Start a Position",
      subtitle: "Pick the asset you want to trade and open your leveraged position.",
      step: "Step 4 of 6",
      icon: "/icons/uptrend.png",
    },
    {
      id: "05",
      title: "Smart-Contract Execution",
      subtitle: "Your funds are locked on-chain and PnL updates in real time.",
      step: "Step 5 of 6",
      icon: "/icons/secure.png",
    },
    {
      id: "06",
      title: "Close Anytime",
      subtitle: "Exit whenever you want with instant, on-chain settlement.",
      step: "Step 6 of 6",
      icon: "/icons/trend.png",
    }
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
          setIsBottomVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.3 }
    );

    if (bottomBoxRef.current) {
      observer.observe(bottomBoxRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="w-full bg-[#050E0A] text-white py-20 flex flex-col items-center px-4">
      {/* Badge */}
      <div className="mb-4 px-4 py-1 rounded-full border border-[#00FFA2]/40 text-[#00FFA2] text-xs flex items-center gap-1 bg-[#0B1A14]/40">
        <div className="w-4 h-4 rounded-full bg-[#00FFA2]/20 flex items-center justify-center">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="#00FFA2">
            <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
          </svg>
        </div>
        THE TRADING FLOW
      </div>

      {/* Heading */}
      <h2 className="text-4xl md:text-5xl font-extrabold text-center">
        How <span className="text-[#00FFA2]">NOWA</span> Works
      </h2>
      <p className="text-gray-300 mt-3 text-center max-w-xl text-sm md:text-base">
        A simple, transparent way to trade with leverage — powered by smart contracts, not middlemen.
      </p>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-12 max-w-6xl w-full">
        {steps.map((step, index) => (
          <div
            key={index}
            ref={(el) => (cardsRef.current[index] = el)}
            className={`relative border border-[#00FFA2]/30 rounded-[14px] p-6 bg-radial-[at_5%_5%] from-[#00422C] to-[#000D09] to-25% backdrop-blur-sm transition-all duration-700 ${
              visibleCards.includes(index)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
            style={{ 
              boxShadow: "0 0 20px rgba(0,255,162,0.05)",
              transitionDelay: `${index * 0.1}s`
            }}
          >
            {/* Icon */}
            <div className="w-18 h-18  flex items-center justify-center mb-4 ">
              <img
                src={step.icon}
                alt={step.title}
                className=" object-contain"
              />
            </div>

            {/* Big Step Number */}
            <div className="absolute top-4 right-4 text-3xl font-bold text-[#00FFA2]/25">
              {step.id}
            </div>

            {/* Title */}
            <h3 className="text-lg font-semibold mb-1">{step.title}</h3>

            {/* Subtitle */}
            <p className="text-xs text-[#00FFA2]">{step.subtitle}</p>

            {/* Footer Step */}
            <p className="text-[11px] text-gray-400 mt-4">{step.step}</p>
          </div>
        ))}
      </div>

     {/* Bottom Box */}
      <div
        ref={bottomBoxRef}
        className={`mt-8 max-w-6xl w-full border border-[#00FFA2]/25 rounded-[14px] p-6 bg-radial-[at_5%_5%] from-[#00422C] to-[#03100C] to-25% flex items-start gap-4 transition-all duration-1000 ${
          isBottomVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
        style={{ boxShadow: "0 0 20px rgba(0,255,162,0.05)" }}
      >
        {/* Icon */}
        <div className="w-18 h-18 flex items-center justify-center ">
          <img
            src="/icons/secure.png"
            alt="Secure"
            className="object-contain"
          />
        </div>

        {/* Content */}
        <div className="flex-1">
          <h3 className="font-semibold text-white text-lg mb-2">
            100% Non-Custodial Architecture
          </h3>
          <p className="text-gray-300 text-sm mb-4">
            Your funds never leave the smart contract. Every trade, liquidation
            event, and settlement is executed on-chain with full transparency.
          </p>

          <div className="flex flex-wrap gap-2">
            {[
              "Smart Contract Secured",
              "Transparent Liquidation",
              "Zero Middlemen",
            ].map((item, i) => (
              <span
                key={i}
                className="text-xs px-3 py-1 rounded-full border border-[#00FFA2]/30 text-[#00FFA2] bg-[#00FFA2]/10"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}