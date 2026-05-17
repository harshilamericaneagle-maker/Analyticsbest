import type { Metadata } from "next";
import { ShieldCheck, Sparkles, UserRoundCheck } from "lucide-react";
import { BestPageShell } from "@/components/best/PageShell";
import { Timeline } from "@/components/best/Timeline";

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
      <section className="bg-[#070b1d] py-24 text-white">
        <div className="container-px mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-white/12 bg-white/[0.05] p-8 shadow-soft">
            <UserRoundCheck className="h-10 w-10 text-aqua" />
            <h2 className="mt-6 text-3xl font-black">Bob Frimet</h2>
            <p className="mt-2 text-sm font-black uppercase tracking-[0.16em] text-aqua">Leadership / CAMS credential positioning</p>
            <p className="mt-5 text-base leading-8 text-white/62">
              Leadership content and photography can be inserted here when supplied by the client. This section is structured
              for a premium executive bio with compliance credibility and payment industry context.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              ["Mission", "Help organizations converge card, wallet, donation, and reporting programs into clear payment systems.", Sparkles],
              ["Compliance mindset", "Position payment programs with risk awareness, control visibility, and trust signals.", ShieldCheck]
            ].map(([title, copy, Icon]) => (
              <div key={title as string} className="rounded-[2rem] border border-white/12 bg-white/[0.05] p-8">
                <Icon className="h-9 w-9 text-aqua" />
                <h3 className="mt-5 text-2xl font-black">{title as string}</h3>
                <p className="mt-3 text-sm leading-7 text-white/58">{copy as string}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Timeline />
    </>
  );
}
