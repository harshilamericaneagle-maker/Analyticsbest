"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { twMerge } from "tailwind-merge";

type Milestone = {
  year: string;
  title: string;
  subtitle: string;
  copy: string;
  icon: any;
  accent: string;
};

export function ChronoTimeline({ milestones }: { milestones: Milestone[] }) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragHintVisible, setIsDragHintVisible] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const isDownRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);

  // Track scroll updates to calculate active center item and progress bar
  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    
    // Calculate scroll progress ratio
    const scrollLeft = container.scrollLeft;
    const maxScroll = container.scrollWidth - container.clientWidth;
    const progress = maxScroll > 0 ? scrollLeft / maxScroll : 0;
    setScrollProgress(progress);

    // Calculate container center on the physical screen (viewport-relative coords)
    const containerRect = container.getBoundingClientRect();
    const containerCenterOnScreen = containerRect.left + containerRect.width / 2;

    let closestIndex = 0;
    let minDistance = Infinity;

    const cards = container.querySelectorAll(".milestone-card");
    if (cards.length > 0) {
      for (let i = 0; i < cards.length; i++) {
        const child = cards[i] as HTMLElement;
        const childRect = child.getBoundingClientRect();
        // Calculate card center on the physical screen
        const childCenterOnScreen = childRect.left + childRect.width / 2;
        const distance = Math.abs(containerCenterOnScreen - childCenterOnScreen);
        
        if (distance < minDistance) {
          minDistance = distance;
          closestIndex = i;
        }
      }
    }
    
    // Use React state functional updater to bypass hook closure bugs and prevent re-render thrashing
    setActiveIndex((prev) => (prev !== closestIndex ? closestIndex : prev));
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!scrollContainerRef.current) return;
    isDownRef.current = true;
    setIsDragging(false);
    startXRef.current = e.pageX - scrollContainerRef.current.offsetLeft;
    scrollLeftRef.current = scrollContainerRef.current.scrollLeft;
  };

  const handleMouseLeave = () => {
    isDownRef.current = false;
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    isDownRef.current = false;
    // Brief delay to prevent card clicks from firing on drag completion
    setTimeout(() => setIsDragging(false), 50);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDownRef.current || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startXRef.current) * 1.5; // Drag speed multiplier
    scrollContainerRef.current.scrollLeft = scrollLeftRef.current - walk;
    if (Math.abs(x - startXRef.current) > 5) {
      setIsDragging(true);
      setIsDragHintVisible(false);
    }
  };

  const scrollToIndex = (index: number) => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const cards = container.querySelectorAll(".milestone-card");
    const child = cards[index] as HTMLElement;
    if (child) {
      setIsDragHintVisible(false);
      
      const containerRect = container.getBoundingClientRect();
      const containerCenterOnScreen = containerRect.left + containerRect.width / 2;
      
      const childRect = child.getBoundingClientRect();
      const childCenterOnScreen = childRect.left + childRect.width / 2;
      
      // Calculate target scrollLeft coordinate to perfectly center the card
      const targetScrollLeft = container.scrollLeft + (childCenterOnScreen - containerCenterOnScreen);
      container.scrollTo({ left: targetScrollLeft, behavior: "smooth" });
    }
  };

  const scrollLeft = () => {
    if (activeIndex > 0) {
      scrollToIndex(activeIndex - 1);
    }
  };

  const scrollRight = () => {
    if (activeIndex < milestones.length - 1) {
      scrollToIndex(activeIndex + 1);
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    
    container.addEventListener("scroll", handleScroll);
    
    // Smoothly snap/center the first milestone on initial layout load
    const timer = setTimeout(() => {
      scrollToIndex(0);
      handleScroll();
    }, 250);

    return () => {
      container.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="relative overflow-hidden bg-[#030712] py-20 text-white shadow-2xl">
      {/* 3D Deep Space Starry Atmosphere Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-20 top-20 h-96 w-96 rounded-full bg-violet/10 blur-[130px]" />
        <div className="absolute right-10 bottom-20 h-96 w-96 rounded-full bg-indigo-500/10 blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 20%, rgba(34,242,255,0.3) 0%, transparent 40%), radial-gradient(circle at 75% 80%, rgba(155,92,255,0.25) 0%, transparent 45%)"
          }}
        />
        {/* Parallax Star Ticks */}
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "40px 40px"
          }}
        />
      </div>

      {/* Curved Glowing Horizon Line (SVG) - Stationary Background Anchor */}
      <div className="pointer-events-none absolute left-0 right-0 bottom-[19rem] h-24 overflow-visible z-0" aria-hidden="true">
        <svg className="w-full h-full text-violet/20" viewBox="0 0 1440 80" preserveAspectRatio="none">
          {/* Static curved line */}
          <path
            d="M-100,50 Q720,-10 1540,50"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            className="opacity-20"
          />
          {/* Glowing gradient overlay */}
          <path
            d="M-100,50 Q720,-10 1540,50"
            fill="none"
            stroke="url(#curved-timeline-glow)"
            strokeWidth="5"
            className="blur-[5px] opacity-60"
          />
          <defs>
            <linearGradient id="curved-timeline-glow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7c3aed" stopOpacity="0" />
              <stop offset="50%" stopColor="#c084fc" stopOpacity="1" />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Floating Large Year Parallax Background */}
      <div className="pointer-events-none absolute left-0 right-0 top-10 flex justify-center overflow-hidden h-48 select-none z-0">
        <AnimatePresence mode="wait">
          <motion.span
            key={activeIndex}
            initial={{ opacity: 0, y: 30, scale: 0.85, filter: "blur(8px)" }}
            animate={{ opacity: 0.12, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -30, scale: 0.85, filter: "blur(8px)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-[12rem] font-black tracking-widest text-violet tabular-nums"
          >
            {milestones[activeIndex]?.year}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="container-px relative z-10 mx-auto max-w-7xl">
        {/* Navigation & Header Info */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-16">
          <div className="text-center sm:text-left">
            <span className="inline-flex rounded-full border border-violet/20 bg-[#0c0f1d] px-3.5 py-1 text-xs font-black uppercase tracking-[0.16em] text-violet shadow-sm">
              Interactive ChronoFlo Timeline
            </span>
            <h3 className="mt-3.5 text-3xl font-black text-white sm:text-4xl">
              Corporate Journey & Convergence
            </h3>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={scrollLeft}
              disabled={activeIndex === 0}
              className={twMerge(
                "flex h-11 w-11 items-center justify-center rounded-full border border-violet/20 bg-[#0d0f1d]/75 text-violet transition shadow-lg select-none",
                activeIndex === 0 
                  ? "opacity-35 cursor-not-allowed" 
                  : "hover:bg-violet hover:text-white hover:scale-105 active:scale-95"
              )}
              aria-label="Previous timeline milestone"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            
            <div className="text-xs font-bold uppercase tracking-widest text-violet bg-[#0d0f1d]/75 border border-violet/14 px-4 py-2.5 rounded-full backdrop-blur-sm">
              <span className="text-white font-black tabular-nums">{activeIndex + 1}</span> / <span className="tabular-nums opacity-60">{milestones.length}</span>
            </div>

            <button
              type="button"
              onClick={scrollRight}
              disabled={activeIndex === milestones.length - 1}
              className={twMerge(
                "flex h-11 w-11 items-center justify-center rounded-full border border-violet/20 bg-[#0d0f1d]/75 text-violet transition shadow-lg select-none",
                activeIndex === milestones.length - 1 
                  ? "opacity-35 cursor-not-allowed" 
                  : "hover:bg-violet hover:text-white hover:scale-105 active:scale-95"
              )}
              aria-label="Next timeline milestone"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* 3D Scroll Horizon Track */}
        <div
          ref={scrollContainerRef}
          className={twMerge(
            "no-scrollbar flex gap-0 overflow-x-auto pb-14 pt-6 relative select-none scroll-smooth z-10 px-0",
            isDragging ? "cursor-grabbing" : "cursor-grab"
          )}
          style={{ scrollSnapType: isDragging ? "none" : "x mandatory" }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
        >
          <div className="flex gap-20 items-end milestones-track relative">
            {/* Start Spacer to allow perfect dynamic centering for the first card natively */}
            <div className="w-[15vw] sm:w-[27.5vw] md:w-[34vw] shrink-0" aria-hidden="true" />
            
            {milestones.map((item, index) => {
              const isActive = index === activeIndex;
              const isPast = index < activeIndex;
              const Icon = item.icon;

              return (
                <div
                  key={item.year}
                  className="milestone-card w-[70vw] sm:w-[45vw] md:w-[32vw] shrink-0 scroll-snap-align-center flex flex-col items-center cursor-pointer"
                  style={{ scrollSnapAlign: "center" }}
                  onClick={() => {
                    if (!isDragging) {
                      scrollToIndex(index);
                    }
                  }}
                >
                  {/* Glowing Indicator Node dot along the curve */}
                  <div className="relative mb-8 flex flex-col items-center">
                    <motion.div
                      animate={{
                        scale: isActive ? 1.6 : 1,
                        backgroundColor: isActive ? "#a78bfa" : isPast ? "#7c3aed" : "#1e1b4b"
                      }}
                      className={twMerge(
                        "h-4 w-4 rounded-full border-2 border-white shadow-md transition-all duration-300",
                        isActive ? "shadow-[0_0_15px_#c084fc]" : ""
                      )}
                    />
                    <span className={twMerge(
                      "mt-2 text-xs font-black tabular-nums transition-colors duration-300",
                      isActive ? "text-[#c084fc]" : "text-slate-500"
                    )}>
                      {item.year}
                    </span>
                  </div>

                  {/* 3D Reflection Floating Card Container */}
                  <motion.div
                    animate={{
                      scale: isActive ? 1.05 : 0.9,
                      opacity: isActive ? 1 : 0.45,
                      y: isActive ? -12 : 0,
                      rotateY: isActive ? 0 : index > activeIndex ? -14 : 14,
                    }}
                    transition={{ type: "spring", stiffness: 220, damping: 24 }}
                    className={twMerge(
                      "group relative w-full overflow-hidden rounded-[2rem] border p-6 backdrop-blur-md shadow-2xl transition-all duration-300",
                      isActive
                        ? "border-[#c084fc]/35 bg-[#0b0e1e]/90 shadow-[0_30px_70px_rgba(124,58,237,0.22)]"
                        : "border-white/5 bg-[#090b16]/75 shadow-lg"
                    )}
                    style={{ perspective: 1000 }}
                  >
                    {/* Reflective top gloss strip */}
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#c084fc]/50 to-transparent opacity-60" />

                    {/* Milestone header info */}
                    <div className="flex items-center gap-4 border-b border-white/5 pb-4 mb-4">
                      <span className={twMerge(
                        "flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-inner bg-gradient-to-br shrink-0",
                        isActive ? item.accent : "from-slate-800 to-slate-900"
                      )}>
                        <Icon className="h-5.5 w-5.5" />
                      </span>
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-[0.16em] text-violet">
                          {item.subtitle}
                        </span>
                        <h4 className="text-base font-black text-white leading-tight mt-0.5">{item.title}</h4>
                      </div>
                    </div>

                    {/* Milestone description */}
                    <p className="text-xs leading-6 text-slate-300/85 h-24 overflow-y-auto pr-1">
                      {item.copy}
                    </p>

                    {/* Glowing Accent Ring */}
                    {isActive && (
                      <div className="pointer-events-none absolute -inset-px rounded-[2rem] shadow-[0_0_24px_rgba(167,139,250,0.12)_inset]" />
                    )}

                    {/* Year badge overlay inside card */}
                    <span className="absolute bottom-4 right-6 text-3xl font-black text-white/5 select-none tabular-nums">
                      {item.year}
                    </span>
                  </motion.div>
                </div>
              );
            })}

            {/* End Spacer to allow perfect dynamic centering for the last card natively */}
            <div className="w-[15vw] sm:w-[27.5vw] md:w-[34vw] shrink-0" aria-hidden="true" />
          </div>
        </div>

        {/* Scroll Progress track bottom bar */}
        <div className="mx-auto max-w-xl mt-6">
          <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden relative border border-white/5">
            <motion.div
              style={{ width: `${scrollProgress * 100}%` }}
              className="h-full rounded-full bg-gradient-to-r from-violet via-[#c084fc] to-aqua shadow-[0_0_10px_rgba(192,132,252,0.7)]"
            />
          </div>
          {isDragHintVisible && (
            <p className="mt-3 text-center text-[10px] font-bold uppercase tracking-widest text-slate-500 animate-pulse">
              ← Swipe, Drag, or Click Cards to Explore →
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
