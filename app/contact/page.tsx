import type { Metadata } from "next";
import { ContactPageHero } from "@/components/contact/ContactPageHero";
import { ContactIntakeSection } from "@/components/contact/ContactIntakeSection";
import { ContactTrustSection } from "@/components/contact/ContactTrustSection";
import { ContactFormSection } from "@/components/contact/ContactFormSection";
import { ContactEcosystemCTA } from "@/components/contact/ContactEcosystemCTA";

export const metadata: Metadata = {
  title: "Let's Connect",
  description:
    "Connect with BEST Financial Technologies about card programs, wallets, donation platforms, and reporting systems."
};

export default function ContactPage() {
  return (
    <>
      <ContactPageHero />
      <ContactIntakeSection />
      <ContactTrustSection />
      <ContactFormSection />
      <ContactEcosystemCTA />
    </>
  );
}
