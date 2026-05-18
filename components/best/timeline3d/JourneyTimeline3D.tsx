"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";
import { journey, journeyYears } from "@/data/journey";

const TimelineCanvas = dynamic(() => import("./TimelineCanvas").then((mod) => mod.TimelineCanvas), {
  ssr: false,
  loading: () => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex h-full w-full items-center justify-center bg-[#ebe6f6] text-sm font-semibold text-[#3d3157]/60"
    >
      Loading 3D timeline…
    </motion.div>
  )
});

const YEAR_LINE_HEIGHT = 40;
const LATEST_YEAR_INDEX = journeyYears.length - 1;
const ROLL_DURATION = 5;
const SCROLL_VH_PER_STOP = 85;

function RollingYear({ displayYear, sectionInView }: { displayYear: string; sectionInView: boolean }) {
  const prevSectionInView = useRef(false);
  const [phase, setPhase] = useState<"idle" | "rolling" | "steady">("idle");
  const [rollKey, setRollKey] = useState(0);

  useEffect(() => {
    const entered = sectionInView && !prevSectionInView.current;
    const left = !sectionInView && prevSectionInView.current;
    prevSectionInView.current = sectionInView;

    if (left) {
      setPhase("idle");
      return;
    }
    if (entered) {
      setPhase("rolling");
      setRollKey((key) => key + 1);
    }
  }, [sectionInView]);

  const displayIndex = journeyYears.indexOf(displayYear);
  const steadyIndex = displayIndex >= 0 ? displayIndex : LATEST_YEAR_INDEX;
  const targetIndex = phase === "idle" ? 0 : phase === "rolling" ? LATEST_YEAR_INDEX : steadyIndex;
  const isRolling = phase === "rolling";

  return (
    <span className="inline-block h-10 overflow-hidden align-middle">
      <motion.span
        key={rollKey}
        className="flex flex-col"
        initial={{ y: 0 }}
        animate={{ y: -targetIndex * YEAR_LINE_HEIGHT }}
        transition={{
          duration: isRolling ? ROLL_DURATION : 0.35,
          ease: isRolling ? [0.25, 0.1, 0.25, 1] : [0.22, 1, 0.36, 1]
        }}
        onAnimationComplete={() => {
          if (phase === "rolling") setPhase("steady");
        }}
      >
        {journeyYears.map((year) => (
          <span
            key={year}
            className="flex h-10 w-[4.75rem] items-center justify-center text-2xl font-black tabular-nums text-[#190b35]"
          >
            {year}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

export function JourneyTimeline3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [sectionInView, setSectionInView] = useState(false);

  const active = journey[activeIndex];
  const scrollHeight = `${journey.length * SCROLL_VH_PER_STOP}vh`;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!containerRef.current || !stickyRef.current) return;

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
          const next = Math.min(journey.length - 1, Math.round(self.progress * (journey.length - 1)));
          setActiveIndex(next);
        },
        onEnter: () => setSectionInView(true),
        onEnterBack: () => setSectionInView(true),
        onLeave: () => setSectionInView(false),
        onLeaveBack: () => setSectionInView(false)
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative bg-[#ebe6f6]">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="container-px relative z-10 mx-auto max-w-7xl pt-24 text-center"
      >
        <h2 className="text-balance text-4xl font-black text-[#190b35] sm:text-6xl">Decades of innovation</h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#3d3157]/70">
          Scroll to travel through our story — each milestone marks a chapter in how BEST evolved.
        </p>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="mx-auto mt-6 flex w-fit items-center gap-2 rounded-full border border-violet/16 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-violet"
        >
          Scroll to explore <ChevronDown className="h-4 w-4" />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35, delay: 0.1 }}
        className="container-px relative z-10 mx-auto mt-8 flex w-fit items-center gap-3 rounded-full border border-violet/16 bg-white px-5 py-3 shadow-[0_12px_40px_rgba(124,58,237,0.12)]"
      >
        <span className="text-sm font-black uppercase tracking-[0.18em] text-violet">Active year</span>
        <RollingYear displayYear={active.year} sectionInView={sectionInView} />
      </motion.div>

      <motion.div ref={containerRef} style={{ height: scrollHeight }} className="relative mt-10">
        <div ref={stickyRef} className="relative h-screen w-full overflow-hidden">
          <motion.div className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
            <TimelineCanvas progressRef={progressRef} />
          </motion.div>

          <motion.div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,transparent_0%,#ebe6f6_68%)]"
            aria-hidden
          />

          <div className="container-px pointer-events-none relative z-10 mx-auto flex h-full max-w-7xl items-center">
            <AnimatePresence mode="wait">
              <motion.article
                key={active.year}
                initial={{ opacity: 0, x: -28, filter: "blur(6px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: 20, filter: "blur(4px)" }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-auto max-w-xl rounded-[2rem] border border-violet/16 bg-white/92 p-8 shadow-[0_24px_80px_rgba(91,33,182,0.18)] backdrop-blur-md sm:p-10"
              >
                <div className="flex items-center gap-4">
                  <span
                    className="flex h-14 w-14 items-center justify-center rounded-2xl text-lg font-black text-white shadow-lg"
                    style={{ background: `linear-gradient(135deg, ${active.accent}, #7c3aed)` }}
                  >
                    {active.year.slice(2)}
                  </span>
                  <motion.div layout>
                    <p className="text-sm font-black uppercase tracking-[0.2em] text-violet">Milestone</p>
                    <p className="text-3xl font-black tabular-nums text-[#190b35]">{active.year}</p>
                  </motion.div>
                </div>
                <h3 className="mt-6 text-2xl font-black leading-tight text-[#190b35] sm:text-3xl">{active.title}</h3>
                <p className="mt-4 text-base leading-7 text-[#3d3157]/75">{active.copy}</p>
                <motion.div
                  className="mt-6 h-1 overflow-hidden rounded-full bg-violet/10"
                  layout
                >
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${active.accent}, #7c3aed)` }}
                    initial={{ width: 0 }}
                    animate={{ width: `${((activeIndex + 1) / journey.length) * 100}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  />
                </motion.div>
                <p className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-[#3d3157]/50">
                  {activeIndex + 1} of {journey.length}
                </p>
              </motion.article>
            </AnimatePresence>
          </div>

          <div className="container-px pointer-events-none absolute bottom-8 left-0 right-0 z-10 mx-auto max-w-7xl">
            <motion.div
              className="flex items-center justify-between gap-4 rounded-2xl border border-violet/12 bg-white/75 px-4 py-3 backdrop-blur-sm sm:px-6"
              initial={false}
            >
              {journey.map((item, index) => {
                const isActive = index === activeIndex;
                const isPast = index < activeIndex;
                return (
                  <div key={item.year} className="flex flex-1 flex-col items-center gap-2">
                    <motion.div
                      className="h-2 w-full max-w-[3.5rem] rounded-full"
                      animate={{
                        backgroundColor: isActive ? item.accent : isPast ? "#c4b5fd" : "#e9e3f5",
                        scaleY: isActive ? 1.8 : 1
                      }}
                      transition={{ duration: 0.35 }}
                    />
                    <span
                      className={`text-[10px] font-black tabular-nums sm:text-xs ${isActive ? "text-[#190b35]" : "text-[#3d3157]/45"}`}
                    >
                      {item.year}
                    </span>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </motion.div>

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
