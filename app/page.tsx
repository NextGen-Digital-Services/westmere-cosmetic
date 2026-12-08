import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustMarqueeStrip } from "@/components/home/TrustMarqueeStrip";
import { CategoryGridSection } from "@/components/home/CategoryGridSection";
import { BestsellersSection } from "@/components/home/BestsellersSection";
import { BridalFeatureBand } from "@/components/home/BridalFeatureBand";
import { SalonEssentialsSection } from "@/components/home/SalonEssentialsSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { WaxingSpotlightSection } from "@/components/home/WaxingSpotlightSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { BeautyTipsSection } from "@/components/home/BeautyTipsSection";
import { NewsletterBand } from "@/components/home/NewsletterBand";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustMarqueeStrip />
      <CategoryGridSection />
      <BestsellersSection />
      <BridalFeatureBand />
      <SalonEssentialsSection />
      <WhyChooseUsSection />
      <WaxingSpotlightSection />
      <TestimonialsSection />
      <BeautyTipsSection />
      <NewsletterBand />
    </>
  );
}
