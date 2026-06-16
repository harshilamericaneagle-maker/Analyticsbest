"use client";

import { motion } from "framer-motion";
import { fadeUpHidden, fadeUpVisible, fadeUpTransition, viewportReveal } from "@/components/animations/motion-tokens";
import { useReducedMotion } from "@/components/animations/use-reduced-motion";

export function ScrollReveal({
  children,
  className,
  delay = 0
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={fadeUpHidden}
      whileInView={fadeUpVisible}
      viewport={viewportReveal}
      transition={fadeUpTransition(delay)}
      className={className}
    >
      {children}
    </motion.div>
  );
}
