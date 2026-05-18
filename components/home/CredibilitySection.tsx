"use client";

import { BarChart3, Layers3, ShieldCheck, Workflow } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

const cards = [
  {
    icon: ShieldCheck,
    title: "CAMS-led compliance awareness",
    copy: "Program design aligned with AML controls, risk visibility, and compliance-minded operations."
  },
  {
    icon: Layers3,
    title: "Payment infrastructure experience",
    copy: "Card, wallet, donation, and reporting systems built on decades of payment program delivery."
  },
  {
    icon: Workflow,
    title: "Scalable program support",
    copy: "Infrastructure that adapts as card volumes, wallet activity, and reporting needs grow."
  },
  {
    icon: BarChart3,
    title: "Reporting & compliance workflows",
    copy: "Operational views that help teams monitor activity, reconcile programs, and present with confidence."
  }
];

export function CredibilitySection() {
  return (
    <section className="relative -mt-px overflow-hidden bg-[#ebe6f6] pb-28 pt-16 text-[#190b35] sm:pb-32 sm:pt-20">
      <div className="container-px mx-auto max-w-7xl">
        <ScrollReveal className="max-w-3xl">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Trust & credibility</p>
          <h2 className="mt-4 text-balance text-4xl font-black sm:text-5xl">Payment programs backed by experience and control.</h2>
        </ScrollReveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <ScrollReveal key={card.title} delay={index * 0.07}>
                <div className="group h-full rounded-[1.5rem] border border-violet/14 bg-white p-6 transition hover:-translate-y-1.5 hover:border-violet/32 hover:shadow-[0_24px_60px_rgba(124,58,237,0.12)]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet/10 transition group-hover:bg-violet group-hover:shadow-[0_0_24px_rgba(124,58,237,0.35)]">
                    <Icon className="h-6 w-6 text-violet transition group-hover:text-white" />
                  </div>
                  <h3 className="mt-5 text-lg font-black leading-snug">{card.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#3d3157]/[0.68]">{card.copy}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
      <svg
        className="pointer-events-none absolute bottom-[-1px] left-0 z-10 h-24 w-full text-white sm:h-32"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0,44 C130,74 270,106 418,124 C548,140 642,126 780,112 C966,92 1116,70 1280,58 C1358,52 1408,48 1440,44 L1440,180 L0,180 Z"
        />
      </svg>
    </section>
  );
}
