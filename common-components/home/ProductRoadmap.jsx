import React from "react";
import { TrendingUp, Brain, Globe } from "lucide-react";

export default function ProductRoadmap() {
  const phases = [
    {
      id: 1,
      icon: TrendingUp,
      title: "Phase 1",
      subtitle: "DeFi + Subscription Access",
      status: "Active",
      statusColor: "text-emerald-400",
      features: [
        "Smart-contract-based leveraged swap trading",
        "Subscription-driven leverage tiers (2x, 5x, 10x)",
        "Transparent liquidation logic",
        "Wallet-only access & authentication",
        "Real-time P/L monitoring",
        "ERC market deployment",
      ],
    },
    {
      id: 2,
      icon: Brain,
      title: "Phase 2",
      subtitle: "AI Market Prediction Engine",
      status: "Coming Soon",
      statusColor: "text-blue-400",
      features: [
        "AI prediction models integration",
        "Trade assistance engine",
        "Volatility indicators",
        "Automated buy/sell signals",
        "Market trend analysis",
        "Risk scoring system",
      ],
    },
    {
      id: 3,
      icon: Globe,
      title: "Phase 3",
      subtitle: "Multi-Chain Expansion & UI Upgrades",
      status: "Planned",
      statusColor: "text-purple-400",
      features: [
        "Ethereum network support",
        "Cross-chain asset bridging",
        "Mobile app launch",
        "Polygon integration",
        "Enhanced user interface",
        "Advanced analytics dashboard",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">
            Product <span className="text-emerald-400">Roadmap</span>
          </h1>
          <p className="text-gray-400 text-lg">
            Our journey to revolutionize decentralized leverage trading
          </p>
        </div>

        {/* Phases */}
        <div className="space-y-8">
          {phases.map((phase) => (
            <div
              key={phase.id}
              className="relative  bg-radial-[at_5%_5%] from-[#00422C] to-[#000D09] to-25% border border-emerald-500/30 rounded-2xl p-8 hover:border-emerald-500/50 transition-all duration-300"
              style={{
                background:
                  "radial-gradient(circle at 5% 5%, rgba(0, 66, 44, 0.4) 0%, rgba(0, 13, 9, 0.8) 25%, #000 100%)",
              }}
            >
              {/* Phase Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-start gap-4">
                  <div className="bg-emerald-400 p-3 rounded-xl">
                    <phase.icon className="w-6 h-6 text-black" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-gray-400 text-sm font-medium mb-1">
                      {phase.title}
                    </h2>
                    <h3 className="text-xl font-bold text-emerald-400">
                      {phase.subtitle}
                    </h3>
                  </div>
                </div>

                {/* Status Badge - Side me bada */}
                <div
                  className={`
    ${phase.statusColor}
    font-bold opacity-20
    text-xl      /* Mobile */
    sm:text-3xl  /* Small tablets */
    md:text-4xl  /* Desktop = original (4xl) */
  `}
                >
                  {phase.status}
                </div>
              </div>

              {/* Features Grid with Boxes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {phase.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="bg-black/30 border border-gray-800 rounded-lg p-3"
                  >
                    <div className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-1.5"></div>
                      <span className="text-xs text-gray-400 leading-relaxed">
                        {feature}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-16 text-center">
          <p className="text-gray-500 text-sm">Last updated: November 2025</p>
        </div>
      </div>
    </div>
  );
}
