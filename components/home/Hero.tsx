"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FloatingCards } from "@/components/animations/FloatingCards";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
      <div className="container-px mx-auto grid max-w-7xl items-center gap-12 py-20 sm:py-24 lg:grid-cols-[0.92fr_1.08fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <Badge>Payment infrastructure for modern platforms</Badge>
          <h1 className="mt-6 max-w-4xl text-balance text-5xl font-black leading-[1.02] text-ink sm:text-6xl lg:text-7xl">
            Build payment products that move money with confidence.
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-muted">
            BEST unifies embedded payments, ACH, card processing, merchant onboarding, payouts, issuing, and bill
            presentment so teams can launch polished financial workflows faster.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact">Schedule a demo</Button>
            <Button href="/solutions" variant="secondary">
              Explore the platform
            </Button>
          </div>
          <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
            {["Card + ACH", "Payout rails", "Billing ops"].map((item) => (
              <p key={item} className="text-sm font-bold text-ink">
                {item}
              </p>
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <FloatingCards />
        </motion.div>
      </div>
    </section>
  );
}
