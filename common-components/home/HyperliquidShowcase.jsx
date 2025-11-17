"use client";

import React, { useState, useEffect, useRef } from "react";
import { Eye, Zap } from "lucide-react";

export default function HyperliquidShowcase() {
  const sectionRef = useRef(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;
      const offset = Math.max(0, -rect.top);
      setScrollY(offset);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scale = 1 - Math.min(scrollY / 300, 0.25); // 1 → 0.75

  return (
    <div className="bg-black text-white">
      <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white font-bold mb-2  leading-tight">
          The flagship application:
          <br />
          <span className="text-teal-400 tracking-[0.6em] font-normal text-4xl block mt-4">
            DECENTRALISED EXCHANGE
          </span>
        </h1>
      </div>
{/* SECTION 1 - IMAGE SCALES DOWN THEN TEXT APPEARS */}
      <section ref={sectionRef} className="relative" style={{ height: '200vh' }}>
        {/* IMAGE - FULL SCREEN INITIALLY */}
        <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
          <img
            src="/main/bigdash.png"
            className="rounded-2xl shadow-2xl transition-all duration-300"
            style={{
              transform: `scale(${scale})`,
              boxShadow: "0 0 100px rgba(74, 222, 128, 0.35)",
               width: scale > 0.9 ? '90%' : '1300px',
             maxWidth: '1400px',
            }}
          />
          
          {/* TEXT APPEARS WHEN IMAGE IS SCALED DOWN */}
          <div 
            className="absolute inset-0 pointer-events-none transition-opacity duration-500"
            style={{ opacity: scale <= 0.9 ? 1 : 0 }}
          >
            <div className="max-w-[1800px] mx-auto h-full flex items-center px-8">
              <div className="grid grid-cols-[350px_1fr_350px] gap-12 w-full">
                {/* LEFT COLUMN */}
                <div className="space-y-12 text-left">
                  <div>
                    <h2 className="text-3xl font-light flex items-center gap-4">
                      <span className="w-16 h-16 rounded-full border border-teal-400/40 flex items-center justify-center">
                        <span className="w-10 h-10 rounded-full border-2 border-teal-400" />
                      </span>
                      Low fees
                    </h2>
                    <p className="text-gray-400 ml-20 mt-4">
                      Zero gas and low fees on all orders.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-3xl font-light flex items-center gap-4">
                      <span className="w-16 h-16 rounded-full border border-teal-400/40 flex items-center justify-center text-teal-400 text-3xl">
                        ✕
                      </span>
                      Up to 40× leverage
                    </h2>
                    <p className="text-gray-400 ml-20 mt-4">
                      Trade with conviction to maximize capital efficiency.
                    </p>
                  </div>
                </div>

                {/* CENTER - EMPTY SPACE FOR IMAGE */}
                <div></div>

                {/* RIGHT COLUMN */}
                <div className="space-y-12 text-right">
                  <div>
                    <h2 className="text-3xl font-light flex items-center gap-4 justify-end">
                      Transparent
                      <span className="w-16 h-16 rounded-full border border-teal-400/40 flex items-center justify-center">
                        <Eye className="w-10 h-10 text-teal-400" />
                      </span>
                    </h2>
                    <p className="text-gray-400 mr-20 mt-4">
                      Fully onchain order book. Everything happens on L1.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-3xl font-light flex items-center gap-4 justify-end">
                      Seamless
                      <span className="w-16 h-16 rounded-full border border-teal-400/40 flex items-center justify-center">
                        <Zap className="w-10 h-10 text-teal-400" />
                      </span>
                    </h2>
                    <p className="text-gray-400 mr-20 mt-4">
                      One-click trading. No wallet approvals needed.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — LEFT / RIGHT CONTENT (NOW WORKS CORRECTLY) */}
    </div>
  );
}
