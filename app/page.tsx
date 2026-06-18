import dynamic from "next/dynamic";
import { SectionSkeleton } from "@/components/ui/SectionSkeleton";

const AnimatedHero = dynamic(() => import("@/components/best/AnimatedHero").then((mod) => mod.AnimatedHero), {
  loading: () => <SectionSkeleton minHeight="70vh" />
});

const AboutBestSection = dynamic(() => import("@/components/home/AboutBestSection").then((mod) => mod.AboutBestSection), {
  loading: () => <SectionSkeleton />
});

const ProductPanels = dynamic(() => import("@/components/best/ProductPanels").then((mod) => mod.ProductPanels), {
  loading: () => <SectionSkeleton minHeight="480px" />
});

const ContactTrustSection = dynamic(
  () => import("@/components/contact/ContactTrustSection").then((mod) => mod.ContactTrustSection),
  { loading: () => <SectionSkeleton minHeight="320px" /> }
);

export default function HomePage() {
  return (
    <>
      <AnimatedHero />
      <AboutBestSection />
      <ProductPanels />
      <ContactTrustSection />
    </>
  );
}
