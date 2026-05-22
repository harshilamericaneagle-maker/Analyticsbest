"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { SectionWave } from "@/components/best/SectionWave";
import { bandContentPad, bandContentWrap, bandDark, bandSectionBase, bandTopPad } from "@/components/best/section-band";

type GatewayCard = {
  title: string;
  href: string;
  items: string[];
  mode: "about" | "contact";
  media:
    | { type: "video"; src: string }
    | { type: "image"; src: string; alt: string };
};

const cards: GatewayCard[] = [
  {
    title: "Who we are",
    href: "/our-story",
    items: [],
    mode: "about",
    media: {
      type: "image",
      src: "/images/best/what-we-do.png",
      alt: "Team collaboration illustration representing what BEST does"
    }
  },
  {
    title: "Let's Connect!",
    href: "/contact",
    items: [],
    mode: "contact",
    media: {
      type: "image",
      src: "/images/best/lets-connect-chat.png",
      alt: "Chat bubble and message illustration for connecting with BEST"
    }
  }
];

export function GatewayCards() {
  return (
    <section id="gateway" className={`${bandSectionBase} ${bandDark} pb-0 ${bandTopPad}`}>
      <motion.div className={`${bandContentWrap} ${bandContentPad} overflow-visible`}>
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
                <CardBackground media={card.media} />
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
      <SectionWave tone="band-pink" />
    </section>
  );
}

function CardBackground({ media }: { media: GatewayCard["media"] }) {
  const overlayClass =
    media.type === "image"
      ? "bg-gradient-to-t from-violet-950/82 via-violet-900/35 to-violet-200/10"
      : "bg-gradient-to-t from-violet-950/90 via-violet-900/55 to-violet-700/30";

  return (
    <>
      {media.type === "video" ? (
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        >
          <source src={media.src} type="video/mp4" />
        </video>
      ) : (
        <Image
          src={media.src}
          alt={media.alt}
          fill
          priority={false}
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="pointer-events-none object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
        />
      )}
      <div className={`absolute inset-0 ${overlayClass}`} />
    </>
  );
}
