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

export function MegaMenu({
  items,
  ctaHref,
  ctaText,
  showCta = false,
  className
}: {
  items: Item[];
  ctaHref: string;
  ctaText: string;
  showCta?: boolean;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={twMerge(
        "w-[min(36rem,calc(100vw-1.5rem))] overflow-hidden rounded-[2rem] border border-violet/20 bg-[#0c1230] p-3 shadow-[0_28px_80px_rgba(12,8,40,0.55)]",
        className
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(34,242,255,0.14),transparent_30%),radial-gradient(circle_at_84%_18%,rgba(155,92,255,0.16),transparent_36%)]" />
      <div className="relative grid gap-2 md:grid-cols-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="focus-ring group rounded-[1.35rem] border border-white/10 bg-white/[0.06] p-5 transition hover:border-aqua/40 hover:bg-white/[0.1]"
            >
              <div className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-aqua/20 bg-aqua/10 text-aqua">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-black leading-snug text-white">{item.title}</span>
                  {item.description ? (
                    <span className="mt-1 block text-sm leading-6 text-white/70">{item.description}</span>
                  ) : null}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
      {showCta && (
        <div className="relative mt-3 rounded-[1.35rem] border border-white/10 bg-white/[0.06] p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-black text-white">Payment ecosystems need motion and clarity.</p>
              <p className="mt-1 text-sm text-white/65">Explore card, wallet, donation, POS, and reporting paths.</p>
            </div>
            <Link href={ctaHref} className={twMerge(premiumButtonLayout, premiumButtonSizes.sm)}>
              {ctaText}
            </Link>
          </div>
        </div>
      )}
    </motion.div>
  );
}
