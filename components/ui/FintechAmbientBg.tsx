"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/components/animations/use-reduced-motion";

type FintechAmbientBgProps = {
  variant?: "default" | "hero" | "subtle";
  className?: string;
};

export function FintechAmbientBg({ variant = "default", className = "" }: FintechAmbientBgProps) {
  const reduced = useReducedMotion();

  if (reduced) return null;

  const opacity = variant === "subtle" ? 0.35 : variant === "hero" ? 0.55 : 0.45;

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <motion.div
        className="absolute -left-16 top-12 h-64 w-64 rounded-full bg-violet/8 blur-3xl"
        animate={{ x: [0, 30, 0], y: [0, 18, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        style={{ opacity }}
      />
      <motion.div
        className="absolute right-0 top-1/4 h-72 w-72 rounded-full bg-aqua/6 blur-3xl"
        animate={{ x: [0, -24, 0], y: [0, -16, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        style={{ opacity }}
      />

      {/* Payment network lines */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.12]" aria-hidden>
        <defs>
          <linearGradient id="ambient-line" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <motion.line
          x1="8%" y1="30%" x2="35%" y2="45%"
          stroke="url(#ambient-line)"
          strokeWidth="1"
          animate={{ opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.line
          x1="65%" y1="20%" x2="92%" y2="55%"
          stroke="url(#ambient-line)"
          strokeWidth="1"
          animate={{ opacity: [0.15, 0.4, 0.15] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <motion.line
          x1="40%" y1="70%" x2="75%" y2="85%"
          stroke="url(#ambient-line)"
          strokeWidth="1"
          animate={{ opacity: [0.1, 0.35, 0.1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </svg>

      {/* Grid glow */}
      <div
        className="absolute inset-0 bg-grid-fade bg-[length:48px_48px] opacity-[0.04]"
        style={{
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)"
        }}
      />
    </div>
  );
}
