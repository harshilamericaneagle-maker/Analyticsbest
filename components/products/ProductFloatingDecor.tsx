"use client";

import { motion } from "framer-motion";
import { CreditCard, Heart, ShieldCheck, Wallet } from "lucide-react";
import type { PanelVisual } from "@/components/products/product-visual-map";

const floatTransition = (delay = 0) => ({
  duration: 4.2 + delay,
  repeat: Infinity,
  ease: "easeInOut" as const
});

export function ProductFloatingDecor({ visual }: { visual: PanelVisual }) {
  if (visual === "cards") {
    return (
      <>
        <FloatingCard className="left-[6%] top-[10%] h-24 w-40 -rotate-12" delay={0} />
        <FloatingCard className="right-[4%] top-[14%] h-20 w-36 rotate-12" delay={0.6} accent="violet" />
        <FloatingCard className="bottom-[12%] right-[10%] h-[5.5rem] w-32 rotate-6" delay={1.1} accent="plasma" />
      </>
    );
  }

  if (visual === "donations") {
    return (
      <>
        <motion.div
          animate={{ y: [0, -10, 0], scale: [1, 1.05, 1] }}
          transition={floatTransition(0)}
          className="absolute left-[8%] top-[12%] rounded-2xl border border-violet/20 bg-white/90 px-3 py-2 shadow-lg"
        >
          <Heart className="h-5 w-5 text-violet" />
        </motion.div>
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={floatTransition(0.8)}
          className="absolute right-[6%] top-[18%] rounded-full bg-violet px-3 py-1.5 text-xs font-black text-white shadow-md"
        >
          +$100
        </motion.div>
      </>
    );
  }

  if (visual === "wallet") {
    return (
      <>
        <motion.div
          animate={{ y: [0, -14, 0], rotate: [-8, -4, -8] }}
          transition={floatTransition(0)}
          className="absolute left-[5%] top-[16%] flex items-center gap-2 rounded-2xl border border-violet/18 bg-white/95 px-3 py-2 shadow-lg"
        >
          <Wallet className="h-5 w-5 text-violet" />
          <span className="text-xs font-black text-violet">$8,420</span>
        </motion.div>
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={floatTransition(1)}
          className="absolute bottom-[14%] right-[8%] rounded-xl border border-violet/14 bg-white/90 px-3 py-2 text-[10px] font-bold text-[#3d3157]/70 shadow-md"
        >
          Payout +$1,200
        </motion.div>
      </>
    );
  }

  return (
    <>
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={floatTransition(0)}
        className="absolute left-[7%] top-[14%] flex items-center gap-1.5 rounded-full border border-violet/16 bg-white/92 px-3 py-1.5 shadow-md"
      >
        <ShieldCheck className="h-4 w-4 text-violet" />
        <span className="text-[10px] font-black text-violet">AML OK</span>
      </motion.div>
      <motion.div
        animate={{ y: [0, -10, 0], scale: [1, 1.08, 1] }}
        transition={floatTransition(0.7)}
        className="absolute right-[6%] bottom-[16%] h-16 w-12 rounded-t-lg bg-gradient-to-t from-violet/40 to-violet shadow-md"
      />
    </>
  );
}

function FloatingCard({
  className,
  delay = 0,
  accent = "aqua"
}: {
  className: string;
  delay?: number;
  accent?: "aqua" | "violet" | "plasma";
}) {
  const accentBg =
    accent === "aqua" ? "from-aqua/25" : accent === "plasma" ? "from-plasma/30" : "from-violet/22";

  return (
    <motion.div
      animate={{ y: [0, -16, 0], rotate: [0, 2, 0] }}
      transition={floatTransition(delay)}
      className={`pointer-events-none absolute overflow-hidden rounded-[1.25rem] border border-violet/20 bg-gradient-to-br ${accentBg} via-white to-white shadow-[0_16px_40px_rgba(124,58,237,0.18)] ${className}`}
    >
      <CreditCard className="absolute left-4 top-4 h-5 w-5 text-violet/50" />
      <div className="absolute bottom-4 left-4 h-2 w-16 rounded-full bg-violet/20" />
      <motion.div
        animate={{ x: ["-120%", "140%"] }}
        transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 1.2, ease: "easeInOut" }}
        className="absolute inset-y-0 w-1/2 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/60 to-transparent"
      />
    </motion.div>
  );
}
