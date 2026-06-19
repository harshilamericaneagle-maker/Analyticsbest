"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export const HERO_SLIDES = [
  {
    src: "/images/hero-slides/custom-card-programs.png",
    alt: "Custom Card Programs — consider us your card program architect"
  },
  {
    src: "/images/hero-slides/donations-platform.png",
    alt: "Donations Platform — give with impact at paymydonation.com"
  },
  {
    src: "/images/hero-slides/dubhub-wallet.png",
    alt: "DubHub E-Wallet — minimalist virtual wallets & push payouts"
  },
  {
    src: "/images/hero-slides/pos-reporting-slide.png",
    alt: "POS & Reporting Systems — cash reconciliation, retail POS & CTR reporting"
  }
] as const;

const SLIDE_INTERVAL_MS = 5000;
const PROGRESS_TICK_MS = 100;

const SLIDE_TRANSITION = {
  x: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] as const },
  opacity: { duration: 0.3, ease: "easeOut" as const }
};

export function HeroSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isHovered, setIsHovered] = useState(false);
  const [progress, setProgress] = useState(0);
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    startTimeRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (isHovered) return;

    const id = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      setProgress(Math.min(elapsed / SLIDE_INTERVAL_MS, 1));
    }, PROGRESS_TICK_MS);

    return () => clearInterval(id);
  }, [isHovered]);

  useEffect(() => {
    if (isHovered) return;

    const id = setInterval(() => {
      setDirection(1);
      setActiveIndex((c) => (c + 1) % HERO_SLIDES.length);
      setProgress(0);
      startTimeRef.current = Date.now();
    }, SLIDE_INTERVAL_MS);

    return () => clearInterval(id);
  }, [isHovered]);

  const goTo = useCallback((index: number) => {
    setActiveIndex((currentActiveIndex) => {
      if (index === currentActiveIndex) return currentActiveIndex;
      setDirection(index > currentActiveIndex ? 1 : -1);
      setProgress(0);
      startTimeRef.current = Date.now();
      return index;
    });
  }, []);

  return (
    <div
      className="relative mx-auto w-full max-w-xl min-w-0 lg:max-w-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden rounded-[2rem] border border-violet/20 bg-[#060b1a] shadow-glow">
        <motion.div
          initial={false}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : -8 }}
          transition={{ duration: 0.22 }}
          className="pointer-events-none absolute top-4 right-4 z-30 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 select-none"
        >
          <span className="flex gap-[3px]">
            <span className="h-3 w-[2px] rounded-full bg-white/80" />
            <span className="h-3 w-[2px] rounded-full bg-white/80" />
          </span>
          <span className="text-[10px] font-black uppercase tracking-wider text-white/60">Paused</span>
        </motion.div>

        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#060b1a]">
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={activeIndex}
              custom={direction}
              variants={{
                enter: (dir: number) => ({
                  x: dir > 0 ? "100%" : "-100%",
                  opacity: 0
                }),
                center: {
                  x: 0,
                  opacity: 1,
                  transition: SLIDE_TRANSITION
                },
                exit: (dir: number) => ({
                  x: dir > 0 ? "-100%" : "100%",
                  opacity: 0,
                  transition: SLIDE_TRANSITION
                })
              }}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0 h-full w-full"
            >
              <Image
                src={HERO_SLIDES[activeIndex].src}
                alt={HERO_SLIDES[activeIndex].alt}
                fill
                priority={activeIndex === 0}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain object-center"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div
          className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2"
          aria-label="Slide indicators"
        >
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={slide.src}
                type="button"
                aria-label={`Go to slide ${index + 1}`}
                aria-current={isActive}
                onClick={() => goTo(index)}
                className={`relative overflow-hidden rounded-full transition-all duration-200 ${
                  isActive ? "h-2 w-14 bg-white/25" : "h-2 w-2 bg-white/35 hover:bg-violet/70"
                }`}
              >
                {isActive ? (
                  <span
                    className="absolute inset-y-0 left-0 rounded-full bg-violet"
                    style={{ width: `${progress * 100}%`, transition: "none" }}
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
