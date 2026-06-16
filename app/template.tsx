"use client";

import { motion } from "framer-motion";
import { EASE_PREMIUM } from "@/components/animations/motion-tokens";
import { useReducedMotion } from "@/components/animations/use-reduced-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: EASE_PREMIUM }}
    >
      {children}
    </motion.div>
  );
}
