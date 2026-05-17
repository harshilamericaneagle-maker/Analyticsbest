import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: "Industries",
  description: "Payment solutions for fintechs, SaaS platforms, nonprofits, government, healthcare, and retail businesses."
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
