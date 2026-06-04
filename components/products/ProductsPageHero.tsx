"use client";

import Link from "next/link";
import { ArrowRight, CreditCard, Wallet, ShieldCheck, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { site } from "@/data/site";
import { twMerge } from "tailwind-merge";

function FloatingBadge({
  className,
  delay = 0,
  icon,
  label,
  sub
}: {
  className: string;
  delay?: number;
  icon: React.ReactNode;
  label: string;
  sub?: string;
}) {
  return (
    <motion.div
      animate={{ y: [0, -12, 0] }}
      transition={{
        duration: 4.5 + delay,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      className={twMerge(
        "pointer-events-none absolute z-20 flex items-center gap-2.5 rounded-2xl border border-violet/18 bg-white/95 px-4 py-3 shadow-[0_12px_32px_rgba(124,58,237,0.12)] backdrop-blur-sm",
        className
      )}
    >
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet/10 text-violet">
        {icon}
      </div>
      <div>
        <span className="block text-xs font-black text-[#190b35] leading-none">{label}</span>
        {sub && <span className="block text-[10px] font-black text-violet/70 mt-1.5 leading-none">{sub}</span>}
      </div>
    </motion.div>
  );
}

export function ProductsPageHero() {
  return (
    <section className="hero-surface relative min-h-[70vh] overflow-x-clip overflow-y-visible text-[#190b35]">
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

      {/* Floating Badges (clustered on the right to avoid overlapping left-aligned text) */}
      <FloatingBadge 
        className="right-[14%] top-[16%] -rotate-6 hidden lg:flex"
        delay={0}
        icon={<CreditCard className="h-4 w-4" />}
        label="Custom Cards"
        sub="Active Rails"
      />
      <FloatingBadge 
        className="right-[4%] top-[34%] rotate-6 hidden lg:flex"
        delay={0.8}
        icon={<Wallet className="h-4 w-4" />}
        label="DubHub E-Wallet"
        sub="$8,420.00"
      />
      <FloatingBadge 
        className="right-[14%] bottom-[38%] rotate-3 hidden lg:flex"
        delay={1.5}
        icon={<ShieldCheck className="h-4 w-4" />}
        label="Compliance OK"
        sub="AML Audited"
      />
      <FloatingBadge 
        className="right-[6%] bottom-[16%] -rotate-6 hidden lg:flex"
        delay={2.1}
        icon={<BarChart3 className="h-4 w-4" />}
        label="POS Reconciliation"
        sub="100% Audited"
      />

      <div className="container-px nav-clearance relative z-10 mx-auto flex flex-col justify-center min-h-[70vh] max-w-7xl pb-28">
        <motion.div
          className="max-w-5xl w-full"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="heading-hero text-balance text-[#190b35] max-w-5xl">
            A connected payment ecosystem for modern operators.
          </h1>
          <p className="mt-6 max-w-4xl text-body text-pretty font-bold text-[#190b35]/80">
            Floating card processing, programmable wallets, donation flows, POS intelligence, and compliance-ready
            controls — all in one platforms.
          </p>
          <Link href="/contact" className={twMerge(premiumButtonLayout, premiumButtonSizes.sm, "mt-8 inline-flex")}>
            {site.contactLabel} <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
