import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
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
        title="Talk with a payment infrastructure specialist."
        description="Share your payment acceptance, payout, billing, or issuing goals and we will help map the right implementation path."
        cta={false}
      />
      <section className="container-px mx-auto grid max-w-7xl gap-8 py-20 lg:grid-cols-[1fr_0.8fr]">
        <ContactForm />
        <aside className="rounded-[2rem] border border-white/12 bg-ink p-8 text-white shadow-glow">
          <h2 className="text-3xl font-black">A focused first conversation.</h2>
          <p className="mt-4 text-sm leading-6 text-white/70">
            We will review your payment flows, compliance constraints, user experience goals, integration model, and launch
            timeline so you leave with a clear next step.
          </p>
          <div className="mt-8 grid gap-4">
            <ContactLine icon={Phone} text={site.phone} />
            <ContactLine icon={Mail} text={site.email} />
            <ContactLine icon={MapPin} text={site.address} />
          </div>
        </aside>
      </section>
    </>
  );
}

function ContactLine({ icon: Icon, text }: { icon: typeof Phone; text: string }) {
  return (
    <div className="flex gap-3">
      <Icon className="mt-0.5 h-5 w-5 text-aqua" />
      <p className="text-sm leading-6 text-white/75">{text}</p>
    </div>
  );
}
