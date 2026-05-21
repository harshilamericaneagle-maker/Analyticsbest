"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { twMerge } from "tailwind-merge";
import { ArrowRight } from "lucide-react";
import { HeroFintechVisual } from "@/components/best/HeroFintechVisual";
import { HeroSweepBackground } from "@/components/best/HeroSweepBackground";
import { SectionWave } from "@/components/best/SectionWave";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { site } from "@/data/site";

export function AnimatedHero() {
  return (
    <section className="relative min-h-[70svh] overflow-x-clip overflow-y-visible bg-soft-light text-white">
      <HeroSweepBackground gridOpacity={45} sweepOpacity={50} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(124,58,237,0.38),transparent_30%),radial-gradient(circle_at_82%_18%,rgba(236,230,248,0.72),transparent_38%),linear-gradient(105deg,rgba(236,230,248,0.96)_0%,rgba(220,211,239,0.90)_44%,rgba(91,33,182,0.82)_100%)]" />

      <div className="container-px nav-clearance relative z-0 mx-auto grid min-h-[70svh] max-w-7xl grid-cols-1 items-center gap-8 pb-28 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="inline-flex rounded-full border border-violet/20 bg-white/70 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-violet shadow-[0_0_34px_rgba(124,58,237,0.18)] backdrop-blur">
            Modern payment ecosystem
          </div>
          <h1 className="mt-6 heading-hero text-balance text-[#190b35]">The Convergence of Modern Payments</h1>
          <p className="mt-5 max-w-2xl text-pretty text-body">
            A full suite of payment platforms including custom card programs, donation platforms, custom POS systems,
            gaming e-wallets, and compliance reporting tools under one roof.
          </p>
          <p className="mt-4 max-w-2xl text-pretty text-body font-semibold text-violet">
            Built on Experience. Driven by Agility. Ready for Any Scale.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <HeroButton href="/products" variant="solid">
              Explore Products
            </HeroButton>
            <HeroButton href="/contact" variant="glass">
              {site.contactLabel}
            </HeroButton>
          </div>
        </motion.div>

        <HeroFintechVisual />
      </div>
      <SectionWave tone="band-pink" height="h-32 sm:h-40 lg:h-44" className="z-[6]" />
    </section>
  );
}

function HeroButton({ href, children, variant }: { href: string; children: React.ReactNode; variant: "solid" | "glass" }) {
  const classes =
    variant === "solid"
      ? twMerge(premiumButtonLayout, premiumButtonSizes.lg, "w-full sm:w-auto")
      : "focus-ring inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full border border-violet/24 bg-white/70 px-7 text-sm font-bold text-violet shadow-soft backdrop-blur-xl transition hover:bg-white sm:w-auto";

  return (
    <Link href={href} className={classes}>
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
        <ArrowRight className="h-4 w-4" />
      </span>
    </Link>
  );
}
