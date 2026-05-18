import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { ContactEcosystemSection } from "@/components/home/ContactEcosystemSection";
import { PageHero } from "@/components/sections/PageHero";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact BEST Financial Technologies about card programs, wallets, donation platforms, and reporting systems."
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        badge="Contact"
        title="Discuss your payment ecosystem"
        description="Share your payment acceptance, payout, billing, or issuing goals and we will help map the right implementation path."
        cta={false}
      />
      <ContactEcosystemSection />
      <section className="container-px mx-auto grid max-w-7xl gap-8 bg-white py-20 lg:grid-cols-[1fr_0.8fr]">
        <div id="contact-form" className="scroll-mt-28">
          <ContactForm />
        </div>
        <aside className="rounded-[2rem] border border-violet/14 bg-[#ebe6f6] p-8 text-[#190b35] shadow-none">
          <h2 className="text-3xl font-black">A focused first conversation.</h2>
          <p className="mt-4 text-sm leading-6 text-[#3d3157]/[0.70]">
            We will review your payment flows, compliance constraints, user experience goals, integration model, and launch
            timeline so you leave with a clear next step.
          </p>
          <div className="mt-8 grid gap-4">
            <Link
              href="#contact-form"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-violet px-5 text-sm font-black text-white shadow-[0_12px_40px_rgba(124,58,237,0.35)] transition hover:bg-[#6d28d9]"
            >
              Open Contact Form <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={site.contactHref}
              className="inline-flex text-base font-black text-violet transition hover:text-[#6d28d9]"
            >
              {site.contactLabel}
            </Link>
            <ContactLine icon={MapPin} text={site.address} />
          </div>
        </aside>
      </section>
    </>
  );
}

function ContactLine({ icon: Icon, text }: { icon: typeof MapPin; text: string }) {
  return (
    <div className="flex gap-3">
      <Icon className="mt-0.5 h-5 w-5 text-violet" />
      <p className="text-sm leading-6 text-[#3d3157]/[0.75]">{text}</p>
    </div>
  );
}
