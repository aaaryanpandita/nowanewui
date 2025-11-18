"use client";

import React, { useState, useEffect, useRef } from "react";

function AnimatedCounter({ end, suffix = "", duration = 2000 }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    let startTime;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - percentage, 4);
      const current = Math.floor(easeOutQuart * end);

      setCount(current);

      if (percentage < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [isVisible, end, duration]);

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-bold mb-2 bg-linear-to-r from-white to-gray-300 bg-clip-text text-transparent">
      {count}{suffix}
    </div>
  );
}

export default function AITradingHero() {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Background Image (RAW, NO BLUR, NO OPACITY) */}
      <div
        className="absolute inset-0 bg-no-repeat bg-center bg-cover z-0"
        style={{
          backgroundImage: "url('/main/Blur_mask-group.png')",
        }}
      />

      {/* Your Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 py-20">
        {/* Icon */}
        <div className="pt-25 mb-10 flex justify-center">
          <div className="relative w-16 h-16 flex items-center justify-center">
            <img
              src="/main/circle.png"
              alt="circle"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-6 max-w-3xl">
          Ready to Start Smarter
          <br />
          Trading with AI?
        </h1>

        {/* Description */}
        <p className="text-gray-400 text-center max-w-2xl mb-8 text-sm md:text-base leading-relaxed">
          With real-time predictions, soft-leverage optimization, and automated
          <br className="hidden md:block" />
          protection NOWA lets you trade confidently, even in volatile markets.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4 justify-center mb-20">
          <button
            className="relative px-8 py-3 rounded-xl font-medium text-white
             bg-[#00FFA933] 
             border border-[#00E5FF]
             shadow-[inset_0_0_1px_#FFFFFF40,inset_0_0_24px_#FFFFFF25,0_0_15px_#00E5FF55]
             backdrop-blur-[2px]
             transition-all duration-300 hover:bg-emerald-500 hover:text-black"
          >
            Get Started For Free
          </button>

          <button className="px-6 py-3 bg-[#0A0A0A] text-white rounded-lg font-medium hover:bg-emerald-500 hover:text-black transition-all duration-300 border border-[#FFF4F42E]/18">
            Explore NOWA
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-6xl">
          {/* Stats card 1 */}
          <div className="bg-[#020202] border border-white/10 rounded-xl p-8 text-center hover:border-gray-700 transition-all duration-300 min-h-60 w-[280px] flex flex-col justify-center mx-auto">
            <AnimatedCounter end={50} suffix="+" />
            <div className="text-gray-400 text-sm">AI-monitored tokens</div>
          </div>

          {/* Stats card 2 */}
          <div className="bg-[#020202] border border-white/10 rounded-xl p-8 text-center hover:border-gray-700 transition-all duration-300 min-h-60 w-[280px] flex flex-col justify-center mx-auto">
            <AnimatedCounter end={10} suffix="k+" duration={2500} />
            <div className="text-gray-400 text-sm">Active members</div>
          </div>

          {/* Stats card 3 */}
          <div className="bg-[#020202] border border-white/10 rounded-xl p-8 text-center hover:border-gray-700 transition-all duration-300 min-h-60 w-[280px] flex flex-col justify-center mx-auto">
            <AnimatedCounter end={90} suffix="%" duration={2200} />
            <div className="text-gray-400 text-sm">User safety improvement</div>
          </div>

          {/* Stats card 4 */}
          <div className="bg-[#020202] border border-white/10 rounded-xl p-8 text-center hover:border-gray-700 transition-all duration-300 min-h-60 w-[280px] flex flex-col justify-center mx-auto">
            <AnimatedCounter end={100} suffix="+" duration={2300} />
            <div className="text-gray-400 text-sm">
              Signals analyzed per minute
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}