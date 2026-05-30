"use client";

import { motion } from "framer-motion";

export function MovingDivider() {
  return (
    <section className="relative overflow-hidden bg-white pt-12 text-[#190b35] sm:pt-16">
      <div className="container-px relative mx-auto max-w-7xl pb-14 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.75, delay: 0.08 }}
          className="mx-auto mt-4 max-w-4xl heading-hero text-balance"
        >
          Where Modern Payment Solutions Converge
        </motion.h2>
      </div>
    </section>
  );
}
