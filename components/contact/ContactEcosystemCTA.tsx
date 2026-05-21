"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { site } from "@/data/site";
import { twMerge } from "tailwind-merge";

export function ContactEcosystemCTA() {
  return (
    <section className="bg-soft pb-24 pt-8 sm:pb-28">
      <div className="container-px mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-[2.5rem] border border-violet/16 bg-white p-8 shadow-[0_24px_80px_rgba(91,33,182,0.14)] sm:p-12 lg:p-14"
        >
          <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Ready for any scale</p>
          <h2 className="mt-4 max-w-3xl heading-section text-balance">Built for modern payment ecosystems.</h2>
          <p className="mt-5 max-w-2xl text-body">
            Scalable infrastructure for card programs, donation platforms, reporting systems, and digital payment
            experiences — let&apos;s map the right path for your program.
          </p>
          <Link href="#contact-form" className={twMerge(premiumButtonLayout, premiumButtonSizes.md, "mt-8")}>
            {site.contactLabel} <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
