//new

import React, { useEffect, useRef, useState } from 'react';
import { Zap, ArrowRight } from 'lucide-react';


export default function TradingCTASection() {
  const [visibleCards, setVisibleCards] = useState([]);
  const cardsRef = useRef([]);
  const bannerRef = useRef(null);
  const [isBannerVisible, setIsBannerVisible] = useState(false);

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
          setIsBannerVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.3 }
    );

    if (bannerRef.current) {
      observer.observe(bannerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Top CTA Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {/* Left Card - Bright Green */}
          <div 
            ref={(el) => (cardsRef.current[0] = el)}
            className={`bg-emerald-400 rounded-3xl p-8 relative overflow-hidden transition-all duration-700 ${
              visibleCards.includes(0)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Icon */}
            <div className="bg-emerald-600 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
              <Zap className="w-6 h-6 text-black" />
            </div>
            
            {/* Content */}
            <h2 className="text-2xl font-bold text-black mb-3">
              Start Trading Smarter
            </h2>
            <p className="text-emerald-900 mb-6 text-xs leading-relaxed">
              Connect your wallet. Activate leverage. Trade on-chain securely.
            </p>
            
            {/* Button */}
            <button className="bg-black text-emerald-400 px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-gray-900 transition-colors cursor-pointer">
              Launch NOWA DApp
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right Card - Dark Green */}
          <div 
            ref={(el) => (cardsRef.current[1] = el)}
            className={`rounded-3xl p-8 relative overflow-hidden border border-emerald-500/30 transition-all duration-700 ${
              visibleCards.includes(1)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
            style={{
              background: 'radial-gradient(circle at 10% 10%, rgba(0, 100, 60, 0.3) 0%, rgba(0, 20, 15, 0.8) 40%, #000 100%)',
              transitionDelay: '0.15s'
            }}
          >
            {/* Icon */}
            <div className="bg-emerald-900/50 w-12 h-12 rounded-xl flex items-center justify-center mb-6 border border-emerald-500/30">
              <Zap className="w-6 h-6 text-emerald-400" />
            </div>
            
            {/* Content */}
            <h2 className="text-2xl font-bold text-white mb-3">
              Get Exclusive Access
            </h2>
            <p className="text-gray-400 mb-6 text-xs leading-relaxed">
              Early adopters receive free leverage tier & discounted fees
            </p>
            
            {/* Button */}
            <button className="bg-emerald-400 text-black px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-emerald-300 transition-colors cursor-pointer">
              Join the Token Sale
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Banner */}
        <div 
          ref={bannerRef}
          className={`bg-[#FFFFFF0D] rounded-3xl p-12 text-center border border-gray-800 transition-all duration-1000 ${
            isBannerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          {/* Heading */}
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Ready to revolutionize your trading?
          </h2>
          <p className="text-gray-400 mb-10 max-w-3xl mx-auto text-sm">
            Join thousands of traders who choose transparency, security, and AI-powered insights
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-emerald-400 mb-2">
                10x
              </div>
              <div className="text-gray-500 text-xs">
                Max Leverage
              </div>
            </div>
            
            <div>
              <div className="text-3xl md:text-4xl font-bold text-emerald-400 mb-2">
                100%
              </div>
              <div className="text-gray-500 text-xs">
                Non-Custodial
              </div>
            </div>
            
            <div>
              <div className="text-3xl md:text-4xl font-bold text-emerald-400 mb-2">
                24/7
              </div>
              <div className="text-gray-500 text-xs">
                Trading Access
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}