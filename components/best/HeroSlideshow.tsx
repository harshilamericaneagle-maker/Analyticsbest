"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

/** Add slide PNGs to public/images/hero-slides/ with these filenames */
export const HERO_SLIDES = [
  { src: "/images/hero-slides/dubhub-wallet.png", alt: "DubHub E-Wallet — A simple easy to use wallet for receiving & Sending funds with power" },
  { src: "/images/hero-slides/customize-card.png", alt: "Customize Card — design cards your way" },
  { src: "/images/hero-slides/donation-platform.png", alt: "Custom Donation Platforms — Donations with Impact." }
] as const;

const SLIDE_INTERVAL_MS = 5000;

export function HeroSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[activeIndex];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.85, delay: 0.12 }}
      className="relative mx-auto w-full max-w-xl min-w-0 lg:max-w-none"
    >
      <div className="relative overflow-hidden rounded-[2rem] border border-violet/20 bg-[#060b1a] shadow-glow">
        <div className="relative aspect-[4/3] w-full sm:aspect-[16/10] lg:min-h-[430px] lg:aspect-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.src}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={activeIndex === 0}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain object-center p-1"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2" aria-label="Slide indicators">
          {HERO_SLIDES.map((item, index) => (
            <button
              key={item.src}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === activeIndex}
              onClick={() => setActiveIndex(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === activeIndex ? "w-8 bg-violet" : "w-2 bg-white/40 hover:bg-violet/70"
              }`}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
