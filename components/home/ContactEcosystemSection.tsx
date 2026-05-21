"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionWave } from "@/components/best/SectionWave";
import {
  bandContentPad,
  bandContentWrap,
  bandLight,
  bandSectionBase,
  bandTopPad
} from "@/components/best/section-band";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { AnimatedSectionBg } from "@/components/ui/AnimatedSectionBg";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { site } from "@/data/site";
import { twMerge } from "tailwind-merge";

export function ContactEcosystemSection() {
  return (
    <section className={`${bandSectionBase} ${bandLight} pb-0 ${bandTopPad}`}>
      <AnimatedSectionBg />
      <div className={`${bandContentWrap} ${bandContentPad}`}>
        <ScrollReveal>
          <div className="overflow-hidden rounded-[2rem] border border-violet/14 bg-white p-8 shadow-[0_24px_70px_rgba(124,58,237,0.10)] sm:p-10 lg:grid lg:grid-cols-[1fr_1.1fr] lg:gap-10">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Client intake</p>
              <h2 className="mt-4 heading-section text-balance">Map your payment ecosystem goals</h2>
              <p className="mt-4 text-body">
                Share your card, wallet, donation, or reporting goals. BEST will help map the right infrastructure path for
                your program.
              </p>
              <Link href="#contact-form" className={twMerge(premiumButtonLayout, premiumButtonSizes.md, "mt-6")}>
                {site.contactLabel} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 rounded-[1.5rem] border border-dashed border-violet/28 bg-band-pink/40 p-6 lg:mt-0">
              <p className="text-xs font-black uppercase tracking-[0.16em] text-violet">Survey embed</p>
              <h3 className="mt-2 text-lg font-black">Survey embed placeholder</h3>
              <p className="mt-2 text-sm leading-6 text-[#3d3157]/[0.60]">
                Bob&apos;s embedded survey or intake form will load here when provided.
              </p>
              <div
                className="mt-5 flex min-h-[200px] items-center justify-center rounded-xl border border-violet/14 bg-white/90 px-4 text-center text-sm font-semibold text-[#3d3157]/[0.50]"
                aria-label="Survey embed placeholder"
              >
                Survey widget placeholder
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
      <SectionWave tone="band-purple" />
    </section>
  );
}
