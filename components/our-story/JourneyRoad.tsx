"use client";

import { CHRONO } from "./chrono-timeline-colors";
import {
  depthToRoadT,
  getRoadPoint,
  laneJourneyPath,
  milestoneLane,
  ROAD_LANES,
  ROAD_SURFACE_PATH
} from "./road-geometry";

type JourneyRoadProps = {
  milestoneCount: number;
  floatIndex: number;
};

export function JourneyRoad({ milestoneCount, floatIndex }: JourneyRoadProps) {
  const crossLines = [0.12, 0.28, 0.44, 0.58, 0.72, 0.86];

  return (
    <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d={ROAD_SURFACE_PATH} fill="rgba(28,36,58,0.75)" />
        <path d={ROAD_SURFACE_PATH} fill="url(#roadShade)" />

        {/* Lane strips — left & right only */}
        {ROAD_LANES.map((lane) => (
          <path
            key={`strip-${lane}`}
            d={laneJourneyPath(lane, 22)}
            stroke="none"
            fill={`url(#laneStrip-${lane})`}
            opacity={0.4}
          />
        ))}

        {crossLines.map((t) => {
          const left = getRoadPoint(t, "left");
          const right = getRoadPoint(t, "right");
          return (
            <line
              key={t}
              x1={left.x}
              y1={left.y}
              x2={right.x}
              y2={right.y}
              stroke={CHRONO.pathLine}
              strokeWidth="0.3"
              opacity="0.5"
            />
          );
        })}

        {/* Two card paths only — no center line */}
        {ROAD_LANES.map((lane) => (
          <path
            key={`path-${lane}`}
            d={laneJourneyPath(lane, 26)}
            fill="none"
            stroke={CHRONO.pathLine}
            strokeWidth="0.8"
            strokeLinecap="round"
            opacity="0.95"
          />
        ))}

        <path d="M3 92 L50 18" stroke={CHRONO.pathLine} strokeWidth="0.8" fill="none" opacity="0.95" />
        <path d="M97 92 L50 18" stroke={CHRONO.pathLine} strokeWidth="0.8" fill="none" opacity="0.95" />

        <defs>
          <linearGradient id="roadShade" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="rgba(26,33,56,0.12)" />
            <stop offset="50%" stopColor="rgba(26,33,56,0.4)" />
            <stop offset="100%" stopColor="rgba(20,27,48,0.92)" />
          </linearGradient>
          <linearGradient id="laneStrip-left" x1="0%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor="rgba(59,72,107,0.55)" />
            <stop offset="100%" stopColor="rgba(59,72,107,0.06)" />
          </linearGradient>
          <linearGradient id="laneStrip-right" x1="100%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor="rgba(59,72,107,0.55)" />
            <stop offset="100%" stopColor="rgba(59,72,107,0.06)" />
          </linearGradient>
        </defs>
      </svg>

      {Array.from({ length: milestoneCount }, (_, i) => {
        const depth = i - floatIndex;
        if (depth < -1.2 || depth > 4.5) return null;
        const lane = milestoneLane(i);
        const p = getRoadPoint(depthToRoadT(depth), lane);
        const isNear = Math.abs(depth) < 0.55;
        return (
          <div
            key={i}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: isNear ? 10 : 7,
              height: isNear ? 10 : 7,
              backgroundColor: isNear ? CHRONO.accent : CHRONO.pathLine,
              boxShadow: isNear ? `0 0 16px ${CHRONO.accent}` : undefined,
              opacity: isNear ? 1 : 0.7,
              border: "2px solid rgba(255,255,255,0.3)"
            }}
          />
        );
      })}
    </div>
  );
}
