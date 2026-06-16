"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionWave } from "@/components/best/SectionWave";
import { ProductPanelVisual } from "@/components/best/ProductPanelVisual";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { FintechAmbientBg } from "@/components/ui/FintechAmbientBg";
import { bandContentPad, bandContentWrap, bandDark, bandSectionBase, bandTopPad } from "@/components/best/section-band";

const panels = [
  {
    title: "Custom Card Programs",
    description: "Custom solutions built around your program needs, including virtual, physical, GPR, and single-load card programs.",
    href: "/products/custom-card-programs",
    accent: "from-aqua via-violet to-brand-700",
    visual: "cards" as const,
    ctaText: "Explore Card Programs",
    video: "card",
    glowClass: "shadow-[0_0_0_1.5px_rgba(6,182,212,0.45),0_0_40px_rgba(6,182,212,0.32)]",
    shadowColor: "rgba(6, 182, 212, 0.28)",
    borderHoverClass: "hover:border-cyan-400/40"
  },
  {
    title: "Custom Donation Platform",
    description: "A robust donations platform with built-in text capabilities and reporting to track your donations across multiple campaigns.",
    href: "/products/custom-donation-platform",
    accent: "from-plasma via-violet to-[#c084fc]",
    visual: "donations" as const,
    ctaText: "Explore Donation Platform",
    video: "donation",
    glowClass: "shadow-[0_0_0_1.5px_rgba(236,72,153,0.45),0_0_40px_rgba(236,72,153,0.32)]",
    shadowColor: "rgba(236, 72, 153, 0.28)",
    borderHoverClass: "hover:border-pink-400/40"
  },
  {
    title: "DubHub E-Wallet",
    description: "A streamlined wallet experience for receiving, sending, linking accounts, and creating virtual cards on the fly.",
    href: "/products/dubhub-ewallet",
    accent: "from-violet via-aqua to-[#7dd3fc]",
    visual: "wallet" as const,
    ctaText: "Explore DubHub E-Wallet",
    video: "wallet",
    glowClass: "shadow-[0_0_0_1.5px_rgba(139,92,246,0.45),0_0_40px_rgba(139,92,246,0.32)]",
    shadowColor: "rgba(139, 92, 246, 0.28)",
    borderHoverClass: "hover:border-violet-400/40"
  },
  {
    title: "Comprehensive Point of Sale Solutions",
    description: "POS solutions for cannabis, retail, MSB's and Currency Transaction Reporting.",
    href: "/products/complete-point-of-sale-systems",
    accent: "from-brand-700 via-violet to-plasma",
    visual: "reporting" as const,
    ctaText: "Explore POS Systems",
    video: "pos",
    glowClass: "shadow-[0_0_0_1.5px_rgba(99,102,241,0.45),0_0_40px_rgba(99,102,241,0.32)]",
    shadowColor: "rgba(99, 102, 241, 0.28)",
    borderHoverClass: "hover:border-indigo-400/40"
  }
];

const getCardVariants = (shadowColor: string) => ({
  rest: { y: 0, scale: 1, boxShadow: "0 0 0 rgba(0, 0, 0, 0)" },
  hover: {
    y: -4,
    scale: 1,
    boxShadow: `0 18px 45px ${shadowColor}`,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
  }
});

const glowVariants = {
  rest: { opacity: 0 },
  hover: { opacity: 1, transition: { duration: 0.25 } }
};

const gradientVariants = {
  rest: { opacity: 0.55 },
  hover: { opacity: 1, transition: { duration: 0.35 } }
};

const contentVariants = {
  rest: { y: 0 },
  hover: { y: -4, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }
};

const ctaVariants = {
  rest: { opacity: 0, y: 18 },
  hover: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 320, damping: 22, delay: 0.05 } }
};

export function ProductPanels() {
  return (
    <section id="service-offerings" className={`${bandSectionBase} ${bandDark} pb-0 ${bandTopPad}`}>
      <FintechAmbientBg variant="subtle" />
      <div className={`${bandContentWrap} ${bandContentPad}`}>
        <ScrollReveal className="max-w-3xl">
          <h2 className="heading-section text-balance">Explore the platforms that power modern payments.</h2>
          <p className="mt-5 text-body">
            Click to explore.
          </p>
        </ScrollReveal>
        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {panels.map((panel, index) => (
            <ScrollReveal key={panel.title} delay={index * 0.1}>
              <ProductPanelCard panel={panel} />
            </ScrollReveal>
          ))}
        </div>
      </div>
      <SectionWave tone="band-pink" />
    </section>
  );
}

