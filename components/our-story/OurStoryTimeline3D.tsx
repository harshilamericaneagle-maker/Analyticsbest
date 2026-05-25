"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BarChart3, ChevronDown, Menu, Share2, TreePine } from "lucide-react";
import {
  ourStoryTimeline,
  ourStoryTimelineHeadline,
  ourStoryTimelineSubtitle,
  type OurStoryMilestone
} from "@/data/our-story-timeline";
import { CHRONO, SCROLL_VH_PER_MILESTONE } from "./chrono-timeline-colors";
import { JourneyRoad } from "./JourneyRoad";
import { getRoadPointFromDepth, milestoneLane } from "./road-geometry";
import { TimelineMilestoneCard3D } from "./TimelineMilestoneCard3D";

function VerticalYearScale({
  years,
  activeIndex
}: {
  years: string[];
  activeIndex: number;
}) {
  return (
    <div
      className="pointer-events-none absolute right-4 top-[22%] z-20 hidden h-[58%] flex-col justify-between sm:flex lg:right-8"
      aria-hidden
    >
      {years.map((year, index) => {
        const dist = Math.abs(index - activeIndex);
        const visible = dist <= 2;
        return (
          <motion.span
            key={year}
            animate={{
              opacity: visible ? (index === activeIndex ? 1 : 0.35) : 0,
              x: index === activeIndex ? 0 : 8,
              scale: index === activeIndex ? 1 : 0.82
            }}
            transition={{ duration: 0.4 }}
            className="font-heading text-3xl font-black tabular-nums text-white lg:text-4xl"
            style={{
              textShadow: index === activeIndex ? `0 0 32px ${CHRONO.accent}88` : undefined
            }}
          >
            {year}
          </motion.span>
        );
      })}
    </div>
  );
}

