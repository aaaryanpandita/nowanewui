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
    <section className="w-full bg-black text-white py-12 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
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
      <div className="mb-4 sm:mb-6 px-3 sm:px-4 py-1.5">
        <span className="text-[#888888] text-xs sm:text-sm tracking-wider uppercase">
          WHY NOWA IS BETTER
        </span>
      </div>

      {/* Heading */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center px-4">
        Choosing <span className="text-white">NOWA</span> over Others?
      </h2>
      <p className="text-gray-400 mt-3 sm:mt-4 text-center max-w-2xl text-xs sm:text-sm md:text-base px-4">
        Soft-leverage gives you intelligent exposure instead of dangerous futures.
      </p>

      {/* Comparison Section */}
      <div
        ref={tableRef}
        className={`w-full max-w-6xl mt-8 sm:mt-10 md:mt-12 px-2 sm:px-4 ${
          isVisible ? "animate-slide-up" : "table-hidden"
        }`}
      >
        {/* Mobile Layout (stacked) */}
        <div className="md:hidden space-y-8">
          {/* Other Platforms Section */}
          <div>
            <h3 className="text-lg sm:text-xl font-semibold mb-4 text-left">
              Other Platforms
            </h3>
            <div className="space-y-4">
              {otherPlatformsFeatures.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <X className="text-gray-500 flex-shrink-0 mt-0.5" size={18} />
                  <span className="text-gray-400 text-sm">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* NOWA Section */}
          <div>
            <h3 className="text-lg sm:text-xl font-semibold mb-4 text-left text-[#00ffb2]">
              NOWA
            </h3>
            <div className="space-y-4">
              {nowaFeatures.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check className="text-[#00ffb2] flex-shrink-0 mt-0.5" size={18} />
                  <span className="text-gray-200 text-sm">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop Layout (side-by-side) - unchanged */}
        <div className="hidden md:block">
          {/* Headers */}
          <div className="grid grid-cols-2 gap-8 mb-8">
            <h3 className="text-xl sm:text-2xl font-semibold text-left">
              Other Platforms
            </h3>
            <h3 className="text-xl sm:text-2xl font-semibold text-left text-[#00ffb2]">
              NOWA
            </h3>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-2 gap-8">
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
      </div>
    </section>
  );
}