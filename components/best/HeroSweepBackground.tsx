"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { twMerge } from "tailwind-merge";

export function HeroSweepBackground({
  className,
  gridOpacity = 35,
  sweepOpacity = 45
}: {
  className?: string;
  gridOpacity?: number;
  sweepOpacity?: number;
}) {
  const sweepRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sweepRef.current || !gridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(sweepRef.current, {
        xPercent: 130,
        duration: 5.5,
        repeat: -1,
        ease: "power2.inOut"
      });
      gsap.to(gridRef.current, {
        backgroundPosition: "120px 80px",
        duration: 9,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className={twMerge("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden>
      <div
        ref={gridRef}
        className="absolute inset-0 bg-grid-fade bg-[length:44px_44px]"
        style={{ opacity: gridOpacity / 100 }}
      />
      <div
        ref={sweepRef}
        className="absolute left-[-45%] top-0 h-full w-[38%] rotate-12 bg-gradient-to-r from-transparent via-white/50 to-transparent blur-xl"
        style={{ opacity: sweepOpacity / 100 }}
      />
    </div>
  );
}
