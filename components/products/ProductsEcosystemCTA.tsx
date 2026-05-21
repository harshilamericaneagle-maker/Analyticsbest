"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { ProductFloatingStage } from "@/components/products/ProductFloatingStage";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { site } from "@/data/site";
import { twMerge } from "tailwind-merge";

export function ProductsEcosystemCTA() {
  return (
    <section className="bg-soft pb-24 pt-8 sm:pb-28">
      <div className="container-px mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-[2.5rem] border border-violet/16 bg-white shadow-[0_24px_80px_rgba(91,33,182,0.14)]"
        >
          <div className="grid lg:grid-cols-[1.05fr_1fr]">
            <div className="p-8 sm:p-12 lg:p-14">
              <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">One payment ecosystem</p>
              <h2 className="mt-4 heading-section text-balance">
                Every product connects into a single operating layer.
              </h2>
              <p className="mt-5 max-w-lg text-body">
                Cards, wallets, donations, POS intelligence, and compliance-ready controls — unified so your teams can
                launch, reconcile, and scale from one platform.
              </p>
              <Link href="/contact" className={twMerge(premiumButtonLayout, premiumButtonSizes.md, "mt-8")}>
                {site.contactLabel} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <ProductFloatingStage
              visual="cards"
              interactive
              className="min-h-[320px] rounded-none border-0 border-l border-violet/10 shadow-none lg:min-h-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
