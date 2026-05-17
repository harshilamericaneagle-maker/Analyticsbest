"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ArrowRight, BadgeDollarSign, CreditCard, WalletCards } from "lucide-react";

export function AnimatedHero() {
  const sweepRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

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

  useEffect(() => {
    videoRef.current?.play().catch(() => undefined);
  }, []);

  return (
    <section className="relative min-h-[70svh] overflow-hidden bg-white text-white">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover opacity-55 mix-blend-multiply"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source src="/videos/hero-dream.mp4" type="video/mp4" />
        <source src="/videos/hero-neon.webm" type="video/webm" />
      </video>
      <div ref={gridRef} className="absolute inset-0 bg-grid-fade bg-[length:44px_44px] opacity-45" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(124,58,237,0.34),transparent_30%),radial-gradient(circle_at_82%_18%,rgba(255,255,255,0.70),transparent_38%),linear-gradient(105deg,rgba(255,255,255,0.96)_0%,rgba(245,239,255,0.88)_44%,rgba(106,45,210,0.78)_100%)]" />
      <div ref={sweepRef} className="absolute left-[-45%] top-0 h-full w-[38%] rotate-12 bg-gradient-to-r from-transparent via-white/50 to-transparent blur-xl" />

      <div className="container-px relative z-10 mx-auto grid min-h-[70svh] max-w-7xl items-center gap-8 pb-28 pt-8 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <Link href="/" className="mb-7 inline-flex items-center gap-3 rounded-full border border-violet/20 bg-white/78 px-3 py-2 text-ink shadow-glow backdrop-blur-xl">
            <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl bg-violet text-sm font-black text-white">
              <span className="absolute inset-0 bg-gradient-to-br from-white/20 via-violet to-plasma/35" />
              <span className="relative">BT</span>
            </span>
            <span className="pr-2 text-sm font-black tracking-tight sm:text-base">BEST Financial Technologies</span>
          </Link>
          <div className="inline-flex rounded-full border border-violet/20 bg-white/70 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-violet shadow-[0_0_34px_rgba(124,58,237,0.18)] backdrop-blur">
            Cyber-payment ecosystem
          </div>
          <h1 className="mt-6 text-balance text-4xl font-black leading-[0.96] tracking-tight text-[#190b35] sm:text-5xl lg:text-6xl">
            Where Payment Solutions Converge
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-lg font-semibold leading-8 text-violet sm:text-xl">
            Built on Experience, Driven by Agility, Ready for Any Scale.
          </p>
          <p className="mt-3 max-w-2xl text-base font-medium leading-8 text-[#2a1a45]">
            BEST Financial Technologies connects custom card programs, digital wallets, donation platforms, POS reporting,
            and compliance-minded payment infrastructure into one future-ready experience.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <HeroButton href="/contact" variant="solid">
              Start a project
            </HeroButton>
            <HeroButton href="#gateway" variant="glass">
              Explore products
            </HeroButton>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.12 }}
          className="relative hidden min-h-[430px] lg:block"
        >
          <div className="absolute inset-x-6 top-8 overflow-hidden rounded-[2rem] border border-white/50 bg-white/35 shadow-glow backdrop-blur-xl">
            <Image src="/images/best/products-card.jpeg" alt="" width={900} height={540} priority className="h-[340px] w-full object-cover opacity-80" />
            <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(255,255,255,0.82),rgba(124,58,237,0.22)),radial-gradient(circle_at_70%_20%,rgba(255,255,255,0.5),transparent_30%)]" />
            <div className="absolute left-6 top-6 flex items-center gap-3 rounded-full border border-violet/20 bg-white/78 px-4 py-2 text-ink shadow-soft backdrop-blur-xl">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet text-xs font-black text-white">BT</span>
              <span className="text-sm font-black">BEST Financial Technologies</span>
            </div>
          </div>
          <OrbitalCard className="left-2 top-28" icon={CreditCard} label="Card program" value="84K active cards" delay={0} />
          <OrbitalCard className="right-4 top-0" icon={WalletCards} label="Wallet rail" value="$3.2M loaded" delay={0.4} />
          <OrbitalCard className="bottom-8 left-24" icon={BadgeDollarSign} label="Donations" value="97.4% cleared" delay={0.8} />
          <div className="absolute inset-x-12 bottom-0 rounded-[2rem] border border-white/60 bg-white/72 p-5 shadow-glow backdrop-blur-2xl">
            <div className="rounded-[1.5rem] border border-violet/10 bg-white/80 p-5 text-ink">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-violet">Payment command center</p>
                  <p className="mt-2 text-3xl font-black">$12.8M</p>
                </div>
                <span className="rounded-full bg-violet/10 px-3 py-1 text-sm font-black text-violet">Live</span>
              </div>
              <div className="mt-6 grid grid-cols-7 items-end gap-2">
                {[54, 76, 64, 94, 72, 112, 86].map((height) => (
                  <motion.div
                    key={height}
                    initial={{ height: 24 }}
                    animate={{ height }}
                    transition={{ duration: 0.9, delay: height / 240 }}
                    className="rounded-t-xl bg-gradient-to-t from-violet via-plasma to-white"
                  />
                ))}
              </div>
              <div className="mt-5 grid gap-2">
                {["CAMS review queue clean", "Wallet settlement synced", "POS reporting updated"].map((item) => (
                  <div key={item} className="flex items-center justify-between rounded-2xl border border-violet/10 bg-violet/[0.04] px-4 py-2.5 text-sm">
                    <span className="text-[#3d3157]/[0.72]">{item}</span>
                    <span className="font-black text-violet">OK</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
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

function OrbitalCard({
  className,
  icon: Icon,
  label,
  value,
  delay
}: {
  className: string;
  icon: typeof CreditCard;
  label: string;
  value: string;
  delay: number;
}) {
  return (
    <motion.div
      animate={{ y: [0, -14, 0], rotate: [0, 1.5, 0] }}
      transition={{ repeat: Infinity, duration: 4.6, delay, ease: "easeInOut" }}
      className={`absolute z-10 w-56 rounded-[1.25rem] border border-white/70 bg-white/74 p-4 text-ink shadow-glow backdrop-blur-xl ${className}`}
    >
      <Icon className="h-5 w-5 text-violet" />
      <p className="mt-4 text-xs font-black uppercase tracking-[0.14em] text-violet/60">{label}</p>
      <p className="mt-1 text-lg font-black text-ink">{value}</p>
    </motion.div>
  );
}
