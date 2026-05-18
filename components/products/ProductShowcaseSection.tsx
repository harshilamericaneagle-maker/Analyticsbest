"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { ProductSceneViewport } from "./ProductSceneViewport";
import type { ProductSection } from "@/data/product-sections";

export function ProductShowcaseSection({ section, reversed = false }: { section: ProductSection; reversed?: boolean }) {
  return (
    <section id={section.id} className="bg-soft py-16 text-[#190b35] sm:py-20">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <motion.div
            className={reversed ? "lg:order-2" : undefined}
            initial={{ opacity: 0, x: reversed ? 24 : -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">{section.eyebrow}</p>
            <h2 className="mt-4 text-balance text-3xl font-black leading-tight sm:text-4xl">{section.title}</h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-[#3d3157]/72">{section.description}</p>
            <Link
              href={section.href}
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-violet/20 bg-white px-5 py-3 text-sm font-black text-violet shadow-sm transition hover:border-violet/40 hover:bg-[#f4efff]"
            >
              {section.cta} <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.div
            className={reversed ? "lg:order-1" : undefined}
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProductSceneViewport variant={section.scene} className="min-h-[300px] sm:min-h-[340px]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
