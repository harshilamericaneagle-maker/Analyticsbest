"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { twMerge } from "tailwind-merge";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { useReducedMotion } from "@/components/animations/use-reduced-motion";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  type?: "button" | "submit";
};

const variants = {
  primary: twMerge(premiumButtonLayout, premiumButtonSizes.md, "w-full sm:w-auto"),
  secondary:
    "focus-ring inline-flex min-h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-full border border-[rgba(155,124,246,0.22)] bg-[rgba(255,255,255,0.72)] px-5 py-3 text-sm font-bold text-[#9B7CF6] shadow-premium backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgba(155,124,246,0.35)] hover:bg-[rgba(255,255,255,0.9)] hover:shadow-[0_14px_36px_rgba(124,58,237,0.14)] active:translate-y-0 active:scale-[0.98] sm:w-auto sm:px-6",
  ghost:
    "focus-ring inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-[#9B7CF6] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[rgba(155,124,246,0.08)] active:translate-y-0 active:scale-[0.98] sm:w-auto"
};

export function Button({ href, children, variant = "primary", className, type = "button" }: ButtonProps) {
  const reduced = useReducedMotion();
  const classes = twMerge(variants[variant], className);

  const content = (
    <span className="relative z-10 inline-flex items-center gap-2">
      {children}
      {variant === "primary" ? <ArrowRight className="btn-arrow h-4 w-4" /> : null}
    </span>
  );

  const motionProps = reduced
    ? {}
    : {
        whileHover: { y: variant === "primary" ? undefined : -2 },
        whileTap: { scale: 0.98, y: 0 }
      };

  if (href) {
    return (
      <motion.div className="inline-flex w-full sm:w-auto" {...motionProps}>
        <Link href={href} className={classes}>
          {content}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button type={type} className={classes} {...motionProps}>
      {content}
    </motion.button>
  );
}
