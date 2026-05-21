"use client";

import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { ContactForm } from "@/components/sections/ContactForm";
import { site } from "@/data/site";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { twMerge } from "tailwind-merge";

export function ContactFormSection() {
  return (
    <section id="contact-form" className="scroll-mt-[calc(var(--header-height)+1rem)] bg-soft py-16 text-[#190b35] sm:py-20">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Let&apos;s Connect</p>
            <h2 className="mt-4 heading-section text-balance">Start with a focused first conversation.</h2>
            <p className="mt-5 max-w-lg text-body">
              Tell us what you are building — card programs, wallets, donation flows, or reporting systems — and our team
              will respond with a practical next step.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[2rem] border border-violet/14 bg-white p-8 shadow-[0_20px_60px_rgba(124,58,237,0.12)] lg:sticky lg:top-28"
          >
            <h3 className="text-2xl font-black">Prefer a quick path?</h3>
            <p className="mt-4 text-sm leading-7 text-[#3d3157]/[0.68]">
              Use the intake survey above or reach out directly. Our team responds with a practical next step for your
              payment program.
            </p>
            <div className="mt-8 grid gap-4">
              <Link href="#contact-form" className={twMerge(premiumButtonLayout, premiumButtonSizes.md)}>
                {site.contactLabel} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={site.contactHref}
                className="inline-flex text-base font-black text-violet transition hover:text-[#6d28d9]"
              >
                {site.contactLabel}
              </Link>
              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-violet" />
                <p className="text-sm leading-6 text-[#3d3157]/[0.75]">{site.address}</p>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
