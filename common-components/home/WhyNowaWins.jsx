"use client";
import { Check, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function WhyNowaWins() {
  const tableRef = useRef(null);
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
        threshold: 0.2,
        rootMargin: "0px",
      }
    );

    if (tableRef.current) {
      observer.observe(tableRef.current);
    }

    return () => {
      if (tableRef.current) {
        observer.unobserve(tableRef.current);
      }
    };
  }, []);

  const otherPlatformsFeatures = [
    "Scary liquidation levels",
    "High risk of losing everything",
    "Margin required",
    "No AI risk engine",
    "Sudden unexpected losses",
  ];

  const nowaFeatures = [
    "No liquidation or wipe-outs",
    "AI protects your leverage automatically",
    "Zero margin, zero borrowing",
    "Real-time safety adjustments",
    "Transparent & decentralized",
  ];

  return (
    <section className="w-full bg-black text-white py-16 md:py-24 px-4 flex flex-col items-center">
      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(60px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-up {
          animation: slideUp 0.9s ease-out forwards;
        }
        .table-hidden {
          opacity: 0;
          transform: translateY(60px);
        }
      `}</style>

      {/* Badge */}
      <div className="mb-6 px-4 py-1.5">
        <span className="text-[#888888] text-xs sm:text-sm tracking-wider uppercase">
          WHY NOWA IS BETTER
        </span>
      </div>

      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center">
        Choosing <span className="text-white">NOWA</span> over Others?
      </h2>
      <p className="text-gray-400 mt-4 text-center max-w-2xl text-sm sm:text-base">
        Soft-leverage gives you intelligent exposure instead of dangerous futures.
      </p>

      {/* Comparison Section */}
      <div
        ref={tableRef}
        className={`w-full max-w-6xl mt-12 ${
          isVisible ? "animate-slide-up" : "table-hidden"
        }`}
      >
        {/* Headers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <h3 className="text-xl sm:text-2xl font-semibold text-left">
            Other Platforms
          </h3>
          <h3 className="text-xl sm:text-2xl font-semibold text-left text-[#00ffb2]">
            NOWA
          </h3>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Other Platforms Column */}
          <div className="space-y-5">
            {otherPlatformsFeatures.map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <X className="text-gray-500 flex-shrink-0 mt-0.5" size={20} />
                <span className="text-gray-400 text-sm sm:text-base">
                  {feature}
                </span>
              </div>
            ))}
          </div>

          {/* NOWA Column */}
          <div className="space-y-5">
            {nowaFeatures.map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <Check className="text-[#00ffb2] flex-shrink-0 mt-0.5" size={20} />
                <span className="text-gray-200 text-sm sm:text-base">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}