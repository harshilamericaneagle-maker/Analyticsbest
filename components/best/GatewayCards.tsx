"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const cards = [
  {
    title: "Who we are",
    href: "/our-story",
    items: ["Our Story", "Insights", "News"],
    mode: "about" as const
  },
  {
    title: "Contact",
    href: "/contact",
    items: ["Connect with BEST"],
    mode: "contact" as const
  }
];

export function GatewayCards() {
  return (
    <section id="gateway" className="relative overflow-hidden bg-white pb-36 pt-0 text-[#190b35]">
      <motion.div className="container-px mx-auto max-w-7xl overflow-visible">
        <motion.div className="grid overflow-visible px-1 py-8 gap-8 lg:grid-cols-2 lg:px-3">
          {cards.map((card, index) => (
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
                <motion.div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(255,255,255,0.24),transparent_24%),radial-gradient(circle_at_80%_20%,rgba(188,132,255,0.42),transparent_34%),linear-gradient(140deg,#32115f,#8b5cf6_52%,#f4eaff)]" />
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
                <motion.div className="absolute inset-0 bg-gradient-to-t from-[#150626] via-[#32115f]/62 to-white/4" />
                <motion.div className="absolute inset-x-6 bottom-6">
                  <h3 className="text-3xl font-black">{card.title}</h3>
                  <motion.div className={`grid gap-2 ${card.mode === "contact" ? "mt-8" : "mt-5"}`}>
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
                        className={`relative cursor-pointer overflow-hidden rounded-2xl border border-white/18 bg-white/10 text-sm font-black text-white/92 backdrop-blur-md ${
                          card.mode === "contact" ? "px-6 py-4 text-center" : "px-4 py-3"
                        }`}
                      >
                        <span className="absolute inset-y-0 left-[-40%] w-1/3 rotate-12 bg-gradient-to-r from-transparent via-white/40 to-transparent blur-sm transition duration-700 group-hover:left-[120%]" />
                        <span className="relative">{item}</span>
                      </motion.span>
                    ))}
                  </motion.div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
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

function AnimatedCardBackdrop({ mode }: { mode: "about" | "contact" }) {
  if (mode === "about") {
    const storyItems = ["Our Story", "Insights", "News"];

    return (
      <motion.div className="absolute inset-0 opacity-80">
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
            <motion.div className="mt-3 h-2 w-28 rounded-full bg-white/32" />
          </motion.div>
        ))}
        <motion.div
          className="absolute right-8 top-8 h-20 w-20 rounded-full border border-white/24 bg-white/10"
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
        >
          <span className="absolute left-1/2 top-[-6px] h-3 w-3 -translate-x-1/2 rounded-full bg-white shadow-[0_0_24px_rgba(255,255,255,0.8)]" />
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div className="absolute inset-0 opacity-85">
      <motion.div
        className="absolute left-8 top-16 rounded-[1.5rem] border border-white/18 bg-white/14 p-4 backdrop-blur-xl"
        animate={{ y: [0, -10, 0], opacity: [0.66, 0.95, 0.66] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <p className="text-xs font-black uppercase tracking-[0.14em] text-white/82">Discovery call</p>
        <motion.div className="mt-3 h-2 w-32 rounded-full bg-white/30" />
      </motion.div>
      <motion.div
        className="absolute right-8 top-32 rounded-[1.5rem] border border-white/18 bg-white/14 p-4 backdrop-blur-xl"
        animate={{ y: [0, 12, 0], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 4.7, repeat: Infinity, ease: "easeInOut" }}
      >
        <p className="text-xs font-black uppercase tracking-[0.14em] text-white/82">Program overview</p>
        <motion.div className="mt-3 h-2 w-36 rounded-full bg-white/26" />
      </motion.div>
      <motion.div
        className="absolute left-1/2 top-40 flex h-28 w-28 -translate-x-1/2 items-center justify-center rounded-full border border-white/24 bg-white/10"
        animate={{ scale: [1, 1.16, 1], boxShadow: ["0 0 20px rgba(255,255,255,.12)", "0 0 80px rgba(168,85,247,.42)", "0 0 20px rgba(255,255,255,.12)"] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-12 top-64 h-px w-56 bg-gradient-to-r from-white/0 via-white/58 to-white/0"
        animate={{ scaleX: [0.6, 1, 0.6], opacity: [0.3, 0.82, 0.3] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.div>
  );
}
