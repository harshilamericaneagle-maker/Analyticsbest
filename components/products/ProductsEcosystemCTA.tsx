"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { ProductSceneViewport } from "./ProductSceneViewport";

export function ProductsEcosystemCTA() {
  return (
    <section className="bg-[#ebe6f6] pb-24 pt-8 sm:pb-28">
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
              <h2 className="mt-4 text-balance text-3xl font-black text-[#190b35] sm:text-5xl">
                Every product connects into a single operating layer.
              </h2>
              <p className="mt-5 max-w-lg text-base leading-7 text-[#3d3157]/72">
                Cards, wallets, donations, POS intelligence, and compliance-ready controls — unified so your teams can launch, reconcile, and scale from one platform.
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-violet px-6 py-3 text-sm font-black text-white shadow-[0_12px_40px_rgba(124,58,237,0.35)] transition hover:bg-[#6d28d9]"
              >
                Schedule a demo <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <ProductSceneViewport variant="ecosystem" className="min-h-[320px] rounded-none border-0 border-l border-violet/10 shadow-none lg:min-h-full" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
