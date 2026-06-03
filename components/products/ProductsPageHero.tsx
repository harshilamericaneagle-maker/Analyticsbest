"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { HeroSweepBackground } from "@/components/best/HeroSweepBackground";
import { HeroFintechVisual } from "@/components/best/HeroFintechVisual";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { site } from "@/data/site";
import { twMerge } from "tailwind-merge";

export function ProductsPageHero() {
  return (
    <section className="hero-surface relative overflow-x-clip overflow-y-visible pb-16 text-[#190b35] sm:pb-20 lg:pb-24">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/videos/product-poster.jpg"
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none opacity-30 blur-sm"
      >
        <source src="/videos/product-bg.mp4" type="video/mp4" />
        <source src="/videos/product-bg.mov" type="video/quicktime" />
      </video>

      <motion.div className="container-px nav-clearance relative z-10 mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="max-w-xl heading-hero text-balance">
            A connected payment ecosystem for modern operators.
          </h1>
          <p className="mt-6 max-w-lg text-body">
            Floating card processing, programmable wallets, donation flows, POS intelligence, and compliance-ready
            controls — all in one platforms.
          </p>
          <Link href="/contact" className={twMerge(premiumButtonLayout, premiumButtonSizes.sm, "mt-8")}>
            {site.contactLabel} <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroFintechVisual />
        </motion.div>
      </motion.div>
    </section>
  );
}
