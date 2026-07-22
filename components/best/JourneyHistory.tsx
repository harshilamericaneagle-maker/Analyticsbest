"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue
} from "framer-motion";
import { Check } from "lucide-react";
import { journey } from "@/data/journey";

const NAV_OFFSET = 120;

function BackgroundAtmosphere() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-cyan-500/20 blur-[100px]" />
      <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-violet/25 blur-[120px]" />
      <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-brand-700/30 blur-[110px]" />
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, rgba(34,242,255,0.35) 0%, transparent 42%), radial-gradient(circle at 80% 70%, rgba(155,92,255,0.3) 0%, transparent 40%)"
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(148,163,184,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.35) 1px, transparent 1px)",
          backgroundSize: "48px 48px"
        }}
      />
      {[
        { top: "12%", left: "18%", delay: 0 },
        { top: "28%", left: "72%", delay: 0.6 },
        { top: "58%", left: "12%", delay: 1.1 },
        { top: "74%", left: "64%", delay: 1.8 },
        { top: "42%", left: "48%", delay: 2.2 }
      ].map((p, i) => (
        <motion.span
          key={i}
          className="absolute h-1 w-1 rounded-full bg-cyan-300/80 shadow-[0_0_12px_rgba(34,211,238,0.9)]"
          style={{ top: p.top, left: p.left }}
          animate={{ opacity: [0.2, 0.9, 0.2], scale: [1, 1.6, 1] }}
          transition={{ duration: 4 + i * 0.4, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

function YearNav({
  activeIndex,
  onSelect
}: {
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <nav
      className="sticky top-28 hidden shrink-0 flex-col gap-2 lg:flex"
      aria-label="Timeline years"
    >
      {journey.map((item, index) => {
        const isActive = index === activeIndex;
        const isComplete = index < activeIndex;
        return (
          <button
            key={item.year}
            type="button"
            onClick={() => onSelect(index)}
            className={`group flex items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-300 focus-ring ${
              isActive
                ? "border-cyan-400/50 bg-white/10 shadow-[0_0_32px_rgba(34,211,238,0.25)]"
                : "border-white/8 bg-white/[0.03] hover:border-cyan-400/30 hover:bg-white/[0.06]"
            }`}
          >
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-xl border text-xs font-black tabular-nums transition-all ${
                isActive
                  ? "border-cyan-300/60 bg-cyan-400/20 text-cyan-200"
                  : isComplete
                    ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
                    : "border-white/15 bg-white/5 text-slate-400"
              }`}
            >
              {isComplete ? <Check className="h-4 w-4" strokeWidth={3} /> : item.year.slice(2)}
            </span>
            <span
              className={`text-sm font-black tabular-nums tracking-wide transition-colors ${
                isActive ? "text-white" : isComplete ? "text-slate-300" : "text-slate-500"
              }`}
            >
              {item.year}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

function MilestoneCard({
  item,
  index,
  setActiveIndex,
  registerRef
}: {
  item: (typeof journey)[number];
  index: number;
  setActiveIndex: (index: number) => void;
  registerRef: (index: number, el: HTMLElement | null) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { margin: "-42% 0px -42% 0px", amount: 0.35 });

  useEffect(() => {
    registerRef(index, ref.current);
  }, [index, registerRef]);

  useEffect(() => {
    if (isInView) setActiveIndex(index);
  }, [isInView, index, setActiveIndex]);

  const Icon = item.icon;

  return (
    <motion.article
      ref={ref}
      id={`milestone-${item.year}`}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: index * 0.04 }}
      className="relative pl-0 lg:pl-4"
    >
      <motion.div
        animate={isInView ? { y: [0, -5, 0] } : { y: 0 }}
        transition={{ duration: 5, repeat: isInView ? Infinity : 0, ease: "easeInOut" }}
        className={`relative overflow-hidden rounded-[1.75rem] border p-6 backdrop-blur-2xl transition-all duration-500 sm:p-8 ${
          isInView
            ? "scale-[1.02] border-cyan-400/45 bg-white/[0.09] shadow-[0_0_60px_var(--glow),0_24px_80px_rgba(0,0,0,0.45)]"
            : "scale-100 border-white/10 bg-white/[0.04] shadow-[0_16px_50px_rgba(0,0,0,0.35)] hover:border-cyan-400/25 hover:bg-white/[0.06]"
        }`}
        style={{ "--glow": item.glow } as React.CSSProperties}
      >
        <div
          className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full blur-3xl"
          style={{ background: item.glow }}
          aria-hidden
        />

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
          <div
            className={`flex shrink-0 items-center justify-center rounded-2xl border transition-all duration-500 ${
              isInView
                ? "h-16 w-16 border-cyan-400/40 bg-gradient-to-br from-cyan-500/25 to-violet/25 shadow-[0_0_28px_rgba(34,211,238,0.35)]"
                : "h-14 w-14 border-white/15 bg-white/5"
            }`}
          >
            <Icon className={`transition-all ${isInView ? "h-8 w-8 text-cyan-200" : "h-6 w-6 text-slate-400"}`} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <motion.span
                layout
                className={`font-black tabular-nums tracking-tight text-white transition-all duration-500 ${
                  isInView ? "text-5xl sm:text-6xl" : "text-4xl sm:text-5xl"
                }`}
                style={{
                  textShadow: isInView ? `0 0 40px ${item.glow}` : "none"
                }}
              >
                {item.year}
              </motion.span>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300/70">
                Milestone {index + 1}
              </span>
            </div>
            <h3 className={`mt-2 font-black leading-tight text-white transition-all ${isInView ? "text-2xl" : "text-xl"}`}>
              {item.title}
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300/90 sm:text-base">{item.tagline}</p>
          </div>
        </div>
      </motion.div>

      {/* Mobile year pill */}
      <div className="mt-3 flex items-center gap-2 lg:hidden">
        <span
          className={`h-2 w-2 rounded-full ${isInView ? "bg-cyan-400 shadow-[0_0_12px_#22d3ee]" : "bg-slate-600"}`}
        />
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">{item.year}</span>
      </div>
    </motion.article>
  );
}

function ProgressTrack({
  progress,
  className = "absolute bottom-0 left-[11px] top-0 hidden w-[3px] overflow-hidden rounded-full bg-white/10 lg:block"
}: {
  progress: MotionValue<number>;
  className?: string;
}) {
  const height = useSpring(useTransform(progress, [0, 1], ["0%", "100%"]), {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001
  });

  return (
    <div className={className}>
      <motion.div
        className="w-full origin-top rounded-full bg-gradient-to-b from-cyan-400 via-brand-600 to-violet"
        style={{
          height,
          boxShadow: "0 0 24px rgba(34,211,238,0.65), 0 0 40px rgba(124,58,237,0.35)"
        }}
      />
    </div>
  );
}

function MobileYearStrip({ activeIndex, onSelect }: { activeIndex: number; onSelect: (i: number) => void }) {
  return (
    <div className="sticky top-[4.5rem] z-20 w-full max-w-full mb-8 overflow-x-auto pb-2 lg:hidden scrollbar-none">
      <div className="flex min-w-max gap-2 rounded-2xl border border-white/10 bg-[#0a1228]/90 p-2 backdrop-blur-xl">
        {journey.map((item, index) => {
          const isActive = index === activeIndex;
          const isComplete = index < activeIndex;
          return (
            <button
              key={item.year}
              type="button"
              onClick={() => onSelect(index)}
              className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-black tabular-nums transition-all focus-ring ${
                isActive
                  ? "bg-cyan-500/20 text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.3)]"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {isComplete && <Check className="h-3.5 w-3.5 text-emerald-400" strokeWidth={3} />}
              {item.year}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function JourneyHistory() {
  const [activeIndex, setActiveIndex] = useState(0);
  const timelineRef = useRef<HTMLDivElement>(null);
  const milestoneRefs = useRef<(HTMLElement | null)[]>([]);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.75", "end 0.35"]
  });

  const registerRef = useCallback((index: number, el: HTMLElement | null) => {
    milestoneRefs.current[index] = el;
  }, []);

  const scrollToMilestone = (index: number) => {
    const el = milestoneRefs.current[index];
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
    window.scrollTo({ top, behavior: "smooth" });
    setActiveIndex(index);
  };

  const lineProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="relative overflow-hidden bg-[#050b1f] text-white">
      <BackgroundAtmosphere />

      <div className="container-px relative z-10 mx-auto max-w-7xl py-24 sm:py-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-black uppercase tracking-[0.22em] text-cyan-300/90">Payment innovation timeline</p>
          <h2 className="mt-4 font-heading text-balance text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            Decades of infrastructure. One evolving fintech ecosystem.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-400">
            From early computing to modern wallet, card, and platform programs — built for scale, trust, and what comes next.
          </p>
        </motion.div>

        <MobileYearStrip activeIndex={activeIndex} onSelect={scrollToMilestone} />

        <div ref={timelineRef} className="relative mt-4 lg:mt-16">
          <div className="flex gap-10 lg:gap-14">
            <YearNav activeIndex={activeIndex} onSelect={scrollToMilestone} />

            <div className="relative min-w-0 flex-1">
              <ProgressTrack progress={lineProgress} />
              <ProgressTrack
                progress={lineProgress}
                className="absolute bottom-0 left-3 top-0 w-[2px] overflow-hidden rounded-full bg-white/10 lg:hidden"
              />

              <div className="flex flex-col gap-16 pl-8 sm:gap-20 sm:pl-10 lg:gap-28 lg:pl-12">
                {journey.map((item, index) => (
                  <MilestoneCard
                    key={item.year}
                    item={item}
                    index={index}
                    setActiveIndex={setActiveIndex}
                    registerRef={registerRef}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <svg
        className="relative z-10 h-28 w-full text-soft sm:h-36"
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
