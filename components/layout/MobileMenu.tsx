"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { navigation } from "@/data/navigation";
import { site } from "@/data/site";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { twMerge } from "tailwind-merge";

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md lg:hidden"
        >
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="ml-auto h-full w-[min(430px,100%)] overflow-y-auto border-l border-white/10 bg-ink p-6 shadow-glow"
          >
            <div className="flex items-center justify-between">
              <Link href="/" onClick={onClose} className="text-lg font-black text-white">
                BEST Financial Technologies
              </Link>
              <button type="button" onClick={onClose} aria-label="Close navigation" className="focus-ring rounded-full p-2 text-white hover:bg-white/10">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-8 space-y-8">
              <MenuGroup title="About" items={navigation.about} onClose={onClose} />
              <MenuGroup title="Products" items={navigation.products} onClose={onClose} />
              <div className="grid gap-3 border-t border-white/10 pt-6">
                <Link href="/contact" onClick={onClose} className="text-base font-bold text-white">
                  {site.contactLabel}
                </Link>
                <Link href="/contact" onClick={onClose} className={twMerge(premiumButtonLayout, premiumButtonSizes.md, "mt-2 w-full")}>
                  {site.contactLabel}
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function MenuGroup({
  title,
  items,
  onClose
}: {
  title: string;
  items: { title: string; href: string }[];
  onClose: () => void;
}) {
  return (
    <div>
      <p className="text-xs font-black uppercase tracking-[0.18em] text-aqua">{title}</p>
      <div className="mt-4 grid gap-4">
        {items.map((item) => (
          <Link key={item.href} href={item.href} onClick={onClose} className="text-base font-bold text-white/84">
            {item.title}
          </Link>
        ))}
      </div>
    </div>
  );
}
