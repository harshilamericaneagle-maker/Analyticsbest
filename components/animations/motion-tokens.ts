import type { Transition, Variants } from "framer-motion";

export const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

export const DURATION_REVEAL = 0.65;
export const DURATION_ENTRANCE = 0.75;
export const DURATION_FAST = 0.22;
export const STAGGER_CHILD = 0.12;
export const STAGGER_CARD = 0.1;

export const viewportReveal = {
  once: true,
  amount: 0.15,
  margin: "0px 0px -40px 0px"
} as const;

export const fadeUpTransition = (delay = 0, duration = DURATION_REVEAL): Transition => ({
  duration,
  ease: EASE_PREMIUM,
  delay
});

export const fadeUpHidden = { opacity: 0, y: 24 };
export const fadeUpVisible = { opacity: 1, y: 0 };

export const fadeUpVariants: Variants = {
  hidden: fadeUpHidden,
  visible: fadeUpVisible
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: STAGGER_CHILD,
      delayChildren: 0.05
    }
  }
};

export const staggerItemVariants: Variants = {
  hidden: fadeUpHidden,
  visible: {
    ...fadeUpVisible,
    transition: fadeUpTransition()
  }
};

export const scaleInVariants: Variants = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: DURATION_ENTRANCE, ease: EASE_PREMIUM, delay: 0.35 }
  }
};

export const reducedMotionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.01 } }
};

export const cardHoverTransition: Transition = {
  duration: 0.22,
  ease: EASE_PREMIUM
};
