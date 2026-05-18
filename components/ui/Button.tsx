"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { twMerge } from "tailwind-merge";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  type?: "button" | "submit";
};

const variants = {
  primary: "bg-violet text-white shadow-none hover:bg-[#6d28d9]",
  secondary: "border border-violet/18 bg-white text-violet shadow-none hover:border-violet/35 hover:bg-[#ebe6f6]",
  ghost: "text-violet hover:bg-violet/10"
};

export function Button({ href, children, variant = "primary", className, type = "button" }: ButtonProps) {
  const classes = twMerge(
    "focus-ring group relative inline-flex min-h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-full px-5 py-3 text-sm font-black transition duration-300 sm:w-auto sm:px-6 md:min-h-14 md:px-7",
    variants[variant],
    className
  );

  const content = (
    <>
      <span className="absolute inset-y-0 left-[-45%] w-1/3 rotate-12 bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-0 blur-sm transition duration-500 group-hover:left-[120%] group-hover:opacity-100" />
      <span className="absolute inset-0 rounded-full ring-1 ring-violet/15 transition group-hover:ring-violet/35" />
      <span className="relative z-10">{children}</span>
      {variant !== "ghost" ? <ArrowRight className="relative z-10 h-4 w-4 transition group-hover:translate-x-1" /> : null}
    </>
  );

  if (href) {
    return (
      <motion.span whileHover={{ y: -4, scale: 1.025 }} whileTap={{ scale: 0.97 }} className="inline-flex w-full sm:w-auto">
        <Link href={href} className={classes}>
          {content}
        </Link>
      </motion.span>
    );
  }

  return (
    <motion.button whileHover={{ y: -4, scale: 1.025 }} whileTap={{ scale: 0.97 }} type={type} className={classes}>
      {content}
    </motion.button>
  );
}
