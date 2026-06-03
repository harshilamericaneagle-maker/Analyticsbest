import { twMerge } from "tailwind-merge";
import { SECTION_WAVE_PATH, SECTION_WAVE_VIEWBOX, type SectionWaveTone, sectionWaveToneClass } from "./section-wave";

/** Bottom edge wave filled with the next section's background color. */
export function SectionWave({
  tone,
  height = "h-28 sm:h-36",
  className,
  style
}: {
  tone: SectionWaveTone;
  height?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      className={twMerge(
        "pointer-events-none absolute bottom-[-1px] left-0 z-10 w-full",
        height,
        sectionWaveToneClass[tone],
        className
      )}
      style={style}
      viewBox={SECTION_WAVE_VIEWBOX}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path fill="currentColor" d={SECTION_WAVE_PATH} />
    </svg>
  );
}
