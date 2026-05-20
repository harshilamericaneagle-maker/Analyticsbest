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
import {
  ourStoryTimeline,
  ourStoryTimelineHeadline,
  ourStoryTimelineSubtitle,
  type OurStoryMilestone
} from "@/data/our-story-timeline";

const SCROLL_OFFSET = 128;

type MilestoneState = "past" | "active" | "upcoming";

function getMilestoneState(index: number, activeIndex: number): MilestoneState {
  if (index < activeIndex) return "past";
  if (index === activeIndex) return "active";
  return "upcoming";
}

function TimelineAtmosphere() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <motion.div
        className="absolute -left-20 top-20 h-[22rem] w-[22rem] rounded-full bg-cyan-500/20 blur-[110px]"
        animate={{ x: [0, 24, 0], y: [0, -18, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-16 top-[38%] h-[26rem] w-[26rem] rounded-full bg-violet/20 blur-[120px]"
        animate={{ x: [0, -20, 0], y: [0, 22, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      />
      <motion.div
        className="absolute bottom-10 left-[35%] h-72 w-72 rounded-full bg-brand-700/25 blur-[100px]"
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(148,163,184,0.45) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.3) 1px, transparent 1px)",
          backgroundSize: "56px 56px"
        }}
      />
      {[
        { top: "14%", left: "22%" },
        { top: "32%", left: "78%" },
        { top: "55%", left: "14%" },
        { top: "72%", left: "68%" },
        { top: "88%", left: "42%" }
      ].map((p, i) => (
        <motion.span
          key={i}
          className="absolute h-1 w-1 rounded-full bg-cyan-200/90 shadow-[0_0_10px_rgba(34,211,238,0.8)]"
          style={{ top: p.top, left: p.left }}
          animate={{ opacity: [0.15, 0.85, 0.15] }}
          transition={{ duration: 3.5 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

function ScrollProgressLine({ progress }: { progress: MotionValue<number> }) {
  const height = useSpring(useTransform(progress, [0, 1], ["0%", "100%"]), {
    stiffness: 100,
    damping: 26,
    restDelta: 0.001
  });

  return (
    <>
      <div
        className="absolute bottom-0 left-1/2 top-0 hidden w-[3px] -translate-x-1/2 overflow-hidden rounded-full bg-white/10 lg:block"
        aria-hidden
      >
        <motion.div
          className="w-full origin-top rounded-full bg-gradient-to-b from-cyan-400 via-brand-600 to-violet"
          style={{
            height,
            boxShadow: "0 0 28px rgba(34,211,238,0.55), 0 0 48px rgba(124,58,237,0.28)"
          }}
        />
      </div>
      <div className="absolute bottom-0 left-[15px] top-0 w-[2px] overflow-hidden rounded-full bg-white/10 lg:hidden" aria-hidden>
        <motion.div
          className="w-full origin-top rounded-full bg-gradient-to-b from-cyan-400 to-violet"
          style={{ height, boxShadow: "0 0 18px rgba(34,211,238,0.45)" }}
        />
      </div>
    </>
  );
}

function StickyYearNav({
  activeIndex,
  onSelect
}: {
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <nav className="sticky top-28 hidden w-[11.5rem] shrink-0 flex-col gap-2 xl:flex" aria-label="Timeline years">
      {ourStoryTimeline.map((item, index) => {
        const isActive = index === activeIndex;
        const isComplete = index < activeIndex;
        return (
          <button
            key={item.year}
            type="button"
            onClick={() => onSelect(index)}
            className={`flex items-center gap-3 rounded-2xl border px-3.5 py-2.5 text-left transition-all duration-300 focus-ring ${
              isActive
                ? "border-cyan-400/45 bg-white/[0.09] shadow-[0_0_28px_rgba(34,211,238,0.22)]"
                : "border-white/[0.08] bg-white/[0.03] hover:border-cyan-400/25 hover:bg-white/[0.05]"
            }`}
          >
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-lg text-[10px] font-black ${
                isActive
                  ? "bg-cyan-500/20 text-cyan-200"
                  : isComplete
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "bg-white/5 text-slate-500"
              }`}
            >
              {isComplete ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : item.year.slice(2)}
            </span>
            <span className={`text-sm font-black tabular-nums ${isActive ? "text-white" : "text-slate-500"}`}>
              {item.year}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

function MobileYearRail({
  activeIndex,
  onSelect
}: {
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="sticky top-[4.25rem] z-20 -mx-5 mb-8 overflow-x-auto px-5 pb-1 xl:hidden">
      <div
        className="flex min-w-max gap-2 rounded-2xl border border-white/10 bg-[#070f24]/90 p-2 backdrop-blur-xl"
        role="tablist"
        aria-label="Timeline years"
      >
        {ourStoryTimeline.map((item, index) => {
          const isActive = index === activeIndex;
          const isComplete = index < activeIndex;
          return (
            <button
              key={item.year}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelect(index)}
              className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-black tabular-nums transition-all focus-ring sm:text-sm ${
                isActive ? "bg-cyan-500/20 text-cyan-100 shadow-[0_0_18px_rgba(34,211,238,0.28)]" : "text-slate-500"
              }`}
            >
              {isComplete && <Check className="h-3 w-3 text-emerald-400" strokeWidth={3} />}
              {item.year}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function TimelineMilestoneCard({
  item,
  index,
  activeIndex,
  setActiveIndex,
  registerRef
}: {
  item: OurStoryMilestone;
  index: number;
  activeIndex: number;
  setActiveIndex: (index: number) => void;
  registerRef: (index: number, el: HTMLElement | null) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { margin: "-40% 0px -40% 0px", amount: 0.4 });
  const state = getMilestoneState(index, activeIndex);
  const isActive = state === "active";
  const isPast = state === "past";
  const isLeft = index % 2 === 0;
  const Icon = item.icon;

  useEffect(() => {
    registerRef(index, ref.current);
  }, [index, registerRef]);

  useEffect(() => {
    if (isInView) setActiveIndex(index);
  }, [isInView, index, setActiveIndex]);

  return (
    <motion.article
      ref={ref}
      id={`our-story-${item.year}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
      className={`relative w-full pl-9 sm:pl-10 lg:max-w-[calc(50%-2.5rem)] lg:pl-0 ${
        isLeft ? "lg:mr-auto lg:pr-6" : "lg:ml-auto lg:pl-6"
      }`}
    >
      <motion.div
        animate={isActive ? { y: [0, -6, 0] } : { y: 0 }}
        transition={{ duration: 5.5, repeat: isActive ? Infinity : 0, ease: "easeInOut" }}
        whileHover={!isActive ? { scale: 1.01 } : undefined}
        className={`relative overflow-hidden rounded-[1.75rem] border p-6 backdrop-blur-2xl transition-all duration-500 sm:p-7 ${
          isActive
            ? "scale-[1.02] border-cyan-400/50 bg-white/[0.1] opacity-100 shadow-[0_0_50px_var(--glow),0_20px_70px_rgba(0,0,0,0.4)]"
            : isPast
              ? "scale-[0.99] border-white/12 bg-white/[0.05] opacity-[0.72]"
              : "scale-[0.98] border-white/[0.08] bg-white/[0.03] opacity-[0.48]"
        }`}
        style={{ "--glow": item.glow } as React.CSSProperties}
      >
        <div
          className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 rounded-full blur-3xl"
          style={{ background: item.glow }}
          aria-hidden
        />

        <div className="relative flex gap-4 sm:gap-5">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-all duration-500 sm:h-14 sm:w-14 ${
              isActive
                ? "border-cyan-400/40 bg-gradient-to-br from-cyan-500/20 to-violet/20 shadow-[0_0_24px_rgba(34,211,238,0.3)]"
                : "border-white/10 bg-white/5"
            }`}
          >
            <Icon className={`h-5 w-5 sm:h-6 sm:w-6 ${isActive ? "text-cyan-200" : "text-slate-400"}`} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[10px] font-black uppercase tracking-[0.14em] ${
                  isActive
                    ? "border-cyan-400/35 bg-cyan-500/15 text-cyan-200"
                    : "border-white/10 bg-white/5 text-slate-500"
                }`}
              >
                {item.badge}
              </span>
              {isPast && (
                <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-400/90">
                  <Check className="h-3 w-3" strokeWidth={3} /> Complete
                </span>
              )}
            </div>

            <motion.p
              layout
              className={`mt-3 font-black tabular-nums tracking-tight text-white transition-all duration-500 ${
                isActive ? "text-5xl sm:text-[3.25rem]" : "text-4xl sm:text-5xl"
              }`}
              style={{ textShadow: isActive ? `0 0 36px ${item.glow}` : undefined }}
            >
              {item.year}
            </motion.p>

            <h3 className={`mt-1 font-black leading-tight text-white ${isActive ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"}`}>
              {item.title}
            </h3>
            <p className={`mt-2 text-sm leading-6 sm:text-[0.95rem] ${isActive ? "text-slate-300" : "text-slate-500"}`}>
              {item.description}
            </p>
          </div>
        </div>
      </motion.div>

      <div
        className={`absolute top-8 hidden h-3 w-3 rounded-full border-2 lg:block ${
          isLeft ? "-right-[calc(1.25rem+6px)]" : "-left-[calc(1.25rem+6px)]"
        } ${isActive ? "border-cyan-300 bg-cyan-400 shadow-[0_0_16px_#22d3ee]" : isPast ? "border-violet/50 bg-violet/40" : "border-white/20 bg-[#0a1228]"}`}
        aria-hidden
      />
    </motion.article>
  );
}

export function OurStoryTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const timelineRef = useRef<HTMLDivElement>(null);
  const milestoneRefs = useRef<(HTMLElement | null)[]>([]);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.8", "end 0.25"]
  });

  const registerRef = useCallback((index: number, el: HTMLElement | null) => {
    milestoneRefs.current[index] = el;
  }, []);

  const scrollToMilestone = (index: number) => {
    const el = milestoneRefs.current[index];
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
    window.scrollTo({ top, behavior: "smooth" });
    setActiveIndex(index);
  };

  return (
    <section
      id="payment-evolution-timeline"
      className="relative isolate overflow-hidden bg-[#050b1f] text-white"
      aria-labelledby="our-story-timeline-heading"
    >
      <TimelineAtmosphere />

      <div className="container-px relative z-10 mx-auto max-w-7xl py-20 sm:py-24 lg:py-28">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-black uppercase tracking-[0.2em] text-cyan-300/85">Payment evolution journey</p>
          <h2 id="our-story-timeline-heading" className="mt-4 font-heading text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
            {ourStoryTimelineHeadline}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-400">{ourStoryTimelineSubtitle}</p>
        </motion.header>

        <MobileYearRail activeIndex={activeIndex} onSelect={scrollToMilestone} />

        <div ref={timelineRef} className="relative mt-6 lg:mt-14">
          <div className="flex gap-8 xl:gap-12">
            <StickyYearNav activeIndex={activeIndex} onSelect={scrollToMilestone} />

            <div className="relative min-w-0 flex-1">
              <ScrollProgressLine progress={scrollYProgress} />

              <div className="flex flex-col gap-14 sm:gap-16 lg:gap-20 xl:gap-24">
                {ourStoryTimeline.map((item, index) => (
                  <TimelineMilestoneCard
                    key={item.year}
                    item={item}
                    index={index}
                    activeIndex={activeIndex}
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
        className="relative z-10 h-24 w-full text-soft sm:h-32"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path
          fill="currentColor"
          d="M0,44 C130,74 270,106 418,124 C548,140 642,126 780,112 C966,92 1116,70 1280,58 C1358,52 1408,48 1440,44 L1440,180 L0,180 Z"
        />
      </svg>
    </section>
  );
}
