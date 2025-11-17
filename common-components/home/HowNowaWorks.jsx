"use client";
import { Activity, PieChart, Command, TrendingUp, Shield, Clock } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function StrvyeBenefits() {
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

  const benefits = [
    {
      icon: Activity,
      title: "Connect Your Wallet",
      description:
        "Instantly link your Web3 wallet to start trading — no deposits, no sign-ups.",
      delay: "0ms",
    },
    {
      icon: PieChart,
      title: "Choose Soft-Leverage",
      description:
        "Select 2×, 5×, or 10× soft-leverage for controlled exposure without liquidation.",
      delay: "100ms",
    },
    {
      icon: Command,
      title: "AI Market Analysis",
      description:
        "NOWA's AI scans market trends, volatility, signals, and price actions in real time.",
      delay: "200ms",
    },
    {
      icon: TrendingUp,
      title: "Automated Positioning",
      description:
        "Your leveraged position is opened and auto-adjusted based on AI-driven insights.",
      delay: "300ms",
    },
    {
      icon: Shield,
      title: "Smart Risk Protection",
      description:
        "AI dynamically reduces exposure during volatility to prevent wipe-outs.",
      delay: "400ms",
    },
    {
      icon: Clock,
      title: "Withdraw Anytime",
      description:
        "Stay fully non-custodial — withdraw profits instantly with zero delays.",
      delay: "500ms",
    },
  ];

  return (
    <section className="w-full bg-black text-white py-16 md:py-24 px-4 flex flex-col items-center overflow-hidden">
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-scale-in {
          animation: scaleIn 0.6s ease-out forwards;
        }

        .card-hidden {
          opacity: 0;
          transform: translateY(40px);
        }

        .radial-bg {
          background: radial-gradient(
            circle at top center,
            rgba(0, 255, 178, 0.03) 0%,
            transparent 70%
          );
        }
      `}</style>

      <div ref={sectionRef} className="w-full max-w-7xl radial-bg">
        {/* Badge */}
        <div
          className={`mb-6 text-center ${
            isVisible ? "animate-fade-in-up" : "card-hidden"
          }`}
        >
          <span className="text-gray-400 text-xs sm:text-sm tracking-wider uppercase">
            Benefits
          </span>
        </div>

        {/* Heading */}
        <div
          className={`text-center mb-4 ${
            isVisible ? "animate-fade-in-up" : "card-hidden"
          }`}
          style={{ animationDelay: "100ms" }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
            Why Businesses Choose Stryve?
          </h2>
        </div>

        {/* Subtitle */}
        <div
          className={`text-center mb-16 ${
            isVisible ? "animate-fade-in-up" : "card-hidden"
          }`}
          style={{ animationDelay: "200ms" }}
        >
          <p className="text-gray-400 text-sm sm:text-base">
            We're so glad you asked.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className={`group relative bg-[#0a0a0a] border border-gray-800 rounded-2xl p-8 hover:border-[#00ffb2]/30 transition-all duration-300 hover:bg-[#0d0d0d] ${
                  isVisible ? "animate-scale-in" : "card-hidden"
                }`}
                style={{ animationDelay: benefit.delay }}
              >
                {/* Icon */}
                <div className="mb-6 w-12 h-12 rounded-xl bg-[#B8C7D980]/10 flex items-center justify-center group-hover:bg-[#00ffb2]/20 transition-colors duration-300">
                  <Icon className="text-[#FFFFFF]" size={24} />
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-semibold mb-3 text-white">
                  {benefit.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed">
                  {benefit.description}
                </p>

                {/* Hover glow effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#00ffb2]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}