"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export const HERO_SLIDES = [
  { src: "/images/hero-slides/dubhub-wallet.png", alt: "DubHub E-Wallet — A simple easy to use wallet for receiving & Sending funds with power" },
  { src: "/images/hero-slides/customize-card.png", alt: "Customize Card — design cards your way" },
  { src: "/images/hero-slides/donation-platform.png", alt: "Custom Donation Platform — Donations with Impact." }
] as const;

const SLIDE_INTERVAL_MS = 5000;

export function HeroSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 for right-to-left (next), -1 for left-to-right (prev)

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setActiveIndex((current) => (current + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  const handleDotClick = (index: number) => {
    if (index === activeIndex) return;
    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  // Slide translation variants
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? "100%" : "-100%",
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir: number) => ({
      x: dir > 0 ? "-100%" : "100%",
      opacity: 0
    })
  };

  return (
    <div className="relative mx-auto w-full max-w-xl min-w-0 lg:max-w-none">
      <div className="relative overflow-hidden rounded-[2rem] border border-violet/20 bg-[#060b1a] shadow-glow">
        {/* Container is set to an exact 3:2 aspect ratio matching the mockup dimensions (1536x1024) */}
        <div className="relative aspect-[3/2] w-full overflow-hidden">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={activeIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.5 }
              }}
              className="absolute inset-0 w-full h-full"
            >
              <Image
                src={HERO_SLIDES[activeIndex].src}
                alt={HERO_SLIDES[activeIndex].alt}
                fill
                priority={true}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 z-20" aria-label="Slide indicators">
          {HERO_SLIDES.map((item, index) => (
            <button
              key={item.src}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === activeIndex}
              onClick={() => handleDotClick(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === activeIndex ? "w-8 bg-violet" : "w-2 bg-white/40 hover:bg-violet/70"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}



