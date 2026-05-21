import { AnimatedHero } from "@/components/best/AnimatedHero";
import { GatewayCards } from "@/components/best/GatewayCards";
import { ProductPanels } from "@/components/best/ProductPanels";
import { AboutBestSection } from "@/components/home/AboutBestSection";
import { CredibilitySection } from "@/components/home/CredibilitySection";
import { FinalCta } from "@/components/sections/FinalCta";

export default function HomePage() {
  return (
    <>
      <AnimatedHero />
      <AboutBestSection />
      <GatewayCards />
      <ProductPanels />
      <CredibilitySection />
      <FinalCta />
    </>
  );
}
