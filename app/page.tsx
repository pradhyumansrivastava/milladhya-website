import { HeroSection } from "@/components/sections/HeroSection";
import { ProductsHighlight } from "@/components/sections/ProductsHighlight";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { WhyMilletMilk } from "@/components/sections/WhyMilletMilk";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { TrustBadges } from "@/components/sections/TrustBadges";
import { SubscriptionBanner } from "@/components/sections/SubscriptionBanner";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { SciencePreview } from "@/components/sections/SciencePreview";
import { StatsSection } from "@/components/sections/StatsSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Milladhya — Clean Nutrition. Powered by Millets.",
  description:
    "Discover Milladhya millet milk — a premium heat-stable, lactose-free, gut-friendly dairy alternative. Order online with free delivery across India.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBadges />
      <ProductsHighlight />
      <BenefitsSection />
      <StatsSection />
      <WhyMilletMilk />
      <SciencePreview />
      <TestimonialsSection />
      <SubscriptionBanner />
      <BlogPreview />
    </>
  );
}
