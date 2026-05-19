"use client";

import { Building2, RefreshCw, ShieldCheck, Waypoints } from "lucide-react";
import { SectionWave } from "@/components/best/SectionWave";
import { bandContentPad, bandContentWrap, bandLight, bandSectionBase, bandTopPad } from "@/components/best/section-band";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { AnimatedSectionBg } from "@/components/ui/AnimatedSectionBg";

const pillars = [
  {
    icon: Building2,
    title: "4 decades of fintech experience",
    copy: "Decades of payment program knowledge across cards, cash handling, and digital rails."
  },
  {
    icon: RefreshCw,
    title: "Cash-to-digital innovation",
    copy: "Evolving from currency exchange and prepaid programs into modern wallet and platform models."
  },
  {
    icon: ShieldCheck,
    title: "Compliance-driven systems",
    copy: "Compliance focused program design with controls, visibility, and risk conscious infrastructure in mind."
  },
  {
    icon: Waypoints,
    title: "Modern payment infrastructure",
    copy: "Card Programs, Donation Platforms, E-wallets: custom and scalable."
  }
];

export function AboutBestSection() {
  return (
    <section id="about-best" className={`${bandSectionBase} ${bandLight} pb-0 ${bandTopPad}`}>
      <AnimatedSectionBg />
      <div className={`${bandContentWrap} ${bandContentPad}`}>
        <ScrollReveal className="max-w-3xl">
          <h2 className="heading-section text-balance lg:text-6xl">
            Built on Experience, Driven by Agility, Ready for Any Scale.
          </h2>
          <p className="mt-5 text-body sm:text-xl">
            A full suite of payment platforms, including custom card programs, donation platforms, custom POS systems,
            gaming e-wallets, and compliance reporting tools under one roof.
          </p>
        </ScrollReveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((item, index) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.title} delay={index * 0.08}>
                <div className="h-full rounded-[1.5rem] border border-violet/14 bg-white p-6 shadow-[0_12px_40px_rgba(124,58,237,0.08)] transition hover:-translate-y-1 hover:border-violet/28 hover:shadow-[0_20px_50px_rgba(124,58,237,0.12)]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet/10">
                    <Icon className="h-6 w-6 text-violet" />
                  </div>
                  <h3 className="mt-5 text-lg font-black leading-snug">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#3d3157]/[0.68]">{item.copy}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
      <SectionWave tone="band-purple" />
    </section>
  );
}
