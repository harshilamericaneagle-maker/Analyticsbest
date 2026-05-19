"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { twMerge } from "tailwind-merge";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";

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
    "focus-ring inline-flex min-h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-full border border-[rgba(155,124,246,0.22)] bg-[rgba(255,255,255,0.72)] px-5 py-3 text-sm font-bold text-[#9B7CF6] shadow-premium backdrop-blur-xl transition hover:border-[rgba(155,124,246,0.35)] hover:bg-[rgba(255,255,255,0.9)] sm:w-auto sm:px-6",
  ghost:
    "focus-ring inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-[#9B7CF6] transition hover:bg-[rgba(155,124,246,0.08)] sm:w-auto"
};

export function Button({ href, children, variant = "primary", className, type = "button" }: ButtonProps) {
  const classes = twMerge(variants[variant], className);

  const content = (
    <>
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
        {variant === "primary" ? <ArrowRight className="h-4 w-4" /> : null}
      </span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} className={classes}>
      {content}
    </button>
  );
}
