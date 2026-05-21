"use client";

import { motion } from "framer-motion";
import { ProductPanelVisual } from "@/components/best/ProductPanelVisual";
import { ProductFloatingDecor } from "@/components/products/ProductFloatingDecor";
import type { PanelVisual } from "@/components/products/product-visual-map";
import { twMerge } from "tailwind-merge";

const stageVariants = {
  rest: {
    y: 0,
    scale: 1,
    boxShadow: "0 12px 40px rgba(124, 58, 237, 0.08)"
  },
  hover: {
    y: -12,
    scale: 1.02,
    boxShadow: "0 28px 70px rgba(124, 58, 237, 0.22)",
    transition: { type: "spring", stiffness: 320, damping: 26 }
  }
};

const glowVariants = {
  rest: { opacity: 0 },
  hover: { opacity: 1, transition: { duration: 0.25 } }
};

const gradientVariants = {
  rest: { opacity: 0.5 },
  hover: { opacity: 1, transition: { duration: 0.35 } }
};

export function ProductFloatingStage({
  visual,
  className,
  interactive = true,
  inheritHover = false
}: {
  visual: PanelVisual;
  className?: string;
  /** Own hover state when true (e.g. hero). */
  interactive?: boolean;
  /** Parent motion row drives hover via variants (showcase sections). */
  inheritHover?: boolean;
}) {
  const selfHover = interactive && !inheritHover;

  return (
    <motion.div
      initial={selfHover ? "rest" : undefined}
      animate={selfHover ? "rest" : undefined}
      whileHover={selfHover ? "hover" : undefined}
      variants={stageVariants}
      className={twMerge(
        "relative min-h-[300px] overflow-hidden rounded-[2rem] border border-violet/14 bg-gradient-to-br from-[#f7f4fc] via-white to-[#ede8f8] sm:min-h-[340px]",
        className
      )}
    >
      <motion.div
        variants={glowVariants}
        className="pointer-events-none absolute -inset-px rounded-[2rem] shadow-[0_0_0_1px_rgba(124,58,237,0.32),0_0_36px_rgba(124,58,237,0.24)]"
        aria-hidden
      />
      <motion.div
        variants={gradientVariants}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_18%,rgba(124,58,237,0.16),transparent_42%),linear-gradient(160deg,rgba(255,255,255,0.9),rgba(236,230,248,0.55))]"
        aria-hidden
      />
      <motion.div
        animate={{ x: ["-120%", "140%"] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-y-0 left-0 w-[42%] skew-x-[-14deg] bg-gradient-to-r from-transparent via-white/40 to-transparent"
        aria-hidden
      />

      <ProductFloatingDecor visual={visual} />

      <div className="relative z-10 flex min-h-[inherit] items-center justify-center px-4 py-8 sm:px-6">
        <div className="w-full max-w-md">
          <ProductPanelVisual visual={visual} />
        </div>
      </div>
    </motion.div>
  );
}
