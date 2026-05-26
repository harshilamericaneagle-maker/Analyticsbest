import type { Metadata } from "next";
import { ShieldCheck, Sparkles, UserRoundCheck } from "lucide-react";
import { BestPageShell } from "@/components/best/PageShell";
import { PaymentEvolutionHighway } from "@/components/contact/highway/PaymentEvolutionHighway";

export const metadata: Metadata = {
  title: "Our Story",
  description: "The BEST Financial Technologies story, leadership positioning, and compliance-minded payment mission."
};

export default function OurStoryPage() {
  return (
    <>
      <BestPageShell
        eyebrow="Our Story"
        title="Built from payment experience, shaped for the next ecosystem."
        description="BEST Financial Technologies brings together card program knowledge, digital payment thinking, donation platform concepts, and compliance-aware execution."
      />
      <section className="bg-soft py-24 text-[#190b35]">
        <div className="container-px mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div id="leadership" className="surface-card scroll-mt-28 overflow-hidden p-8">
            <div
              className="flex aspect-[4/5] max-h-[320px] w-full items-center justify-center rounded-[1.5rem] border border-dashed border-violet/28 bg-gradient-to-br from-violet/8 via-soft to-white"
              aria-label="Leadership photo placeholder"
            >
              <div className="text-center px-4">
                <UserRoundCheck className="mx-auto h-12 w-12 text-violet/40" />
                <p className="mt-4 text-xs font-black uppercase tracking-[0.16em] text-violet/70">Leadership photo</p>
                <p className="mt-2 text-sm font-semibold text-[#3d3157]/50">Client photo will be placed here</p>
              </div>
            </div>
            <h2 className="mt-6 text-3xl font-black">Bob Frimet, CAMS</h2>
            <p className="mt-2 text-sm font-black uppercase tracking-[0.16em] text-violet">Leadership & compliance</p>
            <p className="mt-5 text-base leading-8 text-muted-theme">
              With 40+ years of fintech and payment experience, Bob Frimet leads BEST&apos;s vision to modernize payment
              infrastructure — from cash-to-digital innovation to compliance-minded card, wallet, donation, and reporting
              programs built for scale.
            </p>
          </div>
          <div id="trust" className="grid scroll-mt-28 gap-5 sm:grid-cols-2">
            {[
              ["Mission", "Help organizations converge card, wallet, donation, and reporting programs into clear payment systems.", Sparkles],
              ["Compliance mindset", "Position payment programs with risk awareness, control visibility, and trust signals.", ShieldCheck]
            ].map(([title, copy, Icon]) => (
              <div key={title as string} className="surface-card p-8">
                <Icon className="h-9 w-9 text-violet" />
                <h3 className="mt-5 text-2xl font-black">{title as string}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-theme">{copy as string}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <PaymentEvolutionHighway />
    </>
  );
}
