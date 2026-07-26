"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronRight } from "lucide-react";
import { navigation } from "@/data/navigation";
import { site } from "@/data/site";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { twMerge } from "tailwind-merge";
import { trackContactClick } from "@/lib/analytics";

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[300] bg-black/60 backdrop-blur-md lg:hidden"
        >
          {/* Backdrop Click to Close */}
          <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

          <motion.div
            initial={{ x: "100%", opacity: 0.6 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0.6 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative ml-auto flex h-full w-[min(380px,100%)] flex-col justify-between overflow-y-auto border-l border-white/10 bg-slate-950/85 p-6 shadow-2xl shadow-black/80 backdrop-blur-2xl"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <Link href="/" onClick={onClose} className="text-base font-black uppercase tracking-wider text-white">
                  {site.name}
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation"
                  className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10 active:scale-95"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-8 space-y-8">
                <MenuGroup title="Products" items={navigation.products} onClose={onClose} />
                <MenuGroup title="Who We Are" items={navigation.whoWeAre} onClose={onClose} />
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-xs text-white/50 mb-4 leading-relaxed">
                Modern compliance-minded payment solutions for custom card, donation, wallet, and POS programs.
              </p>
              <Link
                href="/contact"
                onClick={() => {
                  trackContactClick("mobile_menu");
                  onClose();
                }}
                className={twMerge(
                  premiumButtonLayout,
                  premiumButtonSizes.md,
                  "w-full text-center flex items-center justify-center gap-2 bg-gradient-to-r from-violet to-aqua font-bold text-white shadow-lg hover:brightness-110 transition"
                )}
              >
                Let&apos;s Connect
                <ChevronRight className="h-4 w-4" />
              </Link>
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
  items: { title: string; href: string; description?: string }[];
  onClose: () => void;
}) {
  return (
    <div>
      <p className="text-xs font-black uppercase tracking-[0.18em] text-aqua">{title}</p>
      <div className="mt-4 grid gap-3">
        {items.map((item, index) => (
          <motion.div
            key={item.href}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: 0.08 + index * 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href={item.href}
              onClick={onClose}
              className="group block rounded-xl border border-white/5 bg-white/[0.03] p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet/30 hover:bg-white/[0.07]"
            >
            <div className="flex items-center justify-between">
              <div>
                <span className="block text-sm font-bold text-white group-hover:text-aqua transition-colors">
                  {item.title}
                </span>
                {item.description && (
                  <span className="mt-0.5 block text-xs leading-normal text-white/60">
                    {item.description}
                  </span>
                )}
              </div>
              <ChevronRight className="h-4 w-4 text-white/30 group-hover:text-aqua group-hover:translate-x-0.5 transition-all" />
            </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
