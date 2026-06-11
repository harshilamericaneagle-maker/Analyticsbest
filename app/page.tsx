import dynamic from "next/dynamic";
import { AnimatedHero } from "@/components/best/AnimatedHero";

const AboutBestSection = dynamic(() => import("@/components/home/AboutBestSection").then((mod) => mod.AboutBestSection), {
  ssr: true,
});
const ProductPanels = dynamic(() => import("@/components/best/ProductPanels").then((mod) => mod.ProductPanels), {
  ssr: true,
});
const ContactTrustSection = dynamic(() => import("@/components/contact/ContactTrustSection").then((mod) => mod.ContactTrustSection), {
  ssr: true,
});
const FinalCta = dynamic(() => import("@/components/sections/FinalCta").then((mod) => mod.FinalCta), {
  ssr: true,
});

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
