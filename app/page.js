"use client";

import HeroSection from "@/common-components/home/HeroSection";
import WhyNowaWins from "@/common-components/home/WhyNowaWins";
import HowNowaWorks from "@/common-components/home/HowNowaWorks";
import NowaFeatures from "@/common-components/home/NowaFeatures";
import Footer from "@/common-components/globals/Footer";
import HyperliquidShowcase from "@/common-components/home/HyperliquidShowcase";
import AITradingHero from "@/common-components/home/AITradingHero";

export default function Home() {
  return (
    <>
      <div className="font-poppins">
        <HeroSection />
        <HyperliquidShowcase/>
        <NowaFeatures/>
        <HowNowaWorks />
        <WhyNowaWins />
        <AITradingHero/>
        
        <Footer />
      </div>
    </>
  );
}
