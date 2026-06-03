"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionWave } from "@/components/best/SectionWave";
import { ProductPanelVisual } from "@/components/best/ProductPanelVisual";
import { bandContentPad, bandContentWrap, bandDark, bandSectionBase, bandTopPad } from "@/components/best/section-band";

const panels = [
  {
    title: "Custom Card Programs",
    description: "Virtual, physical, GPR, and single-load card programs designed around flexible payment program needs.",
    href: "/products/custom-card-programs",
    accent: "from-aqua via-violet to-brand-700",
    visual: "cards" as const,
    ctaText: "Explore Card Programs"
  },
  {
    title: "Custom Donation Platform",
    description: "Digital giving experiences for houses of worship and nonprofits, with reporting and donor engagement in mind.",
    href: "/products?tab=donations",
    accent: "from-plasma via-violet to-[#c084fc]",
    visual: "donations" as const,
    ctaText: "Explore product"
  },
  {
    title: "DubHub E-Wallet",
    description: "A simple wallet experience for receiving, sending, linking accounts, and creating virtual cards on the fly.",
    href: "/products?tab=wallet",
    accent: "from-violet via-aqua to-[#7dd3fc]",
    visual: "wallet" as const,
    ctaText: "Explore product"
  },
  {
    title: "POS & Reporting Systems",
    description: "Complete point of sale solutions for cannabis, retail and compliance (CTR) reporting.",
    href: "/products?tab=reporting",
    accent: "from-brand-700 via-violet to-plasma",
    visual: "reporting" as const,
    ctaText: "Explore product"
  }
];

const cardVariants = {
  rest: { y: 0, scale: 1, boxShadow: "0 0 0 rgba(124, 58, 237, 0)" },
  hover: {
    y: -14,
    scale: 1.03,
    boxShadow: "0 28px 70px rgba(124, 58, 237, 0.22)",
    transition: { type: "spring", stiffness: 340, damping: 26 }
  }
};

const glowVariants = {
  rest: { opacity: 0 },
  hover: { opacity: 1, transition: { duration: 0.25 } }
};

const gradientVariants = {
  rest: { opacity: 0.55 },
  hover: { opacity: 1, transition: { duration: 0.35 } }
};

const contentVariants = {
  rest: { y: 0 },
  hover: { y: -10, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

const ctaVariants = {
  rest: { opacity: 0, y: 18 },
  hover: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 320, damping: 22, delay: 0.05 } }
};

export function ProductPanels() {
  return (
    <section id="service-offerings" className={`${bandSectionBase} ${bandDark} pb-0 ${bandTopPad}`}>
      <div className={`${bandContentWrap} ${bandContentPad}`}>
        <div className="max-w-3xl">
          <h2 className="heading-section text-balance">Explore the platforms that power modern payments.</h2>
          <p className="mt-4 text-body">
            Each product opens into a focused page with the context, visuals, and payment capabilities behind the offering.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {panels.map((panel) => (
            <ProductPanelCard key={panel.title} panel={panel} />
          ))}
        </div>
      </div>
      <SectionWave tone="band-pink" />
    </section>
  );
}

