"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";
import { HeroSlideshow } from "@/components/best/HeroSlideshow";
import { BrandLogo } from "@/components/ui/BrandLogo";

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
    <section className="relative min-h-[70svh] overflow-hidden bg-white text-white">
      <div ref={gridRef} className="absolute inset-0 bg-grid-fade bg-[length:44px_44px] opacity-45" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(124,58,237,0.34),transparent_30%),radial-gradient(circle_at_82%_18%,rgba(255,255,255,0.70),transparent_38%),linear-gradient(105deg,rgba(255,255,255,0.96)_0%,rgba(245,239,255,0.88)_44%,rgba(106,45,210,0.78)_100%)]" />
      <div ref={sweepRef} className="absolute left-[-45%] top-0 h-full w-[38%] rotate-12 bg-gradient-to-r from-transparent via-white/50 to-transparent blur-xl" />

      <div className="container-px relative z-10 mx-auto grid min-h-[70svh] max-w-7xl items-center gap-8 pb-28 pt-8 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <Link href="/" className="mb-7 inline-flex items-center gap-3 rounded-full border border-violet/20 bg-white/78 px-3 py-2 text-ink shadow-glow backdrop-blur-xl">
            <BrandLogo size={44} showLabel labelClassName="pr-2 text-ink" />
          </Link>
          <div className="inline-flex rounded-full border border-violet/20 bg-white/70 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-violet shadow-[0_0_34px_rgba(124,58,237,0.18)] backdrop-blur">
            Modern payment ecosystem
          </div>
          <h1 className="mt-6 text-balance text-4xl font-black leading-[0.96] tracking-tight text-[#190b35] sm:text-5xl lg:text-6xl">
            The Convergence of Modern Payments Solutions
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-lg font-semibold leading-8 text-violet sm:text-xl">
            Built on Experience, Driven by Agility, Ready for Any Scale.
          </p>
          <p className="mt-3 max-w-2xl text-base font-medium leading-8 text-[#2a1a45]">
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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[-1px] z-[6] h-32 text-white sm:h-40 lg:h-44"
      >
        <svg className="h-full w-full" viewBox="0 0 1440 220" preserveAspectRatio="none">
          <path
            fill="currentColor"
            d="M0,138 C118,112 256,78 398,54 C522,33 618,52 746,65 C940,84 1102,107 1276,119 C1352,124 1404,128 1440,132 L1440,220 L0,220 Z"
          />
        </svg>
      </div>
    </section>
  );
}

function HeroButton({ href, children, variant }: { href: string; children: React.ReactNode; variant: "solid" | "glass" }) {
  return (
    <motion.span whileHover={{ y: -5, scale: 1.025 }} whileTap={{ scale: 0.97 }} className="group inline-flex w-full sm:w-auto">
      <Link
        href={href}
        className={`focus-ring relative inline-flex min-h-14 w-full items-center justify-center gap-2 overflow-hidden rounded-full px-7 text-sm font-black transition sm:w-auto ${
          variant === "solid"
            ? "bg-violet text-white shadow-glow hover:bg-[#6d28d9]"
            : "border border-violet/24 bg-white/70 text-violet shadow-soft backdrop-blur-xl hover:bg-white"
        }`}
      >
        <span className="absolute inset-y-0 left-[-42%] w-1/3 rotate-12 bg-gradient-to-r from-transparent via-white/50 to-transparent blur-sm transition duration-700 group-hover:left-[120%]" />
        <span className="relative z-10">{children}</span>
        <ArrowRight className="relative z-10 h-4 w-4 transition group-hover:translate-x-1" />
      </Link>
    </motion.span>
  );
}
