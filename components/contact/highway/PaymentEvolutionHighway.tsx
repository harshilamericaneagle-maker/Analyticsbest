"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { twMerge } from "tailwind-merge";
import { site } from "@/data/site";
import {
  ourStoryTimeline,
  ourStoryTimelineHeadline,
  ourStoryTimelineSubtitle,
  type OurStoryMilestone
} from "@/data/our-story-timeline";

const PaymentEvolutionHighwayScene = dynamic(
  () => import("./PaymentEvolutionHighwayScene").then((mod) => mod.PaymentEvolutionHighwayScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#f8fafc] text-sm font-semibold text-slate-500">
        Loading payment evolution highway…
      </div>
    )
  }
);

const SCROLL_VH_PER_MILESTONE = 100;

function MilestoneCard({
  milestone,
  isLast,
  alignRight
}: {
  milestone: OurStoryMilestone;
  isLast: boolean;
  alignRight: boolean;
}) {
  return (
    <div
      className={twMerge(
        "w-full max-w-md rounded-2xl border border-white/70 bg-white/[0.55] p-6 shadow-[0_20px_40px_rgba(124,58,237,0.15)] backdrop-blur-[16px]",
        "border-l-4 border-l-[#6d28d9]",
        alignRight ? "ml-auto" : "mr-auto"
      )}
    >
      <div className="mb-3 flex items-center justify-between">
        <span
          className={twMerge(
            "font-mono text-2xl font-black tracking-tight",
            isLast ? "text-purple-700" : "text-purple-600"
          )}
        >
          {milestone.year}
        </span>
        <span
          className={twMerge(
            "rounded px-2.5 py-1 text-xs font-bold uppercase tracking-wider",
            isLast ? "bg-purple-600 text-purple-100" : "bg-slate-100 text-slate-400"
          )}
        >
          {milestone.badge}
        </span>
      </div>
      <h3 className={twMerge("mb-1 text-lg font-bold", isLast ? "text-purple-950" : "text-slate-900")}>
        {milestone.title}
      </h3>
      <p className={twMerge("text-sm", isLast ? "text-purple-900" : "text-slate-600")}>{milestone.description}</p>
    </div>
  );
}

export function PaymentEvolutionHighway() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const active = ourStoryTimeline[activeIndex];
  const scrollHeight = `${ourStoryTimeline.length * SCROLL_VH_PER_MILESTONE}vh`;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!containerRef.current || !stickyRef.current) return;

    const milestoneCount = ourStoryTimeline.length;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: stickyRef.current,
        scrub: 0.85,
        anticipatePin: 1,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          const next = Math.min(
            milestoneCount - 1,
            Math.round(self.progress * (milestoneCount - 1))
          );
          setActiveIndex(next);
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const goToNext = () => {
    const next = (activeIndex + 1) % ourStoryTimeline.length;
    const container = containerRef.current;
    if (!container || ourStoryTimeline.length <= 1) return;

    const maxIndex = ourStoryTimeline.length - 1;
    const scrollable = container.offsetHeight - window.innerHeight;
    const targetTop = container.offsetTop + (next / maxIndex) * scrollable;

    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  return (
    <section id="timeline" className="relative scroll-mt-20 bg-[#f8fafc]">
      <div ref={containerRef} style={{ height: scrollHeight }} className="relative">
        <div ref={stickyRef} className="relative h-screen w-full overflow-hidden">
          <PaymentEvolutionHighwayScene progressRef={progressRef} />

          <header className="pointer-events-auto absolute left-0 top-0 z-20 flex w-full flex-col items-start justify-between gap-4 bg-gradient-to-b from-[#f8fafc] via-[#f8fafc]/90 to-transparent p-6 md:flex-row md:items-center">
            <div>
              <div className="mb-1 flex items-center gap-2">
                <div className="h-3 w-3 animate-pulse rounded-full bg-purple-600" />
                <span className="text-xs font-bold uppercase tracking-widest text-purple-900">{site.name}</span>
              </div>
              <h2 className="text-2xl font-black tracking-tight text-slate-900">{ourStoryTimelineHeadline}</h2>
              <p className="mt-1 hidden max-w-xl text-xs text-slate-600 md:block">{ourStoryTimelineSubtitle}</p>
            </div>
            <button
              type="button"
              onClick={goToNext}
              className="cursor-pointer self-stretch rounded-full bg-purple-600 px-5 py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-white shadow-md shadow-purple-900/10 transition-all hover:bg-purple-700 md:self-auto"
            >
              Advance Journey →
            </button>
          </header>

          <div className="pointer-events-none absolute inset-x-0 bottom-24 top-36 z-10 flex items-center px-4 sm:px-6 lg:px-8">
            <div className="pointer-events-auto mx-auto w-full max-w-5xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.year}
                  initial={{ opacity: 0, y: 32, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -24, filter: "blur(4px)" }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <MilestoneCard
                    milestone={active}
                    isLast={activeIndex === ourStoryTimeline.length - 1}
                    alignRight={activeIndex % 2 === 1}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-6 left-0 right-0 z-20 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-2xl border border-purple-100/80 bg-white/70 px-4 py-3 backdrop-blur-md sm:px-6">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Milestone {activeIndex + 1} of {ourStoryTimeline.length}
              </p>
              <div className="flex flex-1 items-center justify-end gap-2">
                {ourStoryTimeline.map((milestone, index) => (
                  <button
                    key={milestone.year}
                    type="button"
                    className={twMerge(
                      "pointer-events-auto h-2 rounded-full transition-all duration-300",
                      index === activeIndex ? "w-8 bg-purple-600" : "w-2 bg-purple-200 hover:bg-purple-300"
                    )}
                    aria-label={`Go to ${milestone.year}`}
                    aria-current={index === activeIndex ? "step" : undefined}
                    onClick={() => {
                      const container = containerRef.current;
                      if (!container || ourStoryTimeline.length <= 1) return;
                      const maxIndex = ourStoryTimeline.length - 1;
                      const scrollable = container.offsetHeight - window.innerHeight;
                      const targetTop = container.offsetTop + (index / maxIndex) * scrollable;
                      window.scrollTo({ top: targetTop, behavior: "smooth" });
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
