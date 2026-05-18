"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const cards = [
  {
    title: "Who we are",
    href: "/our-story",
    items: [] as string[],
    mode: "about" as const,
    videoSrc: "/videos/contact.mp4"
  },
  {
    title: "Contact",
    href: "/contact",
    items: [] as string[],
    mode: "contact" as const,
    videoSrc: "/videos/who-we-are.mp4"
  }
];

export function GatewayCards() {
  return (
    <section id="gateway" className="relative overflow-hidden bg-[#ebe6f6] pb-0 pt-0 text-[#190b35]">
      <motion.div className="container-px mx-auto max-w-7xl overflow-visible pb-20 sm:pb-24">
        <motion.div className="grid overflow-visible gap-8 px-1 py-8 lg:grid-cols-2 lg:px-3">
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
                className="relative block min-h-[500px] overflow-hidden rounded-[2rem] border border-violet/30 bg-violet-950 text-white shadow-none transition-[filter] duration-300 group-hover:brightness-110"
              >
                <VideoCardBackground src={card.videoSrc} />
                <div className="absolute inset-x-6 bottom-6 z-10 rounded-[1.5rem] border border-violet-300/35 bg-violet-700/90 p-5 shadow-[0_20px_50px_rgba(91,33,182,0.45)] backdrop-blur-md sm:p-6">
                  <h3 className="text-3xl font-black text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">{card.title}</h3>
                  {card.items.length > 0 && (
                    <div className={`grid gap-2 ${card.mode === "contact" ? "mt-6" : "mt-4"}`}>
                      {card.items.map((item, itemIndex) => (
                        <motion.span
                          key={item}
                          initial={{ opacity: 0, y: 16, scale: 0.94 }}
                          whileInView={{ opacity: 1, y: 0, scale: 1 }}
                          whileHover={{
                            y: -4,
                            scale: 1.02,
                            backgroundColor: "rgb(244, 239, 255)"
                          }}
                          whileTap={{ scale: 0.98, y: 0 }}
                          viewport={{ once: true, amount: 0.5 }}
                          transition={{ type: "spring", stiffness: 260, damping: 18, delay: itemIndex * 0.06 }}
                          className={`relative block cursor-pointer overflow-hidden rounded-2xl border border-violet/20 bg-white px-4 py-3 text-sm font-black text-[#190b35] shadow-[0_8px_24px_rgba(0,0,0,0.18)] ${
                            card.mode === "contact" ? "px-6 py-4 text-center" : ""
                          }`}
                        >
                          <span className="relative">{item}</span>
                        </motion.span>
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
      <svg
        className="pointer-events-none absolute bottom-[-1px] left-0 z-10 h-24 w-full text-[#ebe6f6] sm:h-32"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0,44 C130,74 270,106 418,124 C548,140 642,126 780,112 C966,92 1116,70 1280,58 C1358,52 1408,48 1440,44 L1440,180 L0,180 Z"
        />
      </svg>
    </section>
  );
}

function VideoCardBackground({ src }: { src: string }) {
  return (
    <>
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      >
        <source src={src} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-t from-violet-950/90 via-violet-900/55 to-violet-700/30" />
    </>
  );
}
