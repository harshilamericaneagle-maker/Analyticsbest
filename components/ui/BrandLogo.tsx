import Image from "next/image";
import { twMerge } from "tailwind-merge";

const FULL_LOGO_SRC = "/brand/best-logo-full.png";
const MARK_LOGO_SRC = "/brand/best-logo-mark.png";

type BrandLogoProps = {
  className?: string;
  size?: number;
  showLabel?: boolean;
  labelClassName?: string;
};

export function BrandLogo({ className, size = 44, showLabel = false }: BrandLogoProps) {
  if (showLabel) {
    const height = Math.max(38, size);
    const width = Math.round(height * 2.55);

    return (
      <span className={twMerge("inline-flex max-w-[min(100%,280px)] items-center sm:max-w-none", className)}>
        <Image
          src={FULL_LOGO_SRC}
          alt="BEST Financial Technologies"
          width={width}
          height={height}
          priority
          className="h-[38px] w-auto max-w-full object-contain object-left sm:h-[44px]"
        />
      </span>
    );
  }

  return (
    <span className={twMerge("inline-flex items-center", className)}>
      <Image
        src={MARK_LOGO_SRC}
        alt="BEST Financial Technologies"
        width={size}
        height={size}
        className="h-auto w-auto object-contain"
        style={{ width: size, height: size }}
      />
    </span>
  );
}
