"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { SURVEY_EMBED_URL } from "@/components/chat/BestChatbot";

export function ContactIntakeSection() {
  return (
    <section id="client-intake" className="scroll-mt-[calc(var(--header-height)+1rem)] bg-soft py-16 text-[#190b35] sm:py-20">
      <div className="container-px mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Payment ecosystem survey</p>
          <h2 className="mt-4 heading-section text-balance">Discuss Your Payment Ecosystem</h2>
          <p className="mt-5 text-body">
            Connect with BEST Financial Technologies to explore card programs, donation platforms, digital wallets, POS
            reporting, or compliance-focused payment infrastructure.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 overflow-hidden rounded-[2rem] border border-violet/14 bg-white p-6 shadow-[0_24px_70px_rgba(124,58,237,0.14)] sm:p-8"
        >
          <p className="text-xs font-black uppercase tracking-[0.16em] text-violet">Client survey</p>
          <h3 className="mt-2 text-xl font-black">Payment ecosystem intake</h3>
          <p className="mt-2 text-sm leading-6 text-[#3d3157]/[0.60]">
            Complete the survey below to share your program goals with BEST. Set{" "}
            <span className="font-mono text-violet">NEXT_PUBLIC_BEST_SURVEY_URL</span> when the live survey is ready.
          </p>
          {SURVEY_EMBED_URL ? (
            <iframe
              title="BEST payment ecosystem survey"
              src={SURVEY_EMBED_URL}
              className="mt-6 min-h-[420px] w-full rounded-xl border border-violet/14"
            />
          ) : (
            <div
              className="mt-6 flex min-h-[420px] flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-violet/28 bg-soft px-6 text-center"
              aria-label="Survey embed placeholder"
            >
              <p className="text-base font-black text-[#190b35]">Survey embed placeholder</p>
              <p className="max-w-md text-sm text-[#3d3157]/55">
                Set <span className="font-mono text-violet">NEXT_PUBLIC_BEST_SURVEY_URL</span> in your environment when
                Bob&apos;s survey is ready.
              </p>
            </div>
          )}
          <p className="mt-6 text-center text-sm text-[#3d3157]/65">
            Need the full form instead?{" "}
            <Link href="#contact-form" className="font-bold text-violet hover:text-[#6d28d9]">
              Open Contact Form
              <ArrowRight className="ml-1 inline h-4 w-4" />
            </Link>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