function ProductPanelCard({ panel }: { panel: (typeof panels)[number] }) {
  const hasVideo = "video" in panel && !!panel.video;
  const videoKey = hasVideo ? (panel as any).video : null;
  const dynamicCardVariants = getCardVariants(panel.shadowColor);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  const [inView, setInView] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (!("IntersectionObserver" in window)) {
      const timer = setTimeout(() => setInView(true), 0);
      return () => clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    if (cardRef.current) {
      observer.observe(cardRef.current);
    }
    return () => observer.disconnect();
  }, []);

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
        mp4.src = `/videos/${videoKey}-bg.mp4`;
        mp4.type = "video/mp4";

        const mov = document.createElement("source");
        mov.src = `/videos/${videoKey}-bg.mov`;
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
  }, [inView, videoKey]);

  return (
    <Link href={panel.href} className="block h-full outline-none">
      <motion.div
        ref={cardRef}
        initial="rest"
        whileHover="hover"
        animate="rest"
        variants={dynamicCardVariants}
        className={`relative flex h-full min-h-[420px] flex-col overflow-hidden rounded-[2rem] border p-6 transition-all duration-300 ${
          hasVideo
            ? videoKey === "donation"
              ? `bg-[#1c2b48] border-white/10 ${panel.borderHoverClass}`
              : `bg-[#0f0a21] border-white/10 ${panel.borderHoverClass}`
            : `bg-white border-violet/14 ${panel.borderHoverClass}`
        }`}
      >
        <motion.div
          variants={glowVariants}
          className={`pointer-events-none absolute -inset-px rounded-[2rem] ${panel.glowClass}`}
          aria-hidden
        />
        {!hasVideo && (
          <motion.div
            variants={gradientVariants}
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(155deg,rgba(255,255,255,0.98)_0%,rgba(244,239,255,0.88)_45%,rgba(124,58,237,0.14)_100%)]"
            aria-hidden
          />
        )}

        {hasVideo && videoKey && (
          <>
            {inView ? (
              <video
                ref={videoRef}
                muted
                loop
                playsInline
                preload="none"
                poster={`/videos/${videoKey}-poster.jpg`}
                className={`absolute pointer-events-none rounded-[2rem] ${
                  videoKey === "donation"
                    ? "-inset-y-[1px] left-1/2 -translate-x-1/2 w-[210%] h-[calc(100%+2px)] object-contain bg-[#1c2b48]"
                    : "-inset-[1px] w-[calc(100%+2px)] h-[calc(100%+2px)] object-cover"
                }`}
              />
            ) : (
              <Image
                src={`/videos/${videoKey}-poster.jpg`}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 300px"
                priority={videoKey === "card"}
                className={`absolute -inset-[1px] w-[calc(100%+2px)] h-[calc(100%+2px)] pointer-events-none rounded-[2rem] ${
                  videoKey === "donation" ? "object-contain bg-[#1c2b48]" : "object-cover"
                } opacity-40`}
              />
            )}
            <div className={`absolute -inset-[1px] pointer-events-none rounded-[2rem] bg-gradient-to-t ${
              videoKey === "donation"
                ? "from-black/75 via-black/15 to-transparent"
                : "from-black/90 via-black/40 to-transparent"
            }`} />
          </>
        )}
        <motion.div
          variants={{ rest: { opacity: 0.7 }, hover: { opacity: 1, transition: { duration: 0.3 } } }}
          className={`pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${panel.accent}`}
          aria-hidden
        />

        <div className="relative flex flex-1 flex-col z-10">
          {/* Monzo-Style Top-Right Circular Arrow Icon */}
          <div className="absolute right-0 top-0 z-20">
            <motion.div
              variants={{
                rest: {
                  scale: 1,
                  backgroundColor: hasVideo ? "rgba(255, 255, 255, 0.12)" : "rgba(124, 58, 237, 0.08)",
                  color: hasVideo ? "rgb(255, 255, 255)" : "rgb(124, 58, 237)",
                  borderColor: hasVideo ? "rgba(255, 255, 255, 0.2)" : "rgba(124, 58, 237, 0.15)"
                },
                hover: {
                  scale: 1.1,
                  backgroundColor: hasVideo ? "rgb(255, 255, 255)" : "rgb(124, 58, 237)",
                  color: hasVideo ? "rgb(15, 10, 33)" : "rgb(255, 255, 255)",
                  borderColor: hasVideo ? "rgb(255, 255, 255)" : "rgb(124, 58, 237)",
                  transition: { type: "spring", stiffness: 300, damping: 20 }
                }
              }}
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-200 ${
                hasVideo ? "text-white" : "text-violet"
              }`}
            >
              <motion.span
                variants={{
                  rest: { rotate: 0 },
                  hover: { rotate: -45, transition: { duration: 0.25, ease: "easeOut" } }
                }}
                className="flex items-center justify-center"
              >
                <ArrowRight className="h-5 w-5" />
              </motion.span>
            </motion.div>
          </div>

          {!hasVideo && <ProductPanelVisual visual={panel.visual} />}

          <motion.div variants={contentVariants} className="relative mt-auto">
            <h3 className={`text-2xl font-black leading-tight ${hasVideo ? "text-white" : "text-[#190b35]"}`}>
              {panel.title}
            </h3>
            <p className={`mt-2 text-sm leading-6 ${hasVideo ? "text-purple-100/80" : "text-[#3d3157]/70"}`}>
              {panel.description}
            </p>
            <motion.div variants={ctaVariants} className="mt-3">
              <span className={`inline-flex items-center gap-2 text-sm font-black ${hasVideo ? "text-[#a78bfa] hover:text-[#c084fc]" : "text-violet"}`}>
                {panel.ctaText || "Explore product"} <ArrowRight className="h-4 w-4" />
              </span>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </Link>
  );
}
