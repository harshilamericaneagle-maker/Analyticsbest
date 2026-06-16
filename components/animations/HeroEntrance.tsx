"use client";

import { Children, isValidElement } from "react";
import { motion } from "framer-motion";
import {
  reducedMotionVariants,
  scaleInVariants,
  staggerContainerVariants,
  staggerItemVariants
} from "@/components/animations/motion-tokens";
import { useReducedMotion } from "@/components/animations/use-reduced-motion";

type HeroEntranceProps = {
  children: React.ReactNode;
  className?: string;
  /** Index of child that should scale in (e.g. hero visual). Omit for text-only heroes. */
  visualIndex?: number;
};

export function HeroEntrance({ children, className, visualIndex }: HeroEntranceProps) {
  const reduced = useReducedMotion();
  const items = Children.toArray(children).filter(isValidElement);

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="visible"
      variants={staggerContainerVariants}
    >
      {items.map((child, index) => (
        <motion.div
          key={index}
          variants={visualIndex === index ? scaleInVariants : staggerItemVariants}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}
