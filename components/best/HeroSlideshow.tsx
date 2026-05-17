"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

/** Replace these paths with your three hero slide images in /public/images/best/ */
export const HERO_SLIDES = [
  { src: "/images/best/products-card.jpeg", alt: "BEST payment products" },
  { src: "/images/best/about-card.jpeg", alt: "About BEST Financial Technologies" },
  { src: "/images/best/contact-card.jpeg", alt: "Contact BEST Financial Technologies" }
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
    <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.12 }}
        className="relative overflow-hidden rounded-[2rem] border border-white/50 bg-white/35 shadow-glow backdrop-blur-xl"
      >
        <motion.div className="relative aspect-[4/3] w-full sm:aspect-[16/10] lg:min-h-[430px] lg:aspect-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.src}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.65, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={activeIndex === 0}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(255,255,255,0.15),rgba(124,58,237,0.12))]" />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <div
          className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2"
          aria-label="Slide indicators"
        >
          {HERO_SLIDES.map((item, index) => (
            <button
              key={item.src}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === activeIndex}
              onClick={() => setActiveIndex(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === activeIndex ? "w-8 bg-violet" : "w-2 bg-white/70 hover:bg-violet/60"
              }`}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
