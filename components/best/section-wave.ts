/** Smooth concave wave — dips in the center, rises at the sides (matches reference layout). */
export const SECTION_WAVE_PATH =
  "M0,44 C130,74 270,106 418,124 C548,140 642,126 780,112 C966,92 1116,70 1280,58 C1358,52 1408,48 1440,44 L1440,180 L0,180 Z";

export const SECTION_WAVE_VIEWBOX = "0 0 1440 180";

export type SectionWaveTone =
  | "soft"
  | "soft-muted"
  | "soft-light"
  | "white"
  | "surface"
  | "band-pink"
  | "band-purple";

export const sectionWaveToneClass: Record<SectionWaveTone, string> = {
  soft: "text-soft",
  "soft-muted": "text-soft-muted",
  "soft-light": "text-soft-light",
  white: "text-white",
  surface: "text-surface",
  "band-pink": "text-band-pink",
  "band-purple": "text-band-purple"
};
