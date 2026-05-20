"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Building2, Code2, CreditCard, Sparkles, TrendingUp, Wallet } from "lucide-react";
import { journey } from "@/data/journey";

const eraIcons = [Building2, Code2, CreditCard, TrendingUp, Wallet, Sparkles] as const;

export function JourneyHistory() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = journey[activeIndex];
  const ActiveIcon = eraIcons[activeIndex] ?? Sparkles;

  return (
    <section className="relative bg-soft pb-0">
      <div className="container-px mx-auto max-w-7xl pt-24 pb-16 sm:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow-violet">Our journey</p>
          <h2 className="mt-3 heading-section text-balance text-[#190b35]">Four decades of building what&apos;s next</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#3d3157]/70">
            From early software for currency exchanges to modern wallet and card programs — select any era to read how BEST evolved.
          </p>
          <p className="mt-6 text-sm font-black tabular-nums tracking-[0.2em] text-violet">
            {journey[0].year} — {journey[journey.length - 1].year}
          </p>
        </div>

        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
          role="tablist"
          aria-label="Company history by year"
        >
          {journey.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={item.year}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`journey-panel-${item.year}`}
                onClick={() => setActiveIndex(index)}
                className={`rounded-full px-4 py-2.5 text-sm font-black tabular-nums transition-all focus-ring sm:px-5 ${
                  isActive
                    ? "bg-violet text-white shadow-[0_8px_28px_rgba(124,58,237,0.35)]"
                    : "border border-violet/20 bg-white/90 text-[#3d3157]/70 hover:border-violet/40 hover:text-[#190b35]"
                }`}
              >
                {item.year}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            key={active.year}
            id={`journey-panel-${active.year}`}
            role="tabpanel"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-[2rem] border border-violet/16 bg-white shadow-[0_24px_80px_rgba(91,33,182,0.14)]"
          >
            <div
              className="h-2 w-full"
              style={{ background: `linear-gradient(90deg, ${active.accent}, #7c3aed)` }}
              aria-hidden
            />
            <div className="grid gap-8 p-8 sm:p-10 lg:grid-cols-[auto_1fr] lg:items-start lg:gap-10">
              <div className="flex items-start gap-5 lg:flex-col lg:items-center lg:text-center">
                <span
                  className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl text-2xl font-black text-white shadow-lg sm:h-24 sm:w-24"
                  style={{ background: `linear-gradient(135deg, ${active.accent}, #7c3aed)` }}
                >
                  {active.year}
                </span>
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet/12 bg-[#f5f2fb] text-violet lg:mx-auto"
                  aria-hidden
                >
                  <ActiveIcon className="h-6 w-6" />
                </span>
              </div>
              <div>
                <p className="text-sm font-black uppercase tracking-[0.2em] text-violet">Chapter {activeIndex + 1}</p>
                <h3 className="mt-2 text-2xl font-black leading-tight text-[#190b35] sm:text-3xl">{active.title}</h3>
                <p className="mt-4 text-base leading-8 text-[#3d3157]/75">{active.copy}</p>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {journey.map((item, index) => {
            const isActive = index === activeIndex;
            const Icon = eraIcons[index] ?? Sparkles;
            return (
              <button
                key={item.year}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`surface-card group w-full p-6 text-left transition-all focus-ring ${
                  isActive
                    ? "ring-2 ring-violet ring-offset-2 ring-offset-[#dcd3ef]"
                    : "hover:border-violet/35 hover:shadow-[0_12px_40px_rgba(124,58,237,0.1)]"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl text-white"
                    style={{ background: `linear-gradient(135deg, ${item.accent}, #7c3aed)` }}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-lg font-black tabular-nums text-[#190b35]">{item.year}</span>
                </div>
                <h4 className="mt-4 text-lg font-black leading-snug text-[#190b35] group-hover:text-violet">{item.title}</h4>
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-theme">{item.copy}</p>
              </button>
            );
          })}
        </div>
      </div>

      <svg
        className="relative z-10 h-28 w-full text-white sm:h-36"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0,44 C130,74 270,106 418,124 C548,140 642,126 780,112 C966,92 1116,70 1280,58 C1358,52 1408,48 1440,44 L1440,180 L0,180 Z"
        />
      </svg>
    </section>
  );
}
