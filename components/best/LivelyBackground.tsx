"use client";

import { motion } from "framer-motion";

export function LivelyBackground({ light = false }: { light?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {[0, 1, 2].map((index) => (
        <motion.div
          key={index}
          animate={{
            x: [0, index % 2 ? -34 : 42, 0],
            y: [0, index % 2 ? 40 : -32, 0],
            scale: [1, 1.12, 1]
          }}
          transition={{ duration: 8 + index * 2, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute h-64 w-64 rounded-full blur-3xl ${
            light ? "bg-violet/14" : index === 0 ? "bg-violet/18" : index === 1 ? "bg-white/10" : "bg-plasma/14"
          }`}
          style={{
            left: `${12 + index * 31}%`,
            top: `${12 + (index % 2) * 42}%`
          }}
        />
      ))}
    </div>
  );
}
