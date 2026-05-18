"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function ContactEcosystemSection({ compact = false }: { compact?: boolean }) {
  return (
    <section className={`relative overflow-hidden bg-[#ebe6f6] text-[#190b35] ${compact ? "py-16" : "py-24"}`}>
      <div className="container-px mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="overflow-hidden rounded-[2rem] border border-violet/14 bg-white p-8 shadow-[0_24px_70px_rgba(124,58,237,0.10)] sm:p-10 lg:grid lg:grid-cols-[1fr_1.1fr] lg:gap-10">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Contact</p>
              <h2 className="mt-4 text-balance text-3xl font-black sm:text-4xl">Discuss your payment ecosystem</h2>
              <p className="mt-4 text-base leading-8 text-[#3d3157]/[0.68]">
                Share your card, wallet, donation, or reporting goals. BEST will help map the right infrastructure path for
                your program.
              </p>
              <Link
                href="/contact#contact-form"
                className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-violet px-6 text-sm font-black text-white shadow-[0_12px_40px_rgba(124,58,237,0.35)] transition hover:bg-[#6d28d9]"
              >
                Open Contact Form <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 rounded-[1.5rem] border border-dashed border-violet/28 bg-[#ebe6f6] p-6 lg:mt-0">
              <p className="text-xs font-black uppercase tracking-[0.16em] text-violet">Client intake</p>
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
    </section>
  );
}
