"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type MockupVariant = "cards" | "donations" | "wallet" | "reporting";

const variantStyles: Record<MockupVariant, { accent: string; label: string }> = {
  cards: { accent: "from-violet/30 via-[#2563eb]/20 to-white", label: "Card program dashboard" },
  donations: { accent: "from-plasma/25 via-violet/20 to-white", label: "Donation platform" },
  wallet: { accent: "from-[#0f9f9a]/25 via-violet/15 to-white", label: "DubHub E-Wallet" },
  reporting: { accent: "from-[#6d28d9]/25 via-violet/20 to-white", label: "POS & reporting" }
};

export function ProductMockup({
  variant,
  imageSrc,
  className = ""
}: {
  variant: MockupVariant;
  imageSrc?: string;
  className?: string;
}) {
  const style = variantStyles[variant];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className={`relative ${className}`}
    >
      <motion.div
        aria-hidden
        className="absolute -inset-4 rounded-[2.5rem] bg-violet/20 blur-3xl"
        animate={{ opacity: [0.35, 0.65, 0.35], scale: [0.98, 1.04, 0.98] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="relative overflow-hidden rounded-[2rem] border border-violet/20 bg-white/80 p-4 shadow-[0_28px_80px_rgba(124,58,237,0.18)] backdrop-blur-xl"
      >
        <motion.div className={`absolute inset-0 bg-gradient-to-br ${style.accent} opacity-80`} />
        <motion.div className={`relative mx-auto w-full rounded-[1.25rem] border border-white/60 bg-[#190b35] p-3 shadow-2xl ${variant === "donations" ? "max-w-xl md:max-w-2xl" : "max-w-md"}`}>
          <motion.div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-2 text-[10px] font-bold uppercase tracking-wider text-white/50">{style.label}</span>
          </motion.div>
          <motion.div
            className={`relative mt-2 overflow-hidden rounded-xl border ${
              variant === "wallet"
                ? "border-violet-500/20 bg-[#070412]"
                : "border-violet/20 bg-white/95"
            }`}
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          >
            {imageSrc ? (
              <Image
                src={imageSrc}
                alt={variant === "donations" ? "Donation management dashboard with reporting, goal progress, payment methods, and donation analytics" : ""}
                width={1024}
                height={623}
                className="w-full h-auto object-contain rounded-lg"
                loading="lazy"
              />
            ) : (
              <MockupScreen variant={variant} />
            )}
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function MockupScreen({ variant }: { variant: MockupVariant }) {
  if (variant === "cards") {
    return (
      <motion.div className="space-y-3 p-5">
        <motion.div className="h-28 rounded-xl border border-violet/15 bg-gradient-to-br from-violet/20 to-white" />
        <motion.div className="grid grid-cols-3 gap-2">
          {[1, 2, 3].map((i) => (
            <motion.div key={i} className="h-10 rounded-lg bg-violet/12" />
          ))}
        </motion.div>
      </motion.div>
    );
  }
  if (variant === "donations") {
    return (
      <motion.div className="flex flex-col items-center gap-3 p-6">
        <motion.div className="h-16 w-16 rounded-full border-4 border-violet/25 bg-violet/10" />
        <motion.div className="flex gap-2">
          {["$25", "$100", "$250"].map((amt) => (
            <span key={amt} className="rounded-full border border-violet/20 bg-violet/10 px-3 py-1 text-xs font-black text-violet">
              {amt}
            </span>
          ))}
        </motion.div>
      </motion.div>
    );
  }
  if (variant === "wallet") {
    return (
      <motion.div className="p-4 space-y-4 font-sans text-white bg-[#070412] min-h-[300px] flex flex-col justify-between select-none">
        {/* Top status bar */}
        <div className="flex items-center justify-between text-[9px] opacity-40 font-semibold px-1">
          <span>9:41 AM</span>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-1.5 border border-white rounded-sm" />
            <span className="w-1 h-1 bg-white rounded-full -ml-0.5" />
          </div>
        </div>

        {/* Header with DubHub Logo */}
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-indigo-700 text-white font-black text-xs shadow-inner shadow-white/10">
              DH
            </div>
            <span className="text-sm font-black tracking-tight text-white">DubHub <span className="text-xs text-violet-400 font-bold">Wallet</span></span>
          </div>
          <span className="text-[9px] font-black uppercase tracking-wider bg-white/10 px-2 py-0.5 rounded text-violet-300 border border-white/5">E-Wallet</span>
        </div>

        {/* Balance Card Section */}
        <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-[#120a2e] via-[#080415] to-[#1a113d] p-4 shadow-lg overflow-hidden">
          {/* Subtle background glows */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-violet-600/10 rounded-full blur-xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#0f9f9a]/10 rounded-full blur-xl pointer-events-none" />

          <div className="flex justify-between items-start z-10 relative">
            <div>
              <p className="text-[9px] uppercase tracking-wider text-white/50 font-bold">Total Balance</p>
              <p className="text-2xl font-black text-white mt-0.5">$12,480.95</p>
            </div>
            <div className="h-6 w-9 rounded bg-white/5 border border-white/10 flex items-center justify-center text-[8px] font-bold text-white/30">
              CHIP
            </div>
          </div>

          <div className="mt-5 flex justify-between items-end z-10 relative">
            <div>
              <p className="text-[8px] uppercase tracking-widest text-white/40 font-bold">Card Number</p>
              <p className="text-xs font-semibold text-white/80 mt-0.5 tracking-wider font-mono">•••• 8420</p>
            </div>
            <div className="flex gap-1">
              <div className="h-4 w-4 rounded-full bg-violet-500/80" />
              <div className="h-4 w-4 rounded-full bg-[#0f9f9a]/80 -ml-2" />
            </div>
          </div>
        </div>

        {/* Action Quick Links */}
        <div className="grid grid-cols-3 gap-2 px-1">
          {[
            { label: "Send", color: "bg-violet-600 hover:bg-violet-700 text-white" },
            { label: "Receive", color: "bg-white/10 hover:bg-white/15 border border-white/5 text-white/90" },
            { label: "Link Bank", color: "bg-white/10 hover:bg-white/15 border border-white/5 text-white/90" }
          ].map((act) => (
            <button key={act.label} className={`rounded-xl py-1.5 text-[9px] font-black text-center transition ${act.color}`}>
              {act.label}
            </button>
          ))}
        </div>

        {/* Recent Transactions */}
        <div className="space-y-1.5 border-t border-white/5 pt-3 px-1">
          <div className="flex justify-between items-center text-[9px] font-black text-white/40 uppercase tracking-wider mb-1">
            <span>Recent Activity</span>
            <span>History</span>
          </div>
          {[
            { name: "Coffee Bar", type: "Food & Drink", amt: "-$4.20", isPos: false },
            { name: "DubHub Payout", type: "Direct Transfer", amt: "+$1,200.00", isPos: true },
            { name: "Virtual Card Load", type: "System Transfer", amt: "+$200.00", isPos: true }
          ].map((tx, idx) => (
            <div key={idx} className="flex justify-between items-center text-xs py-0.5">
              <div>
                <p className="font-bold text-white/95">{tx.name}</p>
                <p className="text-[9px] text-white/40">{tx.type}</p>
              </div>
              <span className={`font-black text-xs ${tx.isPos ? "text-[#10b981]" : "text-white/80"}`}>
                {tx.amt}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    );
  }
  return (
    <motion.div className="flex items-end gap-2 p-5">
      {[40, 72, 56, 96, 68].map((h) => (
        <motion.span key={h} className="w-6 rounded-t-lg bg-gradient-to-t from-violet to-violet/40" style={{ height: h * 0.6 }} />
      ))}
    </motion.div>
  );
}
