"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { ProductSceneViewport } from "./ProductSceneViewport";

export function ProductsPageHero() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_18%_20%,rgba(124,58,237,0.12),transparent_38%),linear-gradient(180deg,#ffffff,#ebe6f6)] py-16 text-[#190b35] sm:py-20 lg:py-24">
      <motion.div className="container-px relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Products</p>
          <h1 className="mt-5 max-w-xl text-balance text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
            A connected payment ecosystem for modern operators.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-[#3d3157]/70">
            Floating card processing, programmable wallets, donation flows, POS intelligence, and compliance-ready controls — all in one platform.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-violet px-5 py-3 text-sm font-black text-white shadow-[0_12px_40px_rgba(124,58,237,0.35)] transition hover:bg-[#6d28d9]"
          >
            Contact BEST <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <ProductSceneViewport variant="hero" className="min-h-[340px] sm:min-h-[400px] lg:min-h-[440px]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
