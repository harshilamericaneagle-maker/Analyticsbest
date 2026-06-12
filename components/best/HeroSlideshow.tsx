"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export const HERO_SLIDES = [
  { src: "/images/hero-slides/dubhub-wallet.png",     alt: "DubHub E-Wallet — send & receive funds with ease" },
  { src: "/images/hero-slides/customize-card.png",    alt: "Customize Card — design cards your way" },
  { src: "/images/hero-slides/donation-platform.png", alt: "Custom Donation Platform — donations with impact" },
] as const;

const SLIDE_INTERVAL_MS = 5000;

// Smooth ease-out cubic bezier — feels like a premium slider, not a swipe
const SLIDE_TRANSITION = {
  x:       { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] as const },
  opacity: { duration: 0.35, ease: "easeOut" as const },
};

export function HeroSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction,   setDirection]   = useState<1 | -1>(1);
  const [isHovered,   setIsHovered]   = useState(false);
  const [progress,    setProgress]    = useState(0);
  const startTimeRef = useRef<number>(0);
  const rafRef       = useRef<number>(0);

  // Initialize start time on client mount to remain pure during render
  useEffect(() => {
    startTimeRef.current = Date.now();
  }, []);

  /* ── Smooth progress bar via rAF ── */
  useEffect(() => {
    const tick = () => {
      if (!isHovered) {
        const elapsed = Date.now() - startTimeRef.current;
        setProgress(Math.min(elapsed / SLIDE_INTERVAL_MS, 1));
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isHovered]);

  /* ── Auto-advance ── */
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

        {/* ── Pause pill ── */}
        <motion.div
          initial={false}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : -8 }}
          transition={{ duration: 0.22 }}
          className="pointer-events-none absolute top-4 right-4 z-30 flex items-center gap-1.5 rounded-full bg-black/50 backdrop-blur-md px-3 py-1 select-none"
        >
          <span className="flex gap-[3px]">
            <span className="h-3 w-[2px] rounded-full bg-white/80" />
            <span className="h-3 w-[2px] rounded-full bg-white/80" />
          </span>
          <span className="text-[10px] font-black uppercase tracking-wider text-white/60">Paused</span>
        </motion.div>

        {/* ── Slide viewport (clips overflow) ── */}
        <div className="relative aspect-[3/2] w-full overflow-hidden">
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={activeIndex}
              custom={direction}
              variants={{
                enter: (dir: number) => ({
                  x: dir > 0 ? "110%" : "-110%",
                  opacity: 0,
                  filter: "blur(16px)"
                }),
                center: {
                  x: 0,
                  opacity: 1,
                  filter: ["blur(16px)", "blur(12px)", "blur(0px)"],
                  transition: {
                    x: { duration: 0.8, ease: [0.25, 1, 0.5, 1] },
                    filter: { times: [0, 0.4, 1], duration: 0.8, ease: "easeOut" },
                    opacity: { duration: 0.6, ease: "easeOut" }
                  }
                },
                exit: (dir: number) => ({
                  x: [0, 0, dir > 0 ? "-110%" : "110%"],
                  opacity: [1, 0.8, 0],
                  filter: ["blur(0px)", "blur(16px)", "blur(16px)"],
                  transition: {
                    x: { times: [0, 0.35, 1], duration: 0.8, ease: "easeInOut" },
                    filter: { times: [0, 0.35, 1], duration: 0.8, ease: "easeIn" },
                    opacity: { times: [0, 0.35, 1], duration: 0.8, ease: "easeIn" }
                  }
                })
              }}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0 w-full h-full"
            >
              <Image
                src={HERO_SLIDES[activeIndex].src}
                alt={HERO_SLIDES[activeIndex].alt}
                fill
                priority={activeIndex === 0}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Progress-pill dots ── */}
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
                className={`relative overflow-hidden rounded-full transition-all duration-300 ${
                  isActive
                    ? "h-2 w-14 bg-white/25"
                    : "h-2 w-2  bg-white/35 hover:bg-violet/70"
                }`}
              >
                {isActive && (
                  <span
                    className="absolute inset-y-0 left-0 rounded-full bg-violet"
                    style={{ width: `${progress * 100}%`, transition: "none" }}
                  />
                )}
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
}
