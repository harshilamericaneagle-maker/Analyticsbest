"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { SURVEY_EMBED_URL } from "@/components/chat/BestChatbot";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { site } from "@/data/site";
import { twMerge } from "tailwind-merge";

export function ContactIntakeSection() {
  return (
    <section id="client-intake" className="scroll-mt-[calc(var(--header-height)+1rem)] bg-soft py-16 text-[#190b35] sm:py-20">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Payment ecosystem intake</p>
            <h2 className="mt-4 heading-section text-balance">Discuss Your Payment Ecosystem</h2>
            <p className="mt-5 max-w-lg text-body">
              Connect with BEST Financial Technologies to explore card programs, donation platforms, digital wallets, POS
              reporting, or compliance-focused payment infrastructure.
            </p>
            <Link href="#contact-form" className={twMerge(premiumButtonLayout, premiumButtonSizes.sm, "mt-7")}>
              {site.contactLabel} <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-[2rem] border border-violet/14 bg-white p-6 shadow-[0_20px_60px_rgba(124,58,237,0.12)] sm:p-8"
          >
            <p className="text-xs font-black uppercase tracking-[0.16em] text-violet">Client survey</p>
            <h3 className="mt-2 text-lg font-black">Embedded survey</h3>
            <p className="mt-2 text-sm leading-6 text-[#3d3157]/[0.60]">
              Insert the final BEST survey URL in <code className="text-violet">NEXT_PUBLIC_BEST_SURVEY_URL</code> or replace
              the placeholder below.
            </p>
            {SURVEY_EMBED_URL ? (
              <iframe
                title="BEST payment ecosystem survey"
                src={SURVEY_EMBED_URL}
                className="mt-5 min-h-[320px] w-full rounded-xl border border-violet/14"
              />
            ) : (
              <div
                className="mt-5 flex min-h-[280px] flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-violet/28 bg-soft px-4 text-center"
                aria-label="Survey embed placeholder"
              >
                <p className="text-sm font-semibold text-[#3d3157]/[0.55]">Survey iframe placeholder</p>
                <p className="max-w-xs text-xs text-[#3d3157]/45">
                  Set <span className="font-mono text-violet">NEXT_PUBLIC_BEST_SURVEY_URL</span> when the client survey is
                  ready.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
