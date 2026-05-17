"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { title: "Home", href: "/" },
  { title: "Products", href: "/products" },
  { title: "Technology", href: "#infrastructure" },
  { title: "Industries", href: "/industries" },
  { title: "About", href: "/our-story" },
  { title: "Contact", href: "/contact" }
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#020617]/58 text-white shadow-[0_18px_70px_rgba(0,0,0,0.28)] backdrop-blur-2xl">
      <nav className="container-px mx-auto flex h-20 max-w-7xl items-center justify-between">
        <Link href="/" className="focus-ring flex items-center gap-3 rounded-full">
          <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl border border-white/25 bg-white/10 text-sm font-black text-white shadow-glow backdrop-blur-xl">
            <span className="absolute inset-0 bg-gradient-to-br from-white/20 via-violet/35 to-plasma/20" />
            <span className="relative">BT</span>
          </span>
          <span className="text-lg font-black tracking-tight text-white drop-shadow">BEST Financial Technologies</span>
        </Link>
        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="focus-ring rounded-full px-4 py-2 text-sm font-bold text-white/68 transition hover:bg-white/10 hover:text-white"
            >
              {link.title}
            </Link>
          ))}
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/contact"
            className="focus-ring group relative inline-flex min-h-11 items-center justify-center overflow-hidden rounded-full bg-white px-5 text-sm font-black text-ink shadow-glow transition hover:bg-brand-100"
          >
            <span className="absolute inset-y-0 left-[-45%] w-1/3 rotate-12 bg-gradient-to-r from-transparent via-aqua/40 to-transparent blur-sm transition duration-700 group-hover:left-[120%]" />
            <span className="relative">Schedule a Demo</span>
          </Link>
        </div>
        <button
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/14 bg-white/10 text-white lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="container-px mx-auto max-w-7xl pb-5 lg:hidden"
          >
            <div className="rounded-[1.5rem] border border-white/12 bg-white/[0.07] p-3 shadow-glow backdrop-blur-2xl">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-3 text-sm font-black text-white/78 transition hover:bg-white/10 hover:text-white"
                >
                  {link.title}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-2 flex min-h-12 items-center justify-center rounded-full bg-white px-5 text-sm font-black text-ink"
              >
                Schedule a Demo
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
