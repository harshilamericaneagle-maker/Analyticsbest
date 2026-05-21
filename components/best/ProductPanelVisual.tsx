"use client";

import { motion, type Variants } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const visualVariants: Variants = {
  rest: { scale: 1, opacity: 1 },
  hover: { scale: 1.04, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }
};

export function ProductPanelVisual({ visual }: { visual: "cards" | "donations" | "wallet" | "reporting" }) {
  if (visual === "cards") return <CardsVisual />;
  if (visual === "donations") return <DonationsVisual />;
  if (visual === "wallet") return <WalletVisual />;
  return <ReportingVisual />;
}

function CardsVisual() {
  return (
    <motion.div variants={visualVariants} className="relative mb-4 h-48 overflow-hidden">
      {[0, 1, 2].map((item) => (
        <motion.div
          key={item}
          variants={{
            rest: { x: item * 34, y: item * 20, rotate: -6 + item * 4 },
            hover: { x: item * 38, y: item * 14, rotate: -4 + item * 5, transition: { delay: item * 0.05 } }
          }}
          className="absolute h-28 w-48 overflow-hidden rounded-[1.4rem] border border-violet/20 bg-gradient-to-br from-violet/18 via-white to-white shadow-[0_12px_30px_rgba(124,58,237,0.12)]"
        >
          <motion.div
            variants={{
              rest: { x: "-120%" },
              hover: { x: "140%", transition: { duration: 0.85, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.4 } }
            }}
            className="pointer-events-none absolute inset-y-0 w-1/2 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/70 to-transparent"
          />
          <div className="absolute left-5 top-5 h-7 w-10 rounded-lg bg-violet/25" />
          <div className="absolute bottom-5 left-5 h-2 w-24 rounded-full bg-violet/25" />
        </motion.div>
      ))}
    </motion.div>
  );
}

function DonationsVisual() {
  return (
    <motion.div variants={visualVariants} className="relative mb-4 flex h-52 flex-col items-center justify-center">
      <motion.span
        variants={{
          rest: { scale: [1, 1, 1] },
          hover: { scale: [1, 1.08, 1], transition: { duration: 1.2, repeat: Infinity } }
        }}
        className="absolute h-32 w-32 rounded-full border border-violet/20 bg-violet/8"
      />
      <motion.span
        variants={{
          rest: { scale: 1, opacity: 0.35 },
          hover: { scale: [1, 1.15, 1], opacity: [0.35, 0.6, 0.35], transition: { duration: 1.4, repeat: Infinity } }
        }}
        className="absolute h-24 w-24 rounded-full border border-violet/30"
      />
      <motion.div
        variants={{
          rest: { y: 0 },
          hover: { y: -4, transition: { type: "spring", stiffness: 260, damping: 18 } }
        }}
        className="relative z-10 rounded-2xl border border-violet/18 bg-white px-4 py-3 shadow-[0_10px_30px_rgba(124,58,237,0.15)]"
      >
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-violet/70">PayMyDonation</p>
        <p className="mt-1 text-center text-lg font-black text-violet">PayMyDonation</p>
      </motion.div>
      <div className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center gap-2">
        {[25, 100, 250].map((amount, index) => (
          <motion.span
            key={amount}
            variants={{
              rest: { opacity: 0.5, y: 8, scale: 0.92 },
              hover: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { delay: 0.08 + index * 0.1, type: "spring", stiffness: 280, damping: 20 }
              }
            }}
            className="rounded-xl border border-violet/14 bg-white/90 px-3 py-1.5 text-xs font-black text-violet shadow-sm"
          >
            ${amount}
          </motion.span>
        ))}
      </div>
      <motion.span
        variants={{
          rest: { opacity: 0, scale: 0.8 },
          hover: { opacity: [0, 1, 0], scale: [0.8, 1.1, 1], transition: { duration: 1.1, repeat: Infinity } }
        }}
        className="absolute right-6 top-8 rounded-full bg-violet px-2 py-1 text-[10px] font-black text-white"
      >
        ✓ Sent
      </motion.span>
    </motion.div>
  );
}

function WalletVisual() {
  const txns = ["Coffee −$4.20", "Payout +$1,200", "Transfer −$85"];
  return (
    <motion.div variants={visualVariants} className="relative mb-4 h-52">
      <motion.div
        variants={{
          rest: { y: 0, boxShadow: "0 12px 30px rgba(124,58,237,0.1)" },
          hover: { y: -6, boxShadow: "0 20px 45px rgba(124,58,237,0.22)" }
        }}
        className="absolute right-2 top-0 w-[14.5rem] rounded-[1.5rem] border border-violet/18 bg-gradient-to-br from-white via-violet/10 to-white p-4"
      >
        <p className="text-[10px] font-black uppercase tracking-[0.16em] text-violet/60">Available balance</p>
        <motion.p
          variants={{
            rest: { opacity: 1 },
            hover: { opacity: [1, 0.7, 1], transition: { duration: 1.5, repeat: Infinity } }
          }}
          className="mt-2 text-3xl font-black text-violet"
        >
          $8,420
        </motion.p>
        <div className="mt-4 space-y-2">
          {txns.map((txn, index) => (
            <motion.div
              key={txn}
              variants={{
                rest: { opacity: 0, x: 12, height: 0 },
                hover: {
                  opacity: 1,
                  x: 0,
                  height: "auto",
                  transition: { delay: 0.1 + index * 0.08, type: "spring", stiffness: 300, damping: 22 }
                }
              }}
              className="overflow-hidden rounded-lg border border-violet/10 bg-white/80 px-2 py-1.5 text-[11px] font-bold text-[#3d3157]/75"
            >
              {txn}
            </motion.div>
          ))}
        </div>
      </motion.div>
      <motion.div
        variants={{
          rest: { y: 16, rotate: -6 },
          hover: { y: 8, rotate: -2, transition: { type: "spring", stiffness: 240, damping: 18 } }
        }}
        className="absolute left-0 top-14 h-28 w-20 rounded-[1.3rem] border border-violet/18 bg-white/90 shadow-md"
      />
    </motion.div>
  );
}

function ReportingVisual() {
  const bars = [42, 78, 56, 108, 88];
  return (
    <motion.div variants={visualVariants} className="relative mb-4 h-48">
      <div className="absolute inset-0 rounded-[1.6rem] border border-violet/14 bg-white/85 p-5">
        <div className="flex h-28 items-end gap-2">
          {bars.map((height, index) => (
            <motion.span
              key={height}
              variants={{
                rest: { height: height * 0.65 },
                hover: {
                  height,
                  transition: { delay: index * 0.06, type: "spring", stiffness: 320, damping: 22 }
                }
              }}
              className="w-7 rounded-t-xl bg-gradient-to-t from-violet/35 to-violet"
            />
          ))}
        </div>
        <motion.div
          variants={{
            rest: { scaleX: 0.6, opacity: 0.5 },
            hover: { scaleX: 1, opacity: 1, transition: { duration: 0.4 } }
          }}
          className="mt-4 h-2 origin-left rounded-full bg-violet/20"
        />
        <motion.div
          variants={{
            rest: { opacity: 0, y: 6 },
            hover: { opacity: 1, y: 0, transition: { delay: 0.2 } }
          }}
          className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-violet/10 px-2.5 py-1 text-[10px] font-black text-violet"
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          Compliance OK
        </motion.div>
      </div>
    </motion.div>
  );
}
