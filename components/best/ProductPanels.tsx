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
    copy: "Launch branded card ecosystems for loyalty, benefits, incentives, and custom payment experiences."
  },
  {
    title: "Donation Platforms",
    href: "/products/donation-platforms",
    icon: HeartHandshake,
    accent: "from-plasma to-violet",
    copy: "Create digital giving journeys with strong conversion, transparent reporting, and donor trust signals."
  },
  {
    title: "Digital Wallets",
    href: "/products/digital-wallets",
    icon: WalletCards,
    accent: "from-violet to-aqua",
    copy: "Power wallet-ready stored value, disbursement, engagement, and payment interaction models."
  },
  {
    title: "POS & Reporting Systems",
    href: "/products/pos-reporting-systems",
    icon: BarChart3,
    accent: "from-brand-700 to-plasma",
    copy: "Connect payment activity, program reporting, compliance views, and operational intelligence."
  }
];

export function ProductPanels() {
  const [active, setActive] = useState(0);

  return (
    <section id="product-panels" className="relative overflow-hidden bg-ink py-24 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_30%,rgba(255,255,255,0.12),transparent_30%),radial-gradient(circle_at_85%_20%,rgba(155,92,255,0.24),transparent_32%)]" />
      <div className="container-px relative mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-white">Product panels</p>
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
                className="group relative min-h-[300px] overflow-hidden rounded-[2rem] border border-white/12 bg-white/[0.05] p-6 shadow-soft backdrop-blur-xl"
              >
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${panel.accent}`} />
                <div className={`absolute -right-20 -top-24 h-56 w-56 rounded-full bg-gradient-to-br ${panel.accent} opacity-20 blur-3xl transition group-hover:opacity-40`} />
                <Icon className="h-10 w-10 text-white" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="max-w-xs text-3xl font-black">{panel.title}</h3>
                  <motion.p
                    animate={{ opacity: isActive ? 1 : 0.58, height: isActive ? "auto" : 48 }}
                    className="mt-4 overflow-hidden text-base leading-7 text-white/68"
                  >
                    {panel.copy}
                  </motion.p>
                  <Link href={panel.href} className="mt-6 inline-flex items-center gap-2 text-sm font-black text-white">
                    Open product <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
