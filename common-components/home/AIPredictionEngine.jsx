import React, { useEffect, useRef, useState } from 'react';
import { TrendingUp, Activity, Signal, Database, Target, Shield, Zap } from 'lucide-react';

export default function AIPredictionEngine() {
  const [visibleCards, setVisibleCards] = useState([]);
  const cardsRef = useRef([]);
  const enhancementBoxRef = useRef(null);
  const [isEnhancementVisible, setIsEnhancementVisible] = useState(false);

  const features = [
    {
      icon: TrendingUp,
      title: "Smart trend predictions",
      description: "AI-powered forecasting",
      gradient: "from-emerald-500 to-teal-500"
    },
    {
      icon: Activity,
      title: "Smart volatility indicators",
      description: "Real-time risk assessment",
      gradient: "from-emerald-500 to-teal-500"
    },
    {
      icon: Signal,
      title: "Buy/sell signal engine",
      description: "Automated trading signals",
      gradient: "from-emerald-500 to-teal-500"
    },
    {
      icon: Database,
      title: "Data fusion analytics",
      description: "On-chain + off-chain insights",
      gradient: "from-emerald-500 to-teal-500"
    },
    {
      icon: Target,
      title: "Precision guidance",
      description: "Optimal entry/exit points",
      gradient: "from-emerald-500 to-teal-500"
    },
    {
      icon: Shield,
      title: "Risk scoring",
      description: "AI model evaluation",
      gradient: "from-emerald-500 to-teal-500"
    }
  ];

  const enhancements = [
    "Machine-Learning Models",
    "Real-time Analysis",
    "Predictive Analytics"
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
          setIsEnhancementVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.3 }
    );

    if (enhancementBoxRef.current) {
      observer.observe(enhancementBoxRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-8 md:p-12 flex items-center justify-center">
      <div className="max-w-6xl w-full">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-4 py-2 mb-8">
            <Zap className="w-4 h-4 text-emerald-400" />
            <span className="text-emerald-400 text-sm font-medium">Coming in Phase 2</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            AI Prediction <span className="text-emerald-400">Engine</span>
          </h1>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            When AI layer activates, users will gain powerful market intelligence tools
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                ref={(el) => (cardsRef.current[index] = el)}
                className={`bg-[#FFFFFF0D] border border-white/10 rounded-2xl p-8 hover:border-emerald-400/50 transition-all duration-700 group ${
                  visibleCards.includes(index)
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col gap-4">
                  <div className={`bg-emerald-500 ${feature.gradient} rounded-xl p-3 w-fit group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-2">{feature.title}</h3>
                    <p className="text-gray-500 text-sm">{feature.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Optional Enhancement Section */}
        <div 
          ref={enhancementBoxRef}
          className={`bg-radial-[at_10%_10%] from-[#00FFA91A] to-[#00CC871A] to-10% border border-emerald-500/30 rounded-2xl p-8 transition-all duration-1000 ${
            isEnhancementVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <div className="flex flex-col md:flex-row items-start gap-6">
            <div className="bg-emerald-500 to-teal-500 rounded-xl p-4 shrink-0">
              <Zap className="w-7 h-7 text-white" />
            </div>
            
            <div className="flex-1">
              <h3 className="text-white font-bold text-xl mb-3">Optional AI Enhancement</h3>
              <p className="text-gray-300 text-base mb-5 leading-relaxed">
                Supercharge your trading edge. Get intelligent insights without sacrificing decentralization.
              </p>
              
              <div className="flex flex-wrap gap-3">
                {enhancements.map((enhancement, index) => (
                  <span
                    key={index}
                    className="bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-sm font-medium px-5 py-2.5 rounded-full"
                  >
                    {enhancement}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}