import { notFound } from "next/navigation";
import { BadgeDollarSign, ClipboardCheck, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { industries } from "@/data/industries";

export function IndustryDetailPage({ slug }: { slug: string }) {
  const industry = industries.find((item) => item.slug === slug);
  if (!industry) notFound();

  return (
    <>
      <PageHero badge="Industry solution" title={`${industry.title} payment infrastructure`} description={industry.description} />
      <FeatureGrid
        eyebrow="Use cases"
        title="Design payment workflows around your customers and operations."
        description="BEST combines configurable payment experiences, reporting concepts, and operational controls for specialized teams."
        items={[
          { title: "Accept funds", description: "Card, ACH, hosted pages, mobile prompts, and recurring payment options.", icon: BadgeDollarSign },
          { title: "Control operations", description: "Reporting, reconciliation, role-based workflows, and exception handling.", icon: ClipboardCheck },
          { title: "Protect trust", description: "Security, risk checks, and compliance-aware workflows for sensitive transactions.", icon: ShieldCheck }
        ]}
      />
      <ContactCTA />
    </>
  );
}
