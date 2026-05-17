import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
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
      <section className="container-px mx-auto grid max-w-7xl gap-8 bg-white py-20 lg:grid-cols-[1fr_0.8fr]">
        <div className="grid gap-8">
          <ContactForm />
          <div className="rounded-[2rem] border border-dashed border-violet/28 bg-[#fbf8ff] p-8 text-[#190b35]">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Client intake form</p>
            <h2 className="mt-3 text-2xl font-black">Bob&apos;s contact survey</h2>
            <p className="mt-3 text-sm leading-7 text-[#3d3157]/[0.68]">
              Embedded survey or contact form from Bob will be placed here. This placeholder reserves the layout for the
              final intake experience.
            </p>
            <div
              className="mt-6 flex min-h-[280px] items-center justify-center rounded-[1.5rem] border border-violet/14 bg-white/80 px-6 text-center"
              aria-label="Survey embed placeholder"
            >
              <p className="max-w-md text-sm font-semibold leading-7 text-[#3d3157]/[0.55]">
                Survey embed placeholder — replace with Bob&apos;s form widget when ready.
              </p>
            </div>
          </div>
        </div>
        <aside className="rounded-[2rem] border border-violet/14 bg-[#fbf8ff] p-8 text-[#190b35] shadow-none">
          <h2 className="text-3xl font-black">A focused first conversation.</h2>
          <p className="mt-4 text-sm leading-6 text-[#3d3157]/[0.70]">
            We will review your payment flows, compliance constraints, user experience goals, integration model, and launch
            timeline so you leave with a clear next step.
          </p>
          <div className="mt-8 grid gap-4">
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
