"use client";

import Link from "next/link";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Contact, Layers3, Sparkles } from "lucide-react";

const cards = [
  {
    title: "About",
    href: "/our-story",
    video: "/videos/about-loop.webm",
    icon: Sparkles,
    copy: "Leadership, CAMS credibility, payment history, and the mission behind BEST."
  },
  {
    title: "Products",
    href: "/products",
    video: "/videos/products-loop.webm",
    icon: Layers3,
    copy: "Custom cards, donation platforms, wallets, and POS reporting in one ecosystem."
  },
  {
    title: "Contact",
    href: "/contact",
    video: "/videos/contact-loop.webm",
    icon: Contact,
    copy: "A clear path to start the conversation and plug in the client’s external form."
  }
];

export function GatewayCards() {
  useEffect(() => {
    document.querySelectorAll<HTMLVideoElement>("[data-gateway-video]").forEach((video) => {
      video.play().catch(() => undefined);
    });
  }, []);

  return (
    <section id="gateway" className="relative overflow-hidden bg-[#fbf8ff] py-24 text-ink">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(155,92,255,0.16),transparent_30%),radial-gradient(circle_at_80%_80%,rgba(255,255,255,0.9),transparent_28%)]" />
      <div className="container-px relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Start here</p>
          <h2 className="mt-4 text-balance text-4xl font-black sm:text-6xl">Three paths into the BEST ecosystem.</h2>
        </motion.div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -10, scale: 1.015 }}
                viewport={{ once: true, amount: 0.24 }}
                transition={{ duration: 0.65, delay: index * 0.08 }}
                className="group"
              >
                <Link href={card.href} className="relative block min-h-[420px] overflow-hidden rounded-[2rem] border border-violet/20 bg-ink text-white shadow-soft">
                  <video
                    data-gateway-video
                    className="absolute inset-0 h-full w-full object-cover opacity-72 transition duration-500 group-hover:scale-105"
                    autoPlay
                    muted
                    loop
                    playsInline
                    aria-hidden="true"
                  >
                    <source src={card.video} type="video/webm" />
                  </video>
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/54 to-white/10" />
                  <div className="absolute inset-x-6 bottom-6">
                    <Icon className="h-9 w-9 text-white" />
                    <h3 className="mt-5 text-3xl font-black">{card.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/72">{card.copy}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-white">
                      Open <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
