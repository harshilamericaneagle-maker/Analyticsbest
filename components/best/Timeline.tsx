"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const steps = [
  ["Foundation", "Payment industry experience becomes the base for scalable card and compliance programs."],
  ["Expansion", "Wallet, donation, and POS reporting concepts converge into a broader payment technology platform."],
  ["CAMS-led compliance", "Risk awareness and credentialed compliance positioning shape the operating model."],
  ["Next ecosystem", "BEST moves toward connected, agile payment infrastructure ready for modern program scale."]
];

export function Timeline() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".timeline-card", {
        opacity: 0,
        y: 42,
        stagger: 0.18,
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 70%"
        }
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="bg-[#070b1d] py-24 text-white">
      <div className="container-px mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-white">Animated timeline</p>
          <h2 className="mt-4 text-balance text-4xl font-black sm:text-5xl">From payment experience to connected infrastructure.</h2>
        </div>
        <div className="relative mt-14 grid gap-5 lg:grid-cols-4">
          <div className="absolute left-0 top-12 hidden h-px w-full bg-gradient-to-r from-white via-violet to-white lg:block" />
          {steps.map(([title, copy], index) => (
            <div key={title} className="timeline-card relative rounded-[1.5rem] border border-white/12 bg-white/[0.05] p-6 shadow-soft backdrop-blur">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-sm font-black text-ink shadow-glow">
                {index + 1}
              </span>
              <h3 className="mt-6 text-2xl font-black">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/62">{copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
