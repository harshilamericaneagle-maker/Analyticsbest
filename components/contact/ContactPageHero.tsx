"use client";

import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { ContactHeroPanel } from "@/components/contact/ContactHeroPanel";
import { site } from "@/data/site";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { twMerge } from "tailwind-merge";

export function ContactPageHero() {
  return (
    <section className="hero-surface relative overflow-hidden pb-16 text-[#190b35] sm:pb-20 lg:pb-24">
      <motion.div className="container-px nav-clearance relative mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Contact</p>
          <h1 className="mt-5 max-w-xl heading-hero text-balance">Discuss your payment ecosystem</h1>
          <p className="mt-6 max-w-lg text-body">
            Tell us about card programs, wallets, donations, or reporting — we will respond with a clear next step for your
            payment program.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <Link href="#contact-form" className={twMerge(premiumButtonLayout, premiumButtonSizes.sm)}>
              Open full form <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={`mailto:${site.contactEmail}`}
              className="inline-flex items-center gap-2 text-sm font-bold text-violet transition hover:text-[#6d28d9]"
            >
              <Mail className="h-4 w-4" />
              {site.contactEmail}
            </a>
          </div>
          <p className="mt-4 text-sm font-semibold text-[#3d3157]/65">{site.responseTime}</p>
        </motion.div>

        <ContactHeroPanel />
      </motion.div>
    </section>
  );
}
