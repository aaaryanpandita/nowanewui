"use client";
import { Check, X } from "lucide-react";

export default function WhyNowaWins() {
  return (
    <section className="w-full bg-black text-white py-20 flex flex-col items-center">
      {/* Toggle Badge */}
      {/* Toggle Badge */}
      <div className="mb-6 flex items-center gap-2 px-4 py-1 rounded-full border border-[#00FFA2]/50 bg-[#0B1A14]/40">
        <div className="w-5 h-5 rounded-full bg-[#00FFA2]/15 flex items-center justify-center">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#00FFA2">
            <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
          </svg>
        </div>
        <span className="text-[#00FFA2] text-sm tracking-wide">
          DEFI VS CEFI
        </span>
      </div>

      {/* Heading */}
      <h2 className="text-4xl md:text-5xl font-bold text-cente ">
        Why <span className="text-[#00ffb2]">NOWA</span> Wins
      </h2>
      <p className="text-gray-400 mt-3 text-center max-w-xl">
        We combine CeFi UX with true DeFi transparency. No compromises.
      </p>

      {/* Table */}
      <div className="w-full max-w-5xl mt-12 border border-[#00ffb2]/20 rounded-xl overflow-hidden">
        <div className="grid grid-cols-3 bg-[#0d1512] text-gray-400 text-sm py-4 px-6">
          <div>Feature</div>
          <div className="text-center">CeFi</div>
          <div className="text-center text-[#00ffb2]">NOWA</div>
        </div>

        {/* Row Component */}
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
            className="grid grid-cols-3 text-sm md:text-base py-5 px-6 border-t border-[#00ffb2]/10"
          >
            <div>{row.feature}</div>
            <div className="text-center">{row.cefi}</div>
            <div className="text-center text-[#00ffb2]">{row.nowa}</div>
          </div>
        ))}
      </div>

      <p className="text-center mt-10 text-gray-300 max-w-2xl">
        With NOWA — you control your{" "}
        <span className="text-[#00ffb2] font-medium">funds</span>, your{" "}
        <span className="text-[#00ffb2] font-medium">keys</span>, and your
        <span className="text-[#00ffb2] font-medium"> profit path</span>.
      </p>
    </section>
  );
}
