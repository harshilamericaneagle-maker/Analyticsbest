"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, CreditCard, HeartHandshake, WalletCards } from "lucide-react";

const panels = [
  {
    title: "Custom Card Programs",
    href: "/products/custom-card-programs",
    icon: CreditCard,
    accent: "from-aqua to-brand-700",
    copy: "Launch branded card ecosystems for loyalty, benefits, incentives, and custom payment experiences.",
    visual: "cards"
  },
  {
    title: "Donation Platforms",
    href: "/products/donation-platforms",
    icon: HeartHandshake,
    accent: "from-plasma to-violet",
    copy: "Create digital giving journeys with strong conversion, transparent reporting, and donor trust signals.",
    visual: "donations"
  },
  {
    title: "Digital Wallets",
    href: "/products/digital-wallets",
    icon: WalletCards,
    accent: "from-violet to-aqua",
    copy: "Power wallet-ready stored value, disbursement, engagement, and payment interaction models.",
    visual: "wallet"
  },
  {
    title: "POS & Reporting Systems",
    href: "/products/pos-reporting-systems",
    icon: BarChart3,
    accent: "from-brand-700 to-plasma",
    copy: "Connect payment activity, program reporting, compliance views, and operational intelligence.",
    visual: "reporting"
  }
] as const;

export function ProductPanels() {
  const [active, setActive] = useState(0);

  return (
    <section id="product-panels" className="relative overflow-hidden bg-[#fbf8ff] pb-36 pt-36 text-[#190b35]">
      <svg
        className="absolute left-0 top-[-1px] h-24 w-full rotate-180 text-white sm:h-32"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0,44 C130,74 270,106 418,124 C548,140 642,126 780,112 C966,92 1116,70 1280,58 C1358,52 1408,48 1440,44 L1440,180 L0,180 Z"
        />
      </svg>
      <div className="container-px relative mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Product panels</p>
          <h2 className="mt-4 text-balance text-4xl font-black sm:text-6xl">Payment products that react like a live system.</h2>
        </div>
        <div className="mt-12 flex flex-col gap-4 lg:h-[480px] lg:flex-row">
          {panels.map((panel, index) => {
            const Icon = panel.icon;
            const isActive = active === index;
            return (
              <motion.div
                key={panel.title}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
                animate={{ flex: isActive ? 2.2 : 0.92 }}
                transition={{ type: "spring", stiffness: 180, damping: 24 }}
                className="group relative min-h-[360px] overflow-hidden rounded-[2rem] border border-violet/14 bg-white p-6 shadow-none"
              >
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(255,255,255,0.72)),radial-gradient(circle_at_78%_18%,rgba(124,58,237,0.14),transparent_30%)]" />
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${panel.accent}`} />
                <AnimatedPanelArt visual={panel.visual} active={isActive} />
                <Icon className="relative h-10 w-10 text-violet" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="max-w-xs text-3xl font-black">{panel.title}</h3>
                  <motion.p
                    animate={{ opacity: isActive ? 1 : 0.58, height: isActive ? "auto" : 48 }}
                    className="mt-4 overflow-hidden text-base leading-7 text-[#3d3157]/[0.70]"
                  >
                    {panel.copy}
                  </motion.p>
                  <Link href={panel.href} className="mt-6 inline-flex items-center gap-2 text-sm font-black text-violet">
                    Open product <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
      <svg
        className="absolute bottom-[-1px] left-0 h-28 w-full text-white sm:h-36"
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

function AnimatedPanelArt({ visual, active }: { visual: "cards" | "donations" | "wallet" | "reporting"; active: boolean }) {
  if (visual === "cards") {
    return (
      <div className="absolute inset-x-8 top-16 h-44">
        {[0, 1, 2].map((item) => (
          <motion.div
            key={item}
            className="absolute h-28 w-48 rounded-[1.4rem] border border-violet/16 bg-gradient-to-br from-violet/14 via-white to-white"
            style={{ left: item * 34, top: item * 20 }}
            animate={{ y: active ? [0, -10, 0] : [0, -5, 0], rotate: [-3 + item * 2, -1 + item * 2, -3 + item * 2] }}
            transition={{ duration: 4 + item * 0.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="absolute left-5 top-5 h-7 w-10 rounded-lg bg-violet/20" />
            <div className="absolute bottom-5 left-5 h-2 w-24 rounded-full bg-violet/22" />
          </motion.div>
        ))}
      </div>
    );
  }

  if (visual === "donations") {
    return (
      <div className="absolute inset-x-8 top-12 h-52">
        <motion.div
          className="absolute left-1/2 top-6 h-28 w-28 -translate-x-1/2 rounded-full border border-violet/18 bg-violet/10"
          animate={{ scale: active ? [1, 1.14, 1] : [1, 1.08, 1] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        />
        {[0, 1, 2].map((item) => (
          <motion.div
            key={item}
            className="absolute rounded-2xl border border-violet/14 bg-white/80 px-5 py-3 text-sm font-black text-violet"
            style={{ left: `${8 + item * 24}%`, top: 28 + item * 42 }}
            animate={{ y: [0, item % 2 ? 9 : -9, 0], opacity: [0.72, 1, 0.72] }}
            transition={{ duration: 3.4 + item * 0.3, repeat: Infinity, ease: "easeInOut" }}
          >
            ${[25, 100, 250][item]}
          </motion.div>
        ))}
      </div>
    );
  }

  if (visual === "wallet") {
    return (
      <div className="absolute inset-x-8 top-14 h-48">
        <motion.div
          className="absolute right-4 top-0 h-36 w-56 rounded-[1.5rem] border border-violet/16 bg-gradient-to-br from-white via-violet/10 to-white"
          animate={{ x: active ? [0, -12, 0] : [0, -6, 0], y: [0, 8, 0] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="absolute left-5 top-5 h-3 w-28 rounded-full bg-violet/20" />
          <div className="absolute bottom-5 left-5 text-2xl font-black text-violet/42">$8,420</div>
        </motion.div>
        <motion.div
          className="absolute left-3 top-12 h-28 w-20 rounded-[1.3rem] border border-violet/18 bg-white/82"
          animate={{ rotate: [-2, 2, -2], y: [0, -8, 0] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    );
  }

  return (
    <div className="absolute inset-x-8 top-16 h-44">
      <div className="absolute inset-0 rounded-[1.6rem] border border-violet/14 bg-white/76 p-5">
        <div className="flex items-end gap-3">
          {[42, 78, 56, 108, 88].map((height, index) => (
            <motion.span
              key={height}
              className="w-8 rounded-t-xl bg-gradient-to-t from-violet/30 to-violet"
              animate={{ height: active ? [height * 0.55, height, height * 0.7] : [height * 0.45, height * 0.78, height * 0.52] }}
              transition={{ duration: 2.8 + index * 0.18, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
        </div>
        <motion.div
          className="mt-5 h-2 rounded-full bg-violet/18"
          animate={{ scaleX: [0.55, 1, 0.7] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}
