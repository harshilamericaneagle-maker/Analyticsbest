/**
 * Two wide perspective paths — cards on left & right only.
 * Center is open space (no path, no cards). Coords are 0–100 for CSS %.
 */

export type RoadLane = "left" | "right";

export const ROAD_LANES: RoadLane[] = ["left", "right"];

export const PATH_COUNT = 2;

export type RoadPoint = {
  x: number;
  y: number;
  scale: number;
  roadWidth: number;
};

const VP = { x: 50, y: 18 };
const NEAR_Y = 92;
const NEAR_HALF_WIDTH = 48;

function roadEdges(t: number) {
  const halfWidth = NEAR_HALF_WIDTH * t * t;
  const y = VP.y + (NEAR_Y - VP.y) * t;
  return {
    left: VP.x - halfWidth,
    right: VP.x + halfWidth,
    y
  };
}

const LANE_POSITION: Record<RoadLane, number> = {
  left: 0.14,
  right: 0.86
};

export function depthToRoadT(depth: number): number {
  return Math.max(0.05, Math.min(0.97, 0.7 - depth * 0.11));
}

export function getRoadPoint(t: number, lane: RoadLane): RoadPoint {
  const { left, right, y } = roadEdges(t);
  const roadWidth = right - left;
  const x = left + roadWidth * LANE_POSITION[lane];
  const scale = 0.36 + t * 0.64;

  return { x, y, scale, roadWidth };
}

export function getRoadPointFromDepth(depth: number, lane: RoadLane): RoadPoint {
  return getRoadPoint(depthToRoadT(depth), lane);
}

/** Alternate cards: left path vs right path only */
export function milestoneLane(index: number): RoadLane {
  return index % 2 === 0 ? "left" : "right";
}

export function laneJourneyPath(lane: RoadLane, steps = 20): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const p = getRoadPoint(i / steps, lane);
    pts.push(`${p.x},${p.y}`);
  }
  return `M ${pts.join(" L ")}`;
}

export const ROAD_SURFACE_PATH = "M3 92 L50 18 L97 92 Z";
