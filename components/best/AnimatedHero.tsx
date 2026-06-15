"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { twMerge } from "tailwind-merge";
import { ArrowRight } from "lucide-react";
import { SectionWave } from "@/components/best/SectionWave";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { site } from "@/data/site";

export function AnimatedHero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.playbackRate = 0.75;
    video.defaultMuted = true;
    video.muted = true;

    let loadTimer: NodeJS.Timeout;

    const startVideoLoading = () => {
      // Settle CPU/layout for 200ms after load finishes
      loadTimer = setTimeout(() => {
        if (!videoRef.current) return;

        const mp4 = document.createElement("source");
        mp4.src = "/videos/hero-bg.mp4";
        mp4.type = "video/mp4";

        const mov = document.createElement("source");
        mov.src = "/videos/hero-bg.mov";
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
    <section className="relative min-h-[70vh] overflow-x-clip overflow-y-visible bg-[#090514] text-white">
      {/* Background Video */}
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        poster="/videos/hero-poster.jpg"
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none blur-[4px]"
      />

      <div className="container-px nav-clearance relative z-10 mx-auto flex flex-col justify-center min-h-[70vh] max-w-7xl pb-28">
        <motion.div 
          className="max-w-6xl w-full"
          initial={{ opacity: 0, y: 24 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.7 }}
        >
          <h1 className="mt-6 heading-hero text-balance text-white">Where Modern Payment Solutions Converge</h1>
          <p className="mt-5 max-w-6xl text-pretty text-white font-semibold text-lg leading-relaxed">
            A full suite of payment technology solutions designed around program needs, including custom card programs,
            donation platforms, custom POS systems, gaming e-wallets, and compliance reporting tools under one roof.
          </p>
          <p className="mt-4 max-w-6xl text-pretty text-lg font-bold text-violet-300">
            Built on Experience. Ready to Scale.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <HeroButton href="/products" variant="solid">
              Explore Products
            </HeroButton>
            <HeroButton href="/contact" variant="glass">
              Let&apos;s Connect
            </HeroButton>
          </div>
        </motion.div>
      </div>
      <SectionWave tone="band-pink" height="h-32 sm:h-40 lg:h-44" className="z-[6]" />
    </section>
  );
}

function HeroButton({ href, children, variant }: { href: string; children: React.ReactNode; variant: "solid" | "glass" }) {
  const classes =
    variant === "solid"
      ? twMerge(premiumButtonLayout, premiumButtonSizes.lg, "w-full sm:w-auto")
      : "focus-ring inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 text-sm font-bold text-white shadow-soft backdrop-blur-xl transition hover:bg-white/20 sm:w-auto";

  return (
    <Link href={href} className={classes}>
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
        <ArrowRight className="h-4 w-4" />
      </span>
    </Link>
  );
}
