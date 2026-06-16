"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import { twMerge } from "tailwind-merge";
import { ArrowRight } from "lucide-react";
import { SectionWave } from "@/components/best/SectionWave";
import { HeroEntrance } from "@/components/animations/HeroEntrance";
import { FintechAmbientBg } from "@/components/ui/FintechAmbientBg";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";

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
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        poster="/videos/hero-poster.jpg"
        className="absolute inset-0 z-0 h-full w-full object-cover pointer-events-none blur-[4px]"
      />

      <FintechAmbientBg variant="hero" className="z-[1]" />

      <div className="container-px nav-clearance relative z-10 mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-center pb-28">
        <HeroEntrance className="max-w-6xl w-full">
          <h1 className="mt-6 heading-hero text-balance text-white">Where Modern Payment Solutions Converge</h1>
          <p className="mt-5 max-w-6xl text-pretty text-lg font-semibold leading-relaxed text-white">
            Multiple platforms, including custom card programs,
            donation platforms, custom POS systems, gaming e-wallets, and compliance reporting tools under one roof.
          </p>
          <p className="mt-4 max-w-6xl text-pretty text-lg font-bold text-violet-300">
            Built on Experience. Ready to Scale.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:gap-3">
            <HeroButton href="/products" variant="solid">
              Explore Products
            </HeroButton>
            <HeroButton href="/contact" variant="glass">
              Let&apos;s Connect
            </HeroButton>
          </div>
        </HeroEntrance>
      </div>
      <SectionWave tone="band-pink" height="h-32 sm:h-40 lg:h-44" className="z-[6]" />
    </section>
  );
}

function HeroButton({ href, children, variant }: { href: string; children: React.ReactNode; variant: "solid" | "glass" }) {
  const classes =
    variant === "solid"
      ? twMerge(premiumButtonLayout, premiumButtonSizes.lg, "w-full sm:w-auto")
      : "focus-ring inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 text-sm font-bold text-white shadow-soft backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/20 active:translate-y-0 active:scale-[0.98] sm:w-auto";

  return (
    <Link href={href} className={classes}>
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
        <ArrowRight className="btn-arrow h-4 w-4" />
      </span>
    </Link>
  );
}
