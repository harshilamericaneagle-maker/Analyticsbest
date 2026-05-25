"use client";

import { useState } from "react";
import type { OurStoryMilestone } from "@/data/our-story-timeline";
import { CHRONO } from "./chrono-timeline-colors";

type TimelineMilestoneCard3DProps = {
  item: OurStoryMilestone;
  index: number;
  isActive: boolean;
  isHovered: boolean;
  style: React.CSSProperties;
  onSelect: () => void;
  onHover: (hovered: boolean) => void;
};

/** Flat 2D card — always faces the screen (ChronoFlo-style readable panel) */
export function TimelineMilestoneCard3D({
  item,
  index,
  isActive,
  isHovered,
  style,
  onSelect,
  onHover
}: TimelineMilestoneCard3DProps) {
  const [expanded, setExpanded] = useState(false);
  const Icon = item.icon;
  const live = isActive || isHovered || expanded;
  const bg = live ? CHRONO.accent : CHRONO.card;

  return (
    <button
      type="button"
      onClick={() => {
        onSelect();
        setExpanded((v) => !v);
      }}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      onFocus={() => onHover(true)}
      onBlur={() => onHover(false)}
      className="group absolute w-[min(28vw,260px)] cursor-pointer text-left focus-ring sm:w-[240px] md:w-[260px]"
      style={{
        ...style,
        transformStyle: "flat",
        backfaceVisibility: "hidden"
      }}
      aria-pressed={isActive}
      aria-label={`${item.year}: ${item.title}`}
    >
      <div
        className="relative overflow-hidden rounded-sm border shadow-[0_20px_55px_rgba(0,0,0,0.5)]"
        style={{
          backgroundColor: bg,
          borderColor: live ? "rgba(255,255,255,0.3)" : CHRONO.cardBorder,
          boxShadow: live ? `0 0 36px ${CHRONO.accent}50, 0 28px 64px rgba(0,0,0,0.55)` : undefined
        }}
      >
        <div className="flex gap-4 p-5 sm:p-6">
          <div className="min-w-0 flex-1">
            <p className="font-heading text-xs font-black uppercase tracking-[0.16em] text-white">
              {item.title}
            </p>
            <p className="mt-1.5 text-xs font-bold tabular-nums text-white/75">{item.year}</p>
            <p
              className={`mt-3 text-sm leading-[1.6] text-white/90 ${
                live || expanded ? "" : "line-clamp-4"
              }`}
            >
              {item.description}
            </p>
          </div>
          <div
            className="flex h-[4.5rem] w-[4.5rem] shrink-0 items-center justify-center rounded-sm border border-white/15 bg-black/20"
            aria-hidden
          >
            <Icon className="h-8 w-8 text-white" strokeWidth={1.5} />
          </div>
        </div>
        <div className="border-t border-white/12 py-2.5 text-center">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/80">{item.badge}</span>
        </div>
        {live ? (
          <span className="pointer-events-none absolute inset-0 rounded-sm ring-2 ring-white/30" aria-hidden />
        ) : null}
      </div>

      {/* Ground reflection — vertical flip only, card stays 2D */}
      <div
        className="pointer-events-none absolute left-2 right-2 top-full mt-2 h-20 overflow-hidden opacity-20"
        aria-hidden
        style={{
          WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.4), transparent 90%)",
          maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.4), transparent 90%)"
        }}
      >
        <div
          className="h-full w-full rounded-sm"
          style={{ transform: "scaleY(-1)", backgroundColor: bg }}
        />
      </div>
    </button>
  );
}
