import { twMerge } from "tailwind-merge";

type BrandLogoProps = {
  className?: string;
  size?: number;
  showLabel?: boolean;
  labelClassName?: string;
};

export function BrandLogo({ className, size = 44, showLabel = false, labelClassName }: BrandLogoProps) {
  const fontSize = size >= 40 ? "text-sm" : "text-xs";

  return (
    <span className={twMerge("inline-flex items-center gap-3", className)}>
      <span
        className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-violet/20 bg-violet font-black text-white shadow-[0_0_24px_rgba(124,58,237,0.18)]"
        style={{ width: size, height: size }}
        aria-hidden={showLabel}
      >
        <span className="absolute inset-0 bg-gradient-to-br from-white/20 via-violet to-[#6d28d9]/80" />
        <span className={twMerge("relative", fontSize)}>BT</span>
      </span>
      {showLabel ? (
        <span className={twMerge("text-sm font-black tracking-tight sm:text-base", labelClassName)}>
          BEST Financial Technologies
        </span>
      ) : null}
    </span>
  );
}
