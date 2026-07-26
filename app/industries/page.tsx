import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: "Industry Solutions | Payment Technology Across Sectors",
  description: "Specialized payment infrastructure for fintechs, SaaS platforms, nonprofits, government entities, healthcare organizations, and retail businesses.",
  alternates: {
    canonical: "https://bestfinancialtechnologies.com/industries"
  },
  openGraph: {
    title: "Industry Solutions | BEST Financial Technologies",
    description: "Specialized payment infrastructure for fintechs, SaaS platforms, nonprofits, government entities, healthcare organizations, and retail businesses.",
    url: "https://bestfinancialtechnologies.com/industries"
  }
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        badge="Industries"
        title="Payment infrastructure for organizations with complex financial workflows."
        description="BEST adapts to specialized onboarding, compliance, reporting, and customer experience needs across modern markets."
      />
      <IndustriesSection />
      <ContactCTA />
    </>
  );
}
