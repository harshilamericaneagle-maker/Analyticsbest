"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { twMerge } from "tailwind-merge";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";
import { HeroSlideshow } from "@/components/best/HeroSlideshow";
import { SectionWave } from "@/components/best/SectionWave";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";

export function AnimatedHero() {
  const sweepRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sweepRef.current || !gridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(sweepRef.current, {
        xPercent: 130,
        duration: 5.5,
        repeat: -1,
        ease: "power2.inOut"
      });
      gsap.to(gridRef.current, {
        backgroundPosition: "120px 80px",
        duration: 9,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="relative min-h-[70svh] overflow-hidden bg-soft-light text-white">
      <div ref={gridRef} className="absolute inset-0 bg-grid-fade bg-[length:44px_44px] opacity-45" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(124,58,237,0.38),transparent_30%),radial-gradient(circle_at_82%_18%,rgba(236,230,248,0.72),transparent_38%),linear-gradient(105deg,rgba(236,230,248,0.96)_0%,rgba(220,211,239,0.90)_44%,rgba(91,33,182,0.82)_100%)]" />
      <div ref={sweepRef} className="absolute left-[-45%] top-0 h-full w-[38%] rotate-12 bg-gradient-to-r from-transparent via-white/50 to-transparent blur-xl" />

      <div className="container-px relative z-10 mx-auto grid min-h-[70svh] max-w-7xl items-center gap-8 pb-28 pt-8 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <Link href="/" className="mb-7 inline-flex items-center gap-3 rounded-full border border-violet/20 bg-white/78 px-3 py-2 text-ink shadow-glow backdrop-blur-xl">
            <BrandLogo size={44} showLabel labelClassName="pr-2 text-ink" />
          </Link>
          <div className="inline-flex rounded-full border border-violet/20 bg-white/70 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-violet shadow-[0_0_34px_rgba(124,58,237,0.18)] backdrop-blur">
            Modern payment ecosystem
          </div>
          <h1 className="mt-6 heading-hero text-balance text-[#190b35]">
            The Convergence of Modern Payments Solutions
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-body font-semibold text-violet">
            Built on Experience, Driven by Agility, Ready for Any Scale.
          </p>
          <p className="mt-3 max-w-2xl text-pretty text-body">
            A full suite of payment platforms, including custom card programs, donation platforms, custom POS systems,
            gaming e-wallets, and compliance reporting tools under one roof.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <HeroButton href="/contact" variant="solid">
              Contact BEST
            </HeroButton>
            <HeroButton href="#gateway" variant="glass">
              Explore products
            </HeroButton>
          </div>
        </motion.div>

        <HeroSlideshow />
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
