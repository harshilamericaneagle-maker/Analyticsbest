"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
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
    <section className="relative min-h-screen overflow-hidden bg-ink text-white">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover opacity-42 mix-blend-screen"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source src="/videos/hero-dream.mp4" type="video/mp4" />
        <source src="/videos/hero-neon.webm" type="video/webm" />
      </video>
      <div ref={gridRef} className="absolute inset-0 bg-grid-fade bg-[length:44px_44px] opacity-70" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(255,255,255,0.16),transparent_26%),radial-gradient(circle_at_82%_18%,rgba(155,92,255,0.42),transparent_36%),linear-gradient(180deg,rgba(5,8,22,0.38),#050816_86%)]" />
      <div ref={sweepRef} className="absolute left-[-45%] top-0 h-full w-[38%] rotate-12 bg-gradient-to-r from-transparent via-white/18 to-transparent blur-xl" />

      <div className="container-px relative mx-auto grid min-h-screen max-w-7xl items-center gap-12 pb-20 pt-32 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-white shadow-[0_0_34px_rgba(255,255,255,0.16)]">
            Cyber-payment ecosystem
          </div>
          <h1 className="mt-7 text-balance text-5xl font-black leading-[0.96] tracking-tight sm:text-6xl lg:text-7xl">
            Where Payment Solutions Converge
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-xl font-semibold leading-9 text-white/72">
            Built on Experience, Driven by Agility, Ready for Any Scale.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-8 text-white/58">
            BEST Financial Technologies connects custom card programs, digital wallets, donation platforms, POS reporting,
            and compliance-minded payment infrastructure into one future-ready experience.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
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
          className="relative min-h-[520px]"
        >
          <OrbitalCard className="left-2 top-20" icon={CreditCard} label="Card program" value="84K active cards" delay={0} />
          <OrbitalCard className="right-4 top-8" icon={WalletCards} label="Wallet rail" value="$3.2M loaded" delay={0.4} />
          <OrbitalCard className="bottom-20 left-24" icon={BadgeDollarSign} label="Donations" value="97.4% cleared" delay={0.8} />
          <div className="absolute inset-x-10 top-28 rounded-[2rem] border border-white/14 bg-white/[0.07] p-5 shadow-glow backdrop-blur-2xl">
            <div className="rounded-[1.5rem] border border-white/10 bg-ink/70 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-white/74">Payment command center</p>
                  <p className="mt-2 text-4xl font-black">$12.8M</p>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-black text-white">Live</span>
              </div>
              <div className="mt-8 grid grid-cols-7 items-end gap-2">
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
              <div className="mt-7 grid gap-3">
                {["CAMS review queue clean", "Wallet settlement synced", "POS reporting updated"].map((item) => (
                  <div key={item} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm">
                    <span className="text-white/72">{item}</span>
                    <span className="font-black text-white">OK</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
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
            ? "bg-white text-ink shadow-glow hover:bg-brand-100"
            : "border border-white/24 bg-white/10 text-white shadow-soft backdrop-blur-xl hover:bg-white/16"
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
      className={`absolute z-10 w-56 rounded-[1.25rem] border border-white/14 bg-white/[0.08] p-4 shadow-glow backdrop-blur-xl ${className}`}
    >
      <Icon className="h-5 w-5 text-white" />
      <p className="mt-4 text-xs font-black uppercase tracking-[0.14em] text-white/50">{label}</p>
      <p className="mt-1 text-lg font-black text-white">{value}</p>
    </motion.div>
  );
}
