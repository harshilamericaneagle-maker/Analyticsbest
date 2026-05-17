import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ResourcesPreview } from "@/components/home/ResourcesPreview";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: "Resources",
  description: "Guides and insights for embedded payments, money movement, payment security, and billing operations."
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        badge="Resources"
        title="Payment strategy, implementation, and security insights."
        description="Explore practical resources for teams building embedded payment products and modern money movement operations."
      />
      <ResourcesPreview />
      <ContactCTA />
    </>
  );
}
