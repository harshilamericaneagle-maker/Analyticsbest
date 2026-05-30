"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";

const greeting =
  "Hi, I can help you explore BEST Financial Technologies’ payment solutions. Are you interested in card programs, Custom Donation Platforms, DubHub E-Wallet, or POS/reporting systems?";

const quickReplies = [
  { label: "Custom Card Programs", href: "/products/custom-card-programs" },
  { label: "Custom Donation Platforms", href: "/products/custom-donation-platforms" },
  { label: "DubHub E-Wallet", href: "/products/dubhub-ewallet" },
  { label: "POS & Reporting", href: "/products/pos-reporting-systems" },
  { label: "Let’s Connect", href: "/contact" }
];

/** Demo assistant UI — replace with live AI integration when ready. */
export const SURVEY_EMBED_URL = process.env.NEXT_PUBLIC_BEST_SURVEY_URL ?? "";

export function BestChatbot() {
  const [open, setOpen] = useState(false);

  return (
    <div className="pointer-events-none fixed bottom-5 right-4 z-[180] sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="pointer-events-auto mb-3 w-[min(100vw-2rem,22rem)] overflow-hidden rounded-[1.5rem] border border-violet/16 bg-white/95 shadow-[0_24px_60px_rgba(124,58,237,0.2)] backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-[#190b35]/[0.06] px-4 py-3">
              <p className="text-sm font-black text-[#190b35]">Payment Program Assistant</p>
              <button
                type="button"
                aria-label="Close assistant"
                onClick={() => setOpen(false)}
                className="focus-ring rounded-full p-1 text-violet transition hover:bg-violet/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3 p-4">
              <p className="text-sm leading-6 text-[#3d3157]/80">{greeting}</p>
              <div className="flex flex-wrap gap-2">
                {quickReplies.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-full border border-violet/14 bg-soft px-3 py-1.5 text-xs font-bold text-violet transition hover:border-violet/30 hover:bg-white"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <p className="text-[11px] text-[#3d3157]/50">Navigation helper (Simple layout). Full AI chatbot capability is future scope.</p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button
        type="button"
        aria-label="Open Ask BEST assistant"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="pointer-events-auto focus-ring inline-flex items-center gap-2 rounded-full border border-violet/20 bg-white/90 px-4 py-3 text-sm font-black text-violet shadow-[0_12px_32px_rgba(124,58,237,0.18)] backdrop-blur transition hover:border-violet/35 hover:bg-white"
      >
        <MessageCircle className="h-5 w-5" />
        Ask BEST
      </button>
    </div>
  );
}
