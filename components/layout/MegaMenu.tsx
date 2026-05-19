"use client";

import Link from "next/link";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { twMerge } from "tailwind-merge";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

type Item = {
  title: string;
  href: string;
  description?: string;
  icon: LucideIcon;
};

export function MegaMenu({ items, ctaHref, ctaText }: { items: Item[]; ctaHref: string; ctaText: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.96, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: 10, scale: 0.97, filter: "blur(8px)" }}
      transition={{ duration: 0.24, ease: "easeOut" }}
      className="absolute left-1/2 top-full z-40 mt-4 w-[min(940px,calc(100vw-2rem))] -translate-x-1/2 overflow-hidden rounded-[2rem] border border-white/12 bg-[#071129]/92 p-3 shadow-glow backdrop-blur-2xl"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(34,242,255,0.18),transparent_30%),radial-gradient(circle_at_84%_18%,rgba(155,92,255,0.2),transparent_36%)]" />
      <div className="relative grid gap-2 md:grid-cols-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="focus-ring group rounded-[1.35rem] border border-white/8 bg-white/[0.04] p-5 transition hover:border-aqua/40 hover:bg-white/[0.08]"
            >
              <div className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-aqua/20 bg-aqua/10 text-aqua shadow-[0_0_28px_rgba(34,242,255,0.18)]">
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-black text-white">{item.title}</span>
                  {item.description ? <span className="mt-1 block text-sm leading-6 text-white/62">{item.description}</span> : null}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
      <div className="relative mt-3 rounded-[1.35rem] border border-white/10 bg-white/[0.05] p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-black text-white">Payment ecosystems need motion and clarity.</p>
            <p className="mt-1 text-sm text-white/58">Explore card, wallet, donation, POS, and reporting paths.</p>
          </div>
          <Link href={ctaHref} className={twMerge(premiumButtonLayout, premiumButtonSizes.sm)}>
            {ctaText}
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