function ProductPanelCard({ panel }: { panel: (typeof panels)[number] }) {
  const isCardProgram = panel.title === "Custom Card Programs";

  return (
    <Link href={panel.href} className="block h-full outline-none">
      <motion.div
        initial="rest"
        whileHover="hover"
        animate="rest"
        variants={cardVariants}
        className={`relative flex h-full min-h-[420px] flex-col overflow-hidden rounded-[2rem] border p-6 transition-colors ${
          isCardProgram
            ? "border-white/10 bg-[#0f0a21] hover:border-white/25"
            : "border-violet/14 bg-white hover:border-violet/45"
        }`}
      >
        <motion.div
          variants={glowVariants}
          className="pointer-events-none absolute -inset-px rounded-[2rem] shadow-[0_0_0_1px_rgba(124,58,237,0.35),0_0_40px_rgba(124,58,237,0.28)]"
          aria-hidden
        />
        {!isCardProgram && (
          <motion.div
            variants={gradientVariants}
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(155deg,rgba(255,255,255,0.98)_0%,rgba(244,239,255,0.88)_45%,rgba(124,58,237,0.14)_100%)]"
            aria-hidden
          />
        )}

        {isCardProgram && (
          <>
            <video
              autoPlay
              muted
              loop
              playsInline
              poster="/videos/card-poster.jpg"
              className="absolute -inset-[1px] w-[calc(100%+2px)] h-[calc(100%+2px)] object-cover pointer-events-none rounded-[2rem]"
            >
              <source src="/videos/card-bg.mp4" type="video/mp4" />
              <source src="/videos/card-bg.mov" type="video/quicktime" />
            </video>
            <div className="absolute -inset-[1px] bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none rounded-[2rem]" />
          </>
        )}
        <motion.div
          variants={{ rest: { opacity: 0.7 }, hover: { opacity: 1, transition: { duration: 0.3 } } }}
          className={`pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${panel.accent}`}
          aria-hidden
        />

        <div className="relative flex flex-1 flex-col z-10">
          {/* Top-Left Branded Card Logo */}
          {isCardProgram && (
            <div className="absolute left-0 top-1.5 z-20 flex items-center gap-2 select-none opacity-90">
              <div className="relative h-5 w-5">
                <Image src="/brand/best-logo-mark.png" alt="BEST" fill className="object-contain invert brightness-0" />
              </div>
              <span className="font-black text-xs tracking-wider uppercase text-white">BEST</span>
            </div>
          )}

          {/* Monzo-Style Top-Right Circular Arrow Icon */}
          <div className="absolute right-0 top-0 z-20">
            <motion.div
              variants={{
                rest: {
                  scale: 1,
                  backgroundColor: isCardProgram ? "rgba(255, 255, 255, 0.12)" : "rgba(124, 58, 237, 0.08)",
                  color: isCardProgram ? "rgb(255, 255, 255)" : "rgb(124, 58, 237)",
                  borderColor: isCardProgram ? "rgba(255, 255, 255, 0.2)" : "rgba(124, 58, 237, 0.15)"
                },
                hover: {
                  scale: 1.1,
                  backgroundColor: isCardProgram ? "rgb(255, 255, 255)" : "rgb(124, 58, 237)",
                  color: isCardProgram ? "rgb(15, 10, 33)" : "rgb(255, 255, 255)",
                  borderColor: isCardProgram ? "rgb(255, 255, 255)" : "rgb(124, 58, 237)",
                  transition: { type: "spring", stiffness: 300, damping: 20 }
                }
              }}
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-200 ${
                isCardProgram ? "text-white" : "text-violet"
              }`}
            >
              <motion.span
                variants={{
                  rest: { rotate: 0 },
                  hover: { rotate: -45, transition: { duration: 0.25, ease: "easeOut" } }
                }}
                className="flex items-center justify-center"
              >
                <ArrowRight className="h-5 w-5" />
              </motion.span>
            </motion.div>
          </div>

          {!isCardProgram && <ProductPanelVisual visual={panel.visual} />}

          <motion.div variants={contentVariants} className="relative mt-auto">
            <h3 className={`text-2xl font-black leading-tight ${isCardProgram ? "text-white" : "text-[#190b35]"}`}>
              {panel.title}
            </h3>
            <p className={`mt-2 text-sm leading-6 ${isCardProgram ? "text-purple-100/80" : "text-[#3d3157]/70"}`}>
              {panel.description}
            </p>
            <motion.div variants={ctaVariants} className="mt-3">
              <span className={`inline-flex items-center gap-2 text-sm font-black ${isCardProgram ? "text-[#a78bfa] hover:text-[#c084fc]" : "text-violet"}`}>
                {panel.ctaText || "Explore product"} <ArrowRight className="h-4 w-4" />
              </span>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </Link>
  );
}
