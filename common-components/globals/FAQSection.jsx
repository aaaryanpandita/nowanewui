import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What is NOWA?",
      answer:
        "NOWA is a hybrid AI + DeFi platform that merges artificial intelligence-driven trading insights with a decentralized leveraged trading protocol.In Phase-1, NOWA enables wallet-based, non-custodial leverage trading on the BNB Smart Chain (BSC). In Phase-2, the platform will introduce AI-powered prediction models and trading signals.",
    },
    {
      question: "How does NOWA work?",
      answer:
        "NOWA operates through smart contracts that manage subscriptions, assign leverage, lock funds, execute swaps, and settle trades automatically. Users connect their wallets, pay a small subscription fee, and gain access to leveraged trading with transparent, on-chain settlements and real-time profit/loss tracking.",
    },
     {
      question: "How does leverage work?",
      answer:
        "Leverage allows you to trade with more capital than you deposit. Example: If you trade 500 USDT under the Starter Plan (2× leverage), you’ll open a 1,000 USDT position. Profits and losses are calculated in real time, and you can close your position anytime.",
    },
    {
      question: "Is NOWA custodial?",
      answer:
        "No. NOWA is completely non-custodial — your funds never leave your wallet except when they are temporarily locked in the smart contract during a trade. All settlements, liquidations, and payouts happen automatically on-chain, ensuring transparency and security."
    },
   
    {
      question: "What are the benefits of holding NOWA tokens?",
      answer:
        "Holding NOWA tokens provides multiple perks: Reduced subscription fees, Automatic discounts based on wallet balance, Exclusive access to higher-tier or AI-powered trading features in future phases"
    },
     {
      question: "What is the AI Prediction Engine (Phase-2)?",
      answer:
        "The upcoming AI Layer will integrate: Machine-learning-based market forecasting, Predictive volatility indicators, AI-generated trading signals, Risk scoring and trend alerts, This engine will empower traders with data-driven insights for every decision."
    },
    
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-black text-white py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            We've Got the Answers
            <br />
            You're Looking For
          </h1>
          <p className="text-gray-400 text-sm max-w-2xl mx-auto">
            Find answers to common queries about our product, features, and
            services. If you need more information, we're here to help!
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className=" rounded-2xl overflow-hidden border border-emerald-500/20
  transition-all duration-300 hover:border-emerald-500/50
  bg-[radial-gradient(circle_at_0%_0%,#00422C_0%,#000D09_20%)]  "
            >
              {/* Question */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-emerald-500/5 transition-colors"
              >
                <span className="text-white font-medium pr-4">
                  {faq.question}
                </span>
                <div className="shrink-0">
                  {openIndex === index ? (
                    <Minus className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <Plus className="w-5 h-5 text-emerald-400" />
                  )}
                </div>
              </button>

              {/* Answer */}
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-6 pb-6 text-gray-400 text-sm leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