function BottomScrubber({
  milestones,
  activeIndex,
  progress,
  onSelect
}: {
  milestones: OurStoryMilestone[];
  activeIndex: number;
  progress: number;
  onSelect: (index: number) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return;
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const index = Math.round(ratio * (milestones.length - 1));
    onSelect(index);
  };

  return (
    <div className="absolute inset-x-0 bottom-0 z-30 border-t border-white/10 bg-[#141b30]/92 backdrop-blur-md">
      <div className="container-px mx-auto flex max-w-7xl items-end gap-4 pb-4 pt-3 sm:pb-5">
        <div className="hidden shrink-0 items-center gap-2 text-white/50 sm:flex" aria-hidden>
          <Share2 className="h-3.5 w-3.5" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Share</span>
        </div>

        <div className="min-w-0 flex-1">
          <div
            ref={trackRef}
            role="slider"
            aria-valuemin={0}
            aria-valuemax={milestones.length - 1}
            aria-valuenow={activeIndex}
            aria-label="Timeline position"
            tabIndex={0}
            onClick={handleTrackClick}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") onSelect(Math.min(milestones.length - 1, activeIndex + 1));
              if (e.key === "ArrowLeft") onSelect(Math.max(0, activeIndex - 1));
            }}
            className="relative cursor-pointer px-1 py-3 focus-ring"
          >
            <div className="h-px w-full bg-white/25" />
            <div className="relative mt-3 flex h-8 items-end justify-between gap-0.5">
              {milestones.map((m, i) => {
                const isActive = i === activeIndex;
                const isPast = i < activeIndex;
                return (
                  <button
                    key={m.year}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelect(i);
                    }}
                    className="group flex flex-1 flex-col items-center gap-1 focus-ring"
                    aria-label={`Go to ${m.year}`}
                  >
                    <span
                      className="block rounded-full transition-all duration-300"
                      style={{
                        width: isActive ? 10 : 6,
                        height: isActive ? 10 : 6,
                        backgroundColor: isActive || isPast ? CHRONO.dotActive : CHRONO.dotInactive,
                        boxShadow: isActive ? `0 0 12px ${CHRONO.accent}` : undefined
                      }}
                    />
                  </button>
                );
              })}
            </div>
            <div className="mt-2 flex justify-between text-[10px] font-bold tabular-nums text-white/55">
              {milestones.map((m) => (
                <button
                  key={m.year}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelect(milestones.indexOf(m));
                  }}
                  className={`transition-colors hover:text-white focus-ring ${
                    m.year === milestones[activeIndex]?.year ? "text-white" : ""
                  }`}
                >
                  {m.year}
                </button>
              ))}
            </div>

            {/* Zoom / scrub window */}
            <motion.div
              className="pointer-events-none absolute top-1 h-10 w-14 rounded border border-white/35 bg-white/10 shadow-[0_0_20px_rgba(233,94,111,0.35)] backdrop-blur-sm"
              style={{ left: `calc(${progress * 100}% - 28px)` }}
              layout
            >
              <span className="absolute inset-0 flex items-center justify-center text-lg font-light text-white/90">
                +
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function OurStoryTimeline3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);

  const years = useMemo(() => ourStoryTimeline.map((m) => m.year), []);
  const scrollHeight = `${ourStoryTimeline.length * SCROLL_VH_PER_MILESTONE}vh`;
  const milestoneCount = ourStoryTimeline.length;
  const floatIndex = progress * Math.max(1, milestoneCount - 1);

  const jumpToIndex = useCallback((index: number) => {
    const st = scrollTriggerRef.current;
    if (!st) return;
    const target = index / Math.max(1, ourStoryTimeline.length - 1);
    const scrollPos = st.start + (st.end - st.start) * target;
    window.scrollTo({ top: scrollPos, behavior: "smooth" });
    setActiveIndex(index);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!containerRef.current || !stickyRef.current) return;

    const ctx = gsap.context(() => {
      scrollTriggerRef.current = ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: stickyRef.current,
        scrub: 0.65,
        anticipatePin: 1,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          setProgress(self.progress);
          const next = Math.min(
            ourStoryTimeline.length - 1,
            Math.round(self.progress * (ourStoryTimeline.length - 1))
          );
          setActiveIndex(next);
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="payment-evolution-timeline"
      className="relative isolate"
      style={{ backgroundColor: CHRONO.bg }}
      aria-labelledby="our-story-timeline-heading"
    >
      {/* Coral header bar — ChronoFlo style */}
      <div
        className="relative z-20 flex items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8"
        style={{ backgroundColor: CHRONO.accent }}
      >
        <div className="min-w-0">
          <p className="truncate font-heading text-sm font-black uppercase tracking-wide text-white sm:text-base">
            {ourStoryTimelineHeadline}
          </p>
          <p className="hidden truncate text-xs text-white/80 sm:block">BEST Financial Technologies — Our Story</p>
        </div>
        <nav className="flex shrink-0 items-center gap-3 text-white/90" aria-label="Timeline tools">
          <span className="hidden text-xs font-semibold sm:inline">Explore timeline</span>
          <TreePine className="h-4 w-4 opacity-80" aria-hidden />
          <BarChart3 className="h-4 w-4 opacity-80" aria-hidden />
          <Menu className="h-4 w-4 opacity-80" aria-hidden />
        </nav>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="container-px relative z-10 mx-auto max-w-3xl py-8 text-center"
      >
        <p className="text-xs font-black uppercase tracking-[0.2em] text-white/50">Payment evolution journey</p>
        <h2
          id="our-story-timeline-heading"
          className="mt-3 font-heading text-2xl font-black tracking-tight text-white sm:text-3xl"
        >
          Your journey on the road
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/60">{ourStoryTimelineSubtitle}</p>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="mx-auto mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-white/70"
        >
          Scroll to drive forward <ChevronDown className="h-3.5 w-3.5" />
        </motion.div>
      </motion.div>

      <div ref={containerRef} style={{ height: scrollHeight }} className="relative">
        <div
          ref={stickyRef}
          className="relative h-screen w-full overflow-hidden"
          style={{ backgroundColor: CHRONO.bgDeep }}
        >
          <JourneyRoad milestoneCount={milestoneCount} floatIndex={floatIndex} />
          <VerticalYearScale years={years} activeIndex={activeIndex} />

          {/* Cards on the road — coords are already 0–100 (do not multiply again) */}
          <div className="absolute inset-0 z-20 overflow-visible pb-24">
            <div className="relative mx-auto h-full w-full max-w-7xl">
              {ourStoryTimeline.map((item, index) => {
                const depth = index - floatIndex;
                const absDepth = Math.abs(depth);
                const isActive = absDepth < 0.45;
                const isHovered = hoveredIndex === index;
                const lane = milestoneLane(index);
                const road = getRoadPointFromDepth(depth, lane);

                const hoverBoost = isHovered ? 1.06 : 1;
                const scale = road.scale * hoverBoost;
                const opacity =
                  depth < -1.35 ? 0 : Math.max(0.72, 1 - absDepth * 0.1);
                const blurPx = isActive ? 0 : Math.min(1, absDepth * 0.35);

                if (opacity <= 0.08 || depth > 4.5) return null;

                return (
                  <TimelineMilestoneCard3D
                    key={item.year}
                    item={item}
                    index={index}
                    isActive={isActive}
                    isHovered={isHovered}
                    onSelect={() => jumpToIndex(index)}
                    onHover={(h) => setHoveredIndex(h ? index : null)}
                    style={{
                      left: `${road.x}%`,
                      top: `${road.y}%`,
                      transform: `translate(-50%, -100%) scale(${scale})`,
                      transformOrigin: "center bottom",
                      opacity,
                      filter: blurPx > 0 ? `blur(${blurPx}px)` : undefined,
                      zIndex: Math.round(100 + road.y - absDepth * 5),
                      pointerEvents: absDepth > 2.8 ? "none" : "auto"
                    }}
                  />
                );
              })}
            </div>
          </div>

          <BottomScrubber
            milestones={ourStoryTimeline}
            activeIndex={activeIndex}
            progress={progress}
            onSelect={jumpToIndex}
          />
        </div>
      </div>

      <svg
        className="relative z-10 h-20 w-full text-soft sm:h-28"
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
