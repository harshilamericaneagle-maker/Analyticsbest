"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroEntrance } from "@/components/animations/HeroEntrance";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { site } from "@/data/site";
import { twMerge } from "tailwind-merge";

export function ProductsPageHero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.playbackRate = 1.25;

    const playVideo = () => {
      video.play().catch(() => {
        const forcePlay = () => {
          video.play().catch(() => {});
          window.removeEventListener("touchstart", forcePlay);
          window.removeEventListener("click", forcePlay);
        };
        window.addEventListener("touchstart", forcePlay);
        window.addEventListener("click", forcePlay);
      });
    };

    playVideo();
  }, []);

  return (
    <section className="hero-surface relative min-h-[70vh] overflow-x-clip overflow-y-visible text-[#190b35]">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/videos/product-poster.jpg"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-30 blur-[2px] md:blur-[4px]"
      >
        <source src="/videos/product-bg.mp4" type="video/mp4" />
        <source src="/videos/product-bg.mov" type="video/quicktime" />
      </video>

      <div className="container-px nav-clearance relative z-10 mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-center pb-28">
        <HeroEntrance className="max-w-5xl w-full">
          <h1 className="heading-hero max-w-5xl text-balance text-[#190b35]">
            A connected payment ecosystem for modern operators.
          </h1>
          <p className="mt-6 max-w-4xl text-body text-pretty font-bold leading-relaxed text-[#190b35]/80">
            Customizable Card Programs, E-Wallet, Donations Platform, and POS platforms; all built with compliance and
            functionality in mind.
          </p>
          <Link href="/contact" suppressHydrationWarning className={twMerge(premiumButtonLayout, premiumButtonSizes.sm, "mt-10 inline-flex")}>
            {site.contactLabel} <ArrowRight className="btn-arrow h-4 w-4" />
          </Link>
        </HeroEntrance>
      </div>
    </section>
  );
}
