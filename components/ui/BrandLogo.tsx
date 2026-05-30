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
    return (
      <span className={twMerge("inline-flex max-w-[min(100%,280px)] items-center sm:max-w-none", className)}>
        {/* Full 1200×300 source PNG served unoptimized → always crisp on Retina & 4K */}
        <Image
          src={FULL_LOGO_SRC}
          alt="BEST Financial Technologies"
          width={1200}
          height={300}
          priority
          unoptimized
          className="h-[42px] w-auto max-w-full object-contain object-left sm:h-[50px]"
        />
      </span>
    );
  }

  return (
    <span className={twMerge("inline-flex items-center", className)}>
      <Image
        src={MARK_LOGO_SRC}
        alt="BEST Financial Technologies"
        width={512}
        height={512}
        priority
        unoptimized
        className="h-auto w-auto object-contain"
        style={{ width: size, height: size }}
      />
    </span>
  );
}
