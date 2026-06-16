"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { HeroEntrance } from "@/components/animations/HeroEntrance";
import { FintechAmbientBg } from "@/components/ui/FintechAmbientBg";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { site } from "@/data/site";
import { twMerge } from "tailwind-merge";

type BadgeTheme = "violet" | "aqua" | "emerald" | "plasma";

function FloatingBadge({
  className,
  delay = 0,
  icon,
  label,
  sub,
  theme = "violet"
}: {
  className: string;
  delay?: number;
  icon: React.ReactNode;
  label: string;
  sub?: string;
  theme?: BadgeTheme;
}) {
  const styles = {
    violet: {
      shadow: "shadow-[0_16px_40px_rgba(124,58,237,0.22)] hover:shadow-[0_20px_48px_rgba(124,58,237,0.32)]",
      border: "border-violet/24 hover:border-violet/40",
      iconBg: "bg-violet/10 text-violet",
      subText: "text-violet/85",
      accentBg: "from-violet/5 via-white/95 to-white"
    },
    aqua: {
      shadow: "shadow-[0_16px_40px_rgba(6,182,212,0.22)] hover:shadow-[0_20px_48px_rgba(6,182,212,0.32)]",
      border: "border-cyan-400/28 hover:border-cyan-400/50",
      iconBg: "bg-cyan-500/10 text-cyan-600",
      subText: "text-cyan-600/85",
      accentBg: "from-cyan-500/5 via-white/95 to-white"
    },
    emerald: {
      shadow: "shadow-[0_16px_40px_rgba(16,185,129,0.22)] hover:shadow-[0_20px_48px_rgba(16,185,129,0.32)]",
      border: "border-emerald-400/28 hover:border-emerald-400/50",
      iconBg: "bg-emerald-500/10 text-emerald-600",
      subText: "text-emerald-600/85",
      accentBg: "from-emerald-500/5 via-white/95 to-white"
    },
    plasma: {
      shadow: "shadow-[0_16px_40px_rgba(236,72,153,0.22)] hover:shadow-[0_20px_48px_rgba(236,72,153,0.32)]",
      border: "border-pink-400/28 hover:border-pink-400/50",
      iconBg: "bg-pink-500/10 text-pink-600",
      subText: "text-pink-600/85",
      accentBg: "from-pink-500/5 via-white/95 to-white"
    }
  }[theme];

  return (
    <motion.div
      animate={{ y: [0, -22, 0] }}
      transition={{
        duration: 3.0 + delay * 0.5,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      className={twMerge(
        "pointer-events-auto absolute z-20 flex items-center gap-3 rounded-2xl border bg-gradient-to-br px-4 py-3 transition-all duration-300 hover:scale-105 cursor-pointer overflow-hidden",
        styles.border,
        styles.shadow,
        styles.accentBg,
        className
      )}
    >
      {/* Shimmer reflection swipe */}
      <motion.div
        animate={{ x: ["-150%", "150%"] }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          repeatDelay: 2.2 + delay,
          ease: "easeInOut"
        }}
        className="absolute inset-y-0 w-1/2 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none"
      />

      <div className={twMerge("flex h-8 w-8 shrink-0 items-center justify-center rounded-xl", styles.iconBg)}>
        {icon}
      </div>
      <div>
        <span className="block text-xs font-black text-[#190b35] leading-none">{label}</span>
        {sub && <span className={twMerge("block text-[10px] font-black mt-1.5 leading-none", styles.subText)}>{sub}</span>}
      </div>
    </motion.div>
  );
}

export function ProductsPageHero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.playbackRate = 1.25;
    video.defaultMuted = true;
    video.muted = true;

    let loadTimer: NodeJS.Timeout;

    const startVideoLoading = () => {
      // Settle CPU/layout for 200ms after load finishes
      loadTimer = setTimeout(() => {
        if (!videoRef.current) return;

        const mp4 = document.createElement("source");
        mp4.src = "/videos/product-bg.mp4";
        mp4.type = "video/mp4";

        const mov = document.createElement("source");
        mov.src = "/videos/product-bg.mov";
        mov.type = "video/quicktime";

        videoRef.current.appendChild(mp4);
        videoRef.current.appendChild(mov);
        videoRef.current.load();

        const playVideo = () => {
          videoRef.current?.play().catch(() => {
            const forcePlay = () => {
              videoRef.current?.play().catch(() => {});
              window.removeEventListener("touchstart", forcePlay);
            };
            window.addEventListener("touchstart", forcePlay);
          });
        };
        playVideo();
      }, 200);
    };

    if (document.readyState === "complete") {
      startVideoLoading();
    } else {
      window.addEventListener("load", startVideoLoading);
    }

    return () => {
      window.removeEventListener("load", startVideoLoading);
      if (loadTimer) clearTimeout(loadTimer);
    };
  }, []);

  return (
    <section className="hero-surface relative min-h-[70vh] overflow-x-clip overflow-y-visible text-[#190b35]">
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        poster="/videos/product-poster.jpg"
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none opacity-30 blur-[4px]"
      />

      <FintechAmbientBg variant="subtle" />

      <div className="container-px nav-clearance relative z-10 mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-center pb-28">
        <HeroEntrance className="max-w-5xl w-full">
          <h1 className="heading-hero max-w-5xl text-balance text-[#190b35]">
            A connected payment ecosystem for modern operators.
          </h1>
          <p className="mt-6 max-w-4xl text-body text-pretty font-bold leading-relaxed text-[#190b35]/80">
            Floating card processing, programmable wallets, donation flows, POS intelligence, and compliance-ready
            controls — all in one platforms.
          </p>
          <Link href="/contact" suppressHydrationWarning className={twMerge(premiumButtonLayout, premiumButtonSizes.sm, "mt-10 inline-flex")}>
            {site.contactLabel} <ArrowRight className="btn-arrow h-4 w-4" />
          </Link>
        </HeroEntrance>
      </div>
    </section>
  );
}
