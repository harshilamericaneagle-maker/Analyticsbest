"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function MovingDivider() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!trackRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(".divider-chip", {
        xPercent: -50,
        duration: 18,
        repeat: -1,
        ease: "none"
      });
      gsap.to(".divider-glow", {
        xPercent: 120,
        duration: 5,
        repeat: -1,
        ease: "power2.inOut"
      });
    }, trackRef);
    return () => ctx.revert();
  }, []);

  const labels = ["CUSTOM CARDS", "DIGITAL WALLETS", "DONATION FLOWS", "POS REPORTING", "COMPLIANCE", "PAYMENT INFRASTRUCTURE"];

  return (
    <section ref={trackRef} className="relative overflow-hidden border-y border-white/10 bg-white py-5 text-ink">
      <div className="divider-glow absolute left-[-30%] top-0 h-full w-1/3 bg-gradient-to-r from-transparent via-violet/30 to-transparent blur-md" />
      <div className="flex whitespace-nowrap">
        {[0, 1].map((set) => (
          <div key={set} className="divider-chip flex min-w-full items-center justify-around gap-8 px-4">
            {labels.map((label) => (
              <span key={`${set}-${label}`} className="inline-flex items-center gap-3 text-sm font-black tracking-[0.18em]">
                <span className="h-2 w-2 rounded-full bg-violet shadow-[0_0_18px_rgba(155,92,255,0.8)]" />
                {label}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
