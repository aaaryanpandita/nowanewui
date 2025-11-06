"use client";

import HeroSection from "@/common-components/home/HeroSection";
import WhyNowaWins from "@/common-components/home/WhyNowaWins";
import HowNowaWorks from "@/common-components/home/HowNowaWorks";
import NowaFeatures from "@/common-components/home/NowaFeatures";
import LeverageService from "@/common-components/home/LeverageService";
import MemberBenefits from "@/common-components/home/MemberBenefits";
import AIPredictionEngine from "@/common-components/home/AIPredictionEngine";
import ProductRoadmap from "@/common-components/home/ProductRoadmap";
import TradingCTASection from "@/common-components/home/TradingCTASection";
import FAQSection from "@/common-components/globals/FAQSection";
import Footer from "@/common-components/globals/Footer";

export default function Home() {
  return (
    <>
      <div className="font-poppins">
        
          <HeroSection />
          <WhyNowaWins/>
          <HowNowaWorks/>
          <NowaFeatures/>
          <LeverageService/>
          <MemberBenefits/>
          <AIPredictionEngine/>
          <ProductRoadmap/>
          <TradingCTASection/>
          <FAQSection/>
          <Footer/>
      </div>
    </>
  );
}
