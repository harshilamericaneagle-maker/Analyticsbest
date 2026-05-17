"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Contact, Layers3, Sparkles } from "lucide-react";

const cards = [
  {
    title: "About",
    href: "/our-story",
    icon: Sparkles,
    copy: "Leadership, payment history, and the thinking behind the BEST ecosystem.",
    items: ["Our Story", "Insights", "News"],
    mode: "about"
  },
  {
    title: "Products",
    href: "/products",
    icon: Layers3,
    copy: "Program-ready payment products for cards, wallets, giving, and reporting.",
    items: ["Custom Card Programs", "Donation Platforms", "E-Wallet / Gaming", "POS & Reporting Systems"],
    mode: "products"
  },
  {
    title: "Contact",
    href: "/contact",
    icon: Contact,
    copy: "Start a focused conversation and connect the right payment program path.",
    items: ["Schedule a discovery call", "Share program goals", "Connect with BEST"],
    mode: "contact"
  }
] as const;

export function GatewayCards() {
  return (
    <section id="gateway" className="relative overflow-hidden bg-white pb-36 pt-0 text-[#190b35]">
      <div className="container-px mx-auto max-w-7xl overflow-visible">
        <div className="grid overflow-visible px-1 py-8 gap-8 lg:grid-cols-3 lg:px-3">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -14, scale: 1.025 }}
                viewport={{ once: true, amount: 0.24 }}
                transition={{ type: "spring", stiffness: 210, damping: 22, delay: index * 0.08 }}
                className="group relative z-0 overflow-visible hover:z-20"
              >
                <Link
                  href={card.href}
                  className="relative block min-h-[500px] overflow-hidden rounded-[2rem] border border-violet/18 bg-[#190b35] text-white shadow-none transition-[filter] duration-300 group-hover:brightness-110"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(255,255,255,0.24),transparent_24%),radial-gradient(circle_at_80%_20%,rgba(188,132,255,0.42),transparent_34%),linear-gradient(140deg,#32115f,#8b5cf6_52%,#f4eaff)]" />
                  <motion.div
                    className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/24 blur-3xl"
                    animate={{ scale: [1, 1.25, 1], x: [0, -18, 0], y: [0, 16, 0] }}
                    transition={{ duration: 8 + index, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <motion.div
                    className="absolute -bottom-28 left-8 h-80 w-80 rounded-full bg-[#7c3aed]/36 blur-3xl"
                    animate={{ scale: [1, 1.18, 1], x: [0, 24, 0], y: [0, -18, 0] }}
                    transition={{ duration: 9 + index, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <AnimatedCardBackdrop mode={card.mode} />
                  <motion.div
                    className="absolute -left-1/2 top-0 h-full w-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/20 to-transparent blur-md"
                    animate={{ x: ["0%", "340%"] }}
                    transition={{ duration: 4.5, repeat: Infinity, delay: index * 0.7, ease: "easeInOut" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#150626] via-[#32115f]/62 to-white/4" />
                  <div className="absolute inset-x-6 bottom-6">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/24 bg-white/16 backdrop-blur-xl">
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <h3 className="mt-5 text-3xl font-black">{card.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/76">{card.copy}</p>
                    <div className="mt-5 grid gap-2">
                      {card.items.map((item, itemIndex) => (
                        <motion.span
                          key={item}
                          initial={{ opacity: 0, y: 16, scale: 0.94 }}
                          whileInView={{ opacity: 1, y: 0, scale: 1 }}
                          whileHover={{
                            y: -8,
                            scale: 1.055,
                            backgroundColor: "rgba(255,255,255,0.24)",
                            boxShadow: "0 18px 42px rgba(255,255,255,0.20), inset 0 0 0 1px rgba(255,255,255,0.22)"
                          }}
                          whileTap={{ scale: 0.97, y: -2 }}
                          viewport={{ once: true, amount: 0.5 }}
                          transition={{ type: "spring", stiffness: 260, damping: 18, delay: itemIndex * 0.06 }}
                          className="relative cursor-pointer overflow-hidden rounded-2xl border border-white/18 bg-white/10 px-4 py-3 text-sm font-black text-white/92 backdrop-blur-md"
                        >
                          <span className="absolute inset-y-0 left-[-40%] w-1/3 rotate-12 bg-gradient-to-r from-transparent via-white/40 to-transparent blur-sm transition duration-700 group-hover:left-[120%]" />
                          <span className="relative">{item}</span>
                        </motion.span>
                      ))}
                    </div>
                    <motion.span
                      whileHover={{
                        y: -7,
                        scale: 1.08,
                        backgroundColor: "rgba(255,255,255,0.18)",
                        boxShadow: "0 20px 52px rgba(255,255,255,0.18), inset 0 0 0 1px rgba(255,255,255,0.26)"
                      }}
                      whileTap={{ scale: 0.96 }}
                      className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/22 bg-white/12 px-6 py-3 text-sm font-black text-white backdrop-blur-md"
                    >
                      Open <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </motion.span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
      <svg
        className="absolute bottom-[-1px] left-0 h-28 w-full text-[#fbf8ff] sm:h-36"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0,40 C118,70 256,104 398,126 C522,146 618,128 746,116 C940,96 1102,74 1276,62 C1352,56 1404,52 1440,48 L1440,180 L0,180 Z"
        />
      </svg>
    </section>
  );
}

function AnimatedCardBackdrop({ mode }: { mode: "about" | "products" | "contact" }) {
  if (mode === "about") {
    const storyItems = ["Our Story", "Insights", "News"];

    return (
      <div className="absolute inset-0 opacity-80">
        <motion.div
          className="absolute left-8 top-14 h-72 w-px bg-gradient-to-b from-white/0 via-white/70 to-white/0"
          animate={{ scaleY: [0.7, 1.05, 0.7], opacity: [0.35, 0.8, 0.35] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
        />
        {storyItems.map((item, index) => (
          <motion.div
            key={item}
            className="absolute left-14 right-8 rounded-2xl border border-white/20 bg-white/14 p-4 backdrop-blur-xl"
            style={{ top: 54 + index * 78 }}
            animate={{ x: [0, index % 2 ? 8 : -8, 0], opacity: [0.62, 0.92, 0.62] }}
            transition={{ duration: 4.2 + index * 0.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <p className="text-xs font-black uppercase tracking-[0.16em] text-white/80">{item}</p>
            <div className="mt-3 h-2 w-28 rounded-full bg-white/32" />
          </motion.div>
        ))}
        <motion.div
          className="absolute right-8 top-8 h-20 w-20 rounded-full border border-white/24 bg-white/10"
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
        >
          <span className="absolute left-1/2 top-[-6px] h-3 w-3 -translate-x-1/2 rounded-full bg-white shadow-[0_0_24px_rgba(255,255,255,0.8)]" />
        </motion.div>
      </div>
    );
  }

  if (mode === "products") {
    const nodes = ["Cards", "Giving", "Wallet", "Reports"];

    return (
      <div className="absolute inset-0 opacity-85">
        <motion.div
          className="absolute right-8 top-12 h-32 w-52 rounded-[1.5rem] border border-white/24 bg-gradient-to-br from-white/32 to-violet/20 p-5 backdrop-blur-xl"
          animate={{ y: [0, -14, 0], rotate: [0, 2, 0] }}
          transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="absolute left-5 top-5 h-8 w-11 rounded-lg bg-white/36" />
          <div className="absolute bottom-5 left-5 h-2 w-28 rounded-full bg-white/50" />
          <div className="absolute bottom-5 right-5 h-8 w-8 rounded-full border border-white/36" />
        </motion.div>
        <motion.div
          className="absolute left-8 top-40 h-32 w-44 rounded-[1.5rem] border border-white/18 bg-white/12 p-4 backdrop-blur-xl"
          animate={{ y: [0, 12, 0], rotate: [0, -1.5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="grid grid-cols-4 items-end gap-2">
            {[38, 64, 44, 82].map((height) => (
              <motion.span
                key={height}
                className="rounded-t-lg bg-white/54"
                animate={{ height: [height * 0.5, height, height * 0.65] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              />
            ))}
          </div>
        </motion.div>
        {nodes.map((node, index) => (
          <motion.div
            key={node}
            className="absolute rounded-full border border-white/18 bg-white/12 px-4 py-2 text-xs font-black text-white/78 backdrop-blur-xl"
            style={{
              left: index % 2 === 0 ? 34 : "auto",
              right: index % 2 === 1 ? 30 : "auto",
              top: 76 + index * 56
            }}
            animate={{ y: [0, index % 2 ? 10 : -10, 0], opacity: [0.64, 0.96, 0.64] }}
            transition={{ duration: 4 + index * 0.35, repeat: Infinity, ease: "easeInOut" }}
          >
            {node}
          </motion.div>
        ))}
      </div>
    );
  }

  return (
    <div className="absolute inset-0 opacity-85">
      <motion.div
        className="absolute left-8 top-16 rounded-[1.5rem] border border-white/18 bg-white/14 p-4 backdrop-blur-xl"
        animate={{ y: [0, -10, 0], opacity: [0.66, 0.95, 0.66] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <p className="text-xs font-black uppercase tracking-[0.14em] text-white/82">Discovery call</p>
        <div className="mt-3 h-2 w-32 rounded-full bg-white/30" />
      </motion.div>
      <motion.div
        className="absolute right-8 top-32 rounded-[1.5rem] border border-white/18 bg-white/14 p-4 backdrop-blur-xl"
        animate={{ y: [0, 12, 0], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 4.7, repeat: Infinity, ease: "easeInOut" }}
      >
        <p className="text-xs font-black uppercase tracking-[0.14em] text-white/82">Program overview</p>
        <div className="mt-3 h-2 w-36 rounded-full bg-white/26" />
      </motion.div>
      <motion.div
        className="absolute left-1/2 top-40 flex h-28 w-28 -translate-x-1/2 items-center justify-center rounded-full border border-white/24 bg-white/10"
        animate={{ scale: [1, 1.16, 1], boxShadow: ["0 0 20px rgba(255,255,255,.12)", "0 0 80px rgba(168,85,247,.42)", "0 0 20px rgba(255,255,255,.12)"] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <Contact className="h-8 w-8 text-white/80" />
      </motion.div>
      <motion.div
        className="absolute left-12 top-64 h-px w-56 bg-gradient-to-r from-white/0 via-white/58 to-white/0"
        animate={{ scaleX: [0.6, 1, 0.6], opacity: [0.3, 0.82, 0.3] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
