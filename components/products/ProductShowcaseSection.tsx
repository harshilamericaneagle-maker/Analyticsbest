"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { ProductFloatingStage } from "@/components/products/ProductFloatingStage";
import { sceneToPanelVisual } from "@/components/products/product-visual-map";
import type { ProductSection } from "@/data/product-sections";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { twMerge } from "tailwind-merge";

const contentVariants = {
  rest: { y: 0 },
  hover: { y: -8, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

const ctaVariants = {
  rest: { opacity: 0.85, y: 0 },
  hover: { opacity: 1, y: -2, transition: { duration: 0.25 } }
};

const hintVariants = {
  rest: { opacity: 0, y: 10 },
  hover: { opacity: 1, y: 0, transition: { delay: 0.06 } }
};

export function ProductShowcaseSection({ section, reversed = false }: { section: ProductSection; reversed?: boolean }) {
  const visual = sceneToPanelVisual(section.scene);

  return (
    <section id={section.id} className="bg-soft py-16 text-[#190b35] sm:py-20">
      <div className="container-px mx-auto max-w-7xl">
        <motion.div
          initial="rest"
          whileHover="hover"
          animate="rest"
          className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14"
        >
          <motion.div
            className={reversed ? "lg:order-2" : undefined}
            variants={contentVariants}
            initial={{ opacity: 0, x: reversed ? 24 : -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">{section.eyebrow}</p>
            <h2 className="mt-4 heading-section text-balance">{section.title}</h2>
            <p className="mt-5 max-w-lg text-body">{section.description}</p>
            <motion.div variants={hintVariants} className="mt-3 text-sm font-semibold text-violet/70">
              Hover the panel to preview live motion
            </motion.div>
            <motion.div variants={ctaVariants}>
              <Link href={section.href} className={twMerge(premiumButtonLayout, premiumButtonSizes.sm, "mt-6")}>
                {section.cta} <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            className={reversed ? "lg:order-1" : undefined}
            initial={{ opacity: 0, x: reversed ? -24 : 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProductFloatingStage visual={visual} inheritHover className="min-h-[320px] sm:min-h-[360px]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
