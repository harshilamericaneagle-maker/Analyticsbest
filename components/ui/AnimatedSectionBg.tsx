"use client";

import { motion } from "framer-motion";

export function AnimatedSectionBg() {
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
      animate={{ opacity: [0.55, 0.85, 0.55] }}
      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
    >
      <motion.div
        className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-violet/10 blur-3xl"
        animate={{ x: [0, 40, 0], y: [0, 24, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-[#b78cff]/14 blur-3xl"
        animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.div>
  );
}
