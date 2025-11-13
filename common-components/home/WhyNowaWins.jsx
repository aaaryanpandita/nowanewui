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
        threshold: 0.2, // Trigger when 20% of element is visible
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

      {/* Toggle Badge */}
      <div className="mb-6 flex items-center gap-2 px-4 py-1 rounded-full border border-[#00FFA2]/50 bg-[#0B1A14]/40">
        <div className="w-5 h-5 rounded-full bg-[#00FFA2]/15 flex items-center justify-center">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#00FFA2">
            <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
          </svg>
        </div>
        <span className="text-[#00FFA2] text-xs sm:text-sm tracking-wide">
          DEFI VS CEFI
        </span>
      </div>

      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center">
        The <span className="text-[#00ffb2]">NOWA</span> Advantage
      </h2>
      <p className="text-gray-400 mt-3 text-center max-w-2xl text-sm sm:text-base">
        Everything CeFi hides, DeFi makes transparent and NOWA gives you both.
      </p>

      {/* Table */}
      <div
        ref={tableRef}
        className={`w-full max-w-6xl mt-10 border border-[#00ffb2]/20 rounded-xl overflow-hidden ${
          isVisible ? "animate-slide-up" : "table-hidden"
        }`}
      >
        {/* Table Head */}
        <div className="hidden sm:grid grid-cols-3 bg-[#0d1512] text-gray-400 text-sm py-4 px-6">
          <div>Feature</div>
          <div className="text-center">CeFi</div>
          <div className="text-center text-[#00ffb2]">NOWA</div>
        </div>

        {/* Mobile Table Head */}
        <div className="sm:hidden bg-[#0d1512] text-gray-400 text-xs py-3 px-4 grid grid-cols-2">
          <div>Feature</div>
          <div className="text-right text-[#00ffb2]">NOWA vs CeFi</div>
        </div>

        {/* Rows */}
        {[
          {
            feature: "Self-custody",
            cefi: <X className="text-red-500 mx-auto" />,
            nowa: <Check className="text-[#00ffb2] mx-auto" />,
          },
          {
            feature: "On-chain liquidation",
            cefi: "Black-box",
            nowa: "Fully transparent",
          },
          {
            feature: "AI–assisted DeFi",
            cefi: <X className="text-red-500 mx-auto" />,
            nowa: <Check className="text-[#00ffb2] mx-auto" />,
          },
          {
            feature: "No withdrawal restrictions",
            cefi: <X className="text-red-500 mx-auto" />,
            nowa: "Smart contract settlement",
          },
          {
            feature: "Leverage Trading",
            cefi: <Check className="text-yellow-400 mx-auto" />,
            nowa: "2× to 10× via subscription",
          },
          {
            feature: "Wallet-based login",
            cefi: <X className="text-red-500 mx-auto" />,
            nowa: "No KYC in Phase-1",
          },
        ].map((row, index) => (
          <div
            key={index}
            className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm sm:text-base py-5 px-4 sm:px-6 border-t border-[#00ffb2]/10"
          >
            <div className="font-medium">{row.feature}</div>

            {/* Mobile Layout */}
            <div className="flex justify-between sm:hidden text-xs text-gray-400">
              <span>CeFi:</span>
              <span className="text-right">{row.cefi}</span>
            </div>

            <div className="flex justify-between sm:hidden text-xs text-[#00ffb2]">
              <span>NOWA:</span>
              <span className="text-right">{row.nowa}</span>
            </div>

            {/* Desktop Layout */}
            <div className="hidden sm:block text-center">{row.cefi}</div>
            <div className="hidden sm:block text-center text-[#00ffb2]">
              {row.nowa}
            </div>
          </div>
        ))}
      </div>

      <p className="text-center mt-10 text-gray-300 max-w-2xl text-sm sm:text-base">
        With NOWA — you keep control of your{" "}
        <span className="text-[#00ffb2] font-medium">funds</span>, your{" "}
        <span className="text-[#00ffb2] font-medium">wallet</span>, and your{" "}
        <span className="text-[#00ffb2] font-medium">trading path</span>.
      </p>
    </section>
  );
}
