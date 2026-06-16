"use client";

import { motion } from "framer-motion";
import { cardHoverTransition } from "@/components/animations/motion-tokens";
import { useReducedMotion } from "@/components/animations/use-reduced-motion";

export function HoverLift({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={cardHoverTransition}
      className={className}
    >
      {children}
    </motion.div>
  );
}
