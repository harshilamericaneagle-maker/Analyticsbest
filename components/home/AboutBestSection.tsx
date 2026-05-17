"use client";

import { Building2, RefreshCw, ShieldCheck, Waypoints } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { AnimatedSectionBg } from "@/components/ui/AnimatedSectionBg";

const pillars = [
  {
    icon: Building2,
    title: "40+ years of fintech experience",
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
    copy: "CAMS-aware program design with controls, visibility, and risk-conscious infrastructure."
  },
  {
    icon: Waypoints,
    title: "Modern payment infrastructure",
    copy: "Unified foundations for card programs, donations, wallets, and reporting at scale."
  }
];

export function AboutBestSection() {
  return (
    <section id="about-best" className="relative overflow-hidden bg-white py-24 text-[#190b35]">
      <AnimatedSectionBg />
      <div className="container-px relative mx-auto max-w-7xl">
        <ScrollReveal className="max-w-3xl">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">About BEST</p>
          <h2 className="mt-4 text-balance text-4xl font-black sm:text-5xl">Built on payment experience. Ready for what comes next.</h2>
          <p className="mt-5 text-lg leading-8 text-[#3d3157]/[0.68]">
            BEST Financial Technologies brings together long-running payment expertise, compliance-minded program design, and
            infrastructure built for card, wallet, donation, and reporting ecosystems.
          </p>
        </ScrollReveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((item, index) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.title} delay={index * 0.08}>
                <div className="h-full rounded-[1.5rem] border border-violet/14 bg-white/90 p-6 shadow-[0_12px_40px_rgba(124,58,237,0.06)] backdrop-blur-sm transition hover:-translate-y-1 hover:border-violet/30 hover:shadow-[0_20px_50px_rgba(124,58,237,0.12)]">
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
    </section>
  );
}
