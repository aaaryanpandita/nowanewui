import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How accurate are the AI predictions?",
      answer:
        "Our AI models are trained on vast amounts of historical market data and achieve an accuracy rate of over 75% in predicting short-term price movements. However, cryptocurrency markets are highly volatile, and no prediction system is 100% accurate. We recommend using our AI insights as one of many tools in your trading strategy.",
    },
    {
      question: "What's the minimum to get started?",
      answer:
        "You can start trading with as little as $50 worth of cryptocurrency. There's no minimum balance requirement to connect your wallet and explore the platform. Different leverage tiers may have different minimum requirements based on your subscription level.",
    },
    {
      question: "Is this another pump-and-dump project?",
      answer:
        "Absolutely not. NOWA is built on transparent, audited smart contracts with a clear roadmap and real utility. Our platform provides genuine value through decentralized leverage trading and AI-powered insights. All our code is open-source and can be verified on-chain. We're committed to long-term sustainability and user protection.",
    },
    {
      question: "Do I need DeFi experience?",
      answer:
        "No prior DeFi experience is required! Our platform is designed to be user-friendly for both beginners and experienced traders. We provide comprehensive tutorials, tooltips, and a practice mode where you can familiarize yourself with leverage trading without risking real funds. Our customer support team is also available 24/7 to help.",
    },
    {
      question: "When does the airdrop end?",
      answer:
        "The token airdrop campaign runs until the end of Q1 2026 or until we reach 100,000 eligible participants, whichever comes first. Early participants receive larger allocations. To qualify, you need to connect your wallet, complete KYC verification, and maintain at least one active trade during the campaign period.",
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
