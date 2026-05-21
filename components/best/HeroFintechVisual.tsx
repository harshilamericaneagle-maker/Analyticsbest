"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { BarChart3, CreditCard, ShieldCheck, Wallet } from "lucide-react";

const metrics = [
  { label: "Programs live", value: 120, suffix: "+" },
  { label: "Settlement speed", value: 48, suffix: "h" },
  { label: "Rails connected", value: 12, suffix: "+" }
];

export function HeroFintechVisual() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 20 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.85, delay: 0.12 }}
      className="relative mx-auto w-full max-w-xl min-w-0 lg:max-w-none"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - rect.left) / rect.width - 0.5);
        my.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <div className="pointer-events-none absolute -left-8 top-8 h-40 w-40 rounded-full bg-aqua/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-6 bottom-10 h-48 w-48 rounded-full bg-violet/30 blur-3xl" />

      <motion.div
        style={{ rotateX, rotateY, transformPerspective: 1200 }}
        className="relative overflow-hidden rounded-[2rem] border border-violet/20 bg-gradient-to-br from-[#f7f4fc] via-white to-[#ebe4f8] p-5 shadow-[0_28px_80px_rgba(124,58,237,0.18)] sm:p-6"
      >
        <motion.div
          animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
          transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute inset-0 bg-[length:200%_200%] bg-gradient-to-br from-violet/10 via-aqua/10 to-plasma/10"
        />

        <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-40" aria-hidden>
          <defs>
            <linearGradient id="hero-line" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.5" />
            </linearGradient>
          </defs>
          <motion.line
            x1="12%" y1="22%" x2="48%" y2="38%"
            stroke="url(#hero-line)"
            strokeWidth="1.5"
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <motion.line
            x1="52%" y1="30%" x2="88%" y2="48%"
            stroke="url(#hero-line)"
            strokeWidth="1.5"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
          />
          <motion.line
            x1="28%" y1="62%" x2="72%" y2="78%"
            stroke="url(#hero-line)"
            strokeWidth="1.5"
            animate={{ opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: 4.5, repeat: Infinity, delay: 1 }}
          />
        </svg>

        <div className="relative grid min-h-[320px] gap-4 sm:min-h-[380px] lg:min-h-[420px]">
          <div className="grid grid-cols-3 gap-3">
            {metrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.08 }}
                className="rounded-2xl border border-violet/12 bg-white/80 px-3 py-3 backdrop-blur-sm"
              >
                <p className="text-[10px] font-bold uppercase tracking-wider text-violet/70">{metric.label}</p>
                <p className="mt-1 text-lg font-black text-[#190b35]">
                  <CountUp target={metric.value} />
                  {metric.suffix}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="relative flex-1">
            <FloatingCard
              className="left-[4%] top-[8%] z-10"
              delay={0}
              icon={<CreditCard className="h-5 w-5 text-violet/60" />}
              label="Card programs"
            />
            <FloatingCard
              className="right-[6%] top-[18%] z-20"
              delay={0.6}
              accent="aqua"
              icon={<Wallet className="h-5 w-5 text-violet/60" />}
              label="E-Wallet"
            />
            <motion.div
              animate={{ y: [0, -8, 0], scale: [1, 1.02, 1] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-1/2 top-1/2 z-30 w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-[1.5rem] border border-violet/18 bg-white/95 p-4 shadow-[0_20px_50px_rgba(124,58,237,0.15)] backdrop-blur-md"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.16em] text-violet/70">Payment ecosystem</p>
                  <p className="mt-1 text-sm font-black text-[#190b35]">Live infrastructure map</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet/10">
                  <BarChart3 className="h-5 w-5 text-violet" />
                </div>
              </div>
              <div className="mt-4 flex items-end gap-1.5">
                {[42, 68, 55, 82, 74, 91].map((h, i) => (
                  <motion.div
                    key={i}
                    className="w-full rounded-t-md bg-gradient-to-t from-violet to-aqua"
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: 0.4 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    style={{ maxHeight: 56 }}
                  />
                ))}
              </div>
            </motion.div>
            <FloatingCard
              className="bottom-[6%] left-[10%] z-10"
              delay={1.1}
              accent="plasma"
              icon={<ShieldCheck className="h-5 w-5 text-violet/60" />}
              label="Compliance"
            />
          </div>

          {[0, 1, 2].map((node) => (
            <motion.span
              key={node}
              className="absolute h-2.5 w-2.5 rounded-full bg-violet shadow-[0_0_16px_rgba(124,58,237,0.8)]"
              style={{
                left: `${22 + node * 28}%`,
                top: `${48 + (node % 2) * 12}%`
              }}
              animate={{ scale: [1, 1.35, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2.5 + node * 0.4, repeat: Infinity }}
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

function CountUp({ target }: { target: number }) {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        {target}
      </motion.span>
    </motion.span>
  );
}

function FloatingCard({
  className,
  delay = 0,
  accent = "violet",
  icon,
  label
}: {
  className: string;
  delay?: number;
  accent?: "violet" | "aqua" | "plasma";
  icon: React.ReactNode;
  label: string;
}) {
  const accentBg =
    accent === "aqua" ? "from-aqua/20" : accent === "plasma" ? "from-plasma/25" : "from-violet/18";

  return (
    <motion.div
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: 4.5 + delay, repeat: Infinity, ease: "easeInOut" }}
      className={`pointer-events-none absolute overflow-hidden rounded-[1.15rem] border border-violet/16 bg-gradient-to-br ${accentBg} via-white to-white px-3 py-2.5 shadow-[0_12px_32px_rgba(124,58,237,0.14)] ${className}`}
    >
      <motion.div
        animate={{ x: ["-120%", "140%"] }}
        transition={{ duration: 3.2, repeat: Infinity, repeatDelay: 1.4, ease: "easeInOut" }}
        className="absolute inset-y-0 w-1/2 skew-x-[-16deg] bg-gradient-to-r from-transparent via-white/55 to-transparent"
      />
      <div className="relative flex items-center gap-2">
        {icon}
        <span className="text-xs font-black text-[#190b35]">{label}</span>
      </div>
    </motion.div>
  );
}
