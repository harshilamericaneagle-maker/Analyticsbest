import type { Metadata } from "next";
import { Globe2, ShieldCheck, Users } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { Timeline } from "@/components/best/Timeline";
import { TestimonialSection } from "@/components/sections/TestimonialSection";
import { InsightsPreview } from "@/components/sections/InsightsPreview";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about BEST Financial Technologies and its approach to modern payment infrastructure."
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        badge="About BEST"
        title="Payment infrastructure shaped around real operating teams."
        description="We help platforms and organizations unify acceptance, payouts, billing, merchant workflows, and support into payment experiences that feel reliable from day one."
      />
      <Timeline />
      <FeatureGrid
        eyebrow="Operating principles"
        title="Built for product, finance, risk, and customer teams."
        description="Great payment programs need more than APIs. They need thoughtful onboarding, exception handling, reporting, support, and controls."
        items={[
          { title: "Product clarity", description: "Composable capabilities make it easier to launch focused payment experiences.", icon: Globe2 },
          { title: "Operational strength", description: "Reporting, review queues, and support workflows keep money movement manageable.", icon: Users },
          { title: "Trust by design", description: "Security and compliance practices are part of the architecture, not an afterthought.", icon: ShieldCheck }
        ]}
      />
      <ProcessSteps />
      <TestimonialSection />
      <InsightsPreview />
    </>
  );
}
