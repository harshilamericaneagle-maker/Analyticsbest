import { AnimatedHero } from "@/components/best/AnimatedHero";
import { ProductPanels } from "@/components/best/ProductPanels";
import { AboutBestSection } from "@/components/home/AboutBestSection";
import { ContactTrustSection } from "@/components/contact/ContactTrustSection";
import { FinalCta } from "@/components/sections/FinalCta";

export default function HomePage() {
  return (
    <>
      <AnimatedHero />
      <AboutBestSection />
      <ProductPanels />
      <ContactTrustSection />
      <FinalCta />
    </>
  );
}
