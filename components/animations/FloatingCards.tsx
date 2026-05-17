"use client";

import { motion } from "framer-motion";
import { ArrowDownLeft, ArrowUpRight, CreditCard, ShieldCheck, Smartphone } from "lucide-react";

export function FloatingCards() {
  return (
    <div className="relative min-h-[480px] overflow-hidden rounded-[2rem] border border-line bg-white shadow-soft">
      <div className="absolute inset-0 bg-grid-fade bg-[length:32px_32px] opacity-70" />
      <div className="absolute inset-x-8 top-8 rounded-[1.5rem] border border-line bg-white/90 p-5 shadow-soft backdrop-blur">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">Platform volume</p>
            <p className="mt-2 text-3xl font-black text-ink">$8.42M</p>
          </div>
          <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">+18.6%</span>
        </div>
        <div className="mt-6 grid grid-cols-7 items-end gap-2">
          {[45, 62, 50, 74, 68, 88, 96].map((height, index) => (
            <motion.div
              key={height}
              initial={{ height: 20 }}
              animate={{ height }}
              transition={{ delay: index * 0.08, duration: 0.7 }}
              className="rounded-t-xl bg-gradient-to-t from-brand-600 to-aqua"
            />
          ))}
        </div>
      </div>

      <motion.div
        animate={{ y: [0, -14, 0], rotate: [0, -1.5, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
        className="absolute bottom-14 left-8 w-64 rounded-[1.5rem] bg-ink p-5 text-white shadow-glow"
      >
        <div className="flex items-center justify-between">
          <CreditCard className="h-6 w-6 text-aqua" />
          <p className="text-xs font-bold text-white/60">VIRTUAL CARD</p>
        </div>
        <p className="mt-10 text-lg font-bold tracking-[0.18em]">4927 •••• •••• 1840</p>
        <div className="mt-6 flex items-center justify-between text-xs text-white/60">
          <span>BLUEFORGE</span>
          <span>08/29</span>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 12, 0], rotate: [0, 1.5, 0] }}
        transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
        className="absolute bottom-24 right-8 w-56 rounded-[1.5rem] border border-line bg-white p-4 shadow-soft"
      >
        <div className="flex items-center gap-3">
          <span className="rounded-xl bg-brand-50 p-2 text-brand-600">
            <Smartphone className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-bold text-ink">Text payment sent</p>
            <p className="text-xs text-muted">Customer link delivered</p>
          </div>
        </div>
      </motion.div>

      <div className="absolute right-10 top-40 grid gap-3">
        {[
          { label: "ACH debit settled", value: "$24,900", icon: ArrowDownLeft },
          { label: "Push-to-card payout", value: "$1,284", icon: ArrowUpRight },
          { label: "Risk checks passed", value: "2,418", icon: ShieldCheck }
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="flex min-w-60 items-center gap-3 rounded-2xl border border-line bg-white/95 p-3 shadow-sm">
              <span className="rounded-xl bg-brand-50 p-2 text-brand-600">
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold text-ink">{item.value}</p>
                <p className="truncate text-xs text-muted">{item.label}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
