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
        <motion.div className="relative mx-auto w-full max-w-md rounded-[1.25rem] border border-white/60 bg-[#190b35] p-3 shadow-2xl">
          <motion.div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-2 text-[10px] font-bold uppercase tracking-wider text-white/50">{style.label}</span>
          </motion.div>
          <motion.div
            className="relative mt-2 overflow-hidden rounded-xl border border-violet/20 bg-white/95"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          >
            {imageSrc ? (
              <Image src={imageSrc} alt="" width={640} height={400} className="h-48 w-full object-cover sm:h-56" />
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
      <motion.div className="p-5">
        <motion.div className="h-24 rounded-xl bg-gradient-to-r from-violet/25 to-[#0f9f9a]/20" />
        <p className="mt-3 text-2xl font-black text-violet/70">$8,420</p>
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
