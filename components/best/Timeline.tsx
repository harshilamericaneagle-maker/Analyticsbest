"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CreditCard, Monitor, RefreshCw, ShieldCheck, Sparkles, WalletCards } from "lucide-react";

const journey = [
  {
    year: "1982",
    title: "Started in 1982",
    copy: "Building personal computers for commercial customers.",
    icon: Monitor,
    tone: "from-violet to-[#2563eb]"
  },
  {
    year: "1988",
    title: "Pivoted to building software",
    copy: "Built software to help currency exchanges manage their business, including check cashing, money orders, and daily operations. Installations peaked at around 400 and the business line continues to this day.",
    icon: RefreshCw,
    tone: "from-violet to-[#13a87c]"
  },
  {
    year: "2013",
    title: "Merged to form The Perfect Processor",
    copy: "Merged with multiple business partners to form The Perfect Processor, also known as TPP, focused on the prepaid card industry as card program manager and card issuing processor. One million cards have been issued since then.",
    icon: CreditCard,
    tone: "from-violet to-[#2563eb]"
  },
  {
    year: "2016",
    title: "Created TandP LLC",
    copy: "Created TandP LLC, doing business as Track-N-Pay, to build innovative and unique payment solutions for high-risk industries. At its peak, the platform processed in excess of $10M per month.",
    icon: ShieldCheck,
    tone: "from-violet to-[#6d28d9]"
  },
  {
    year: "2021",
    title: "Created Dub Hub LLC",
    copy: "Created Dub Hub LLC to operate an e-wallet payment solution for the skilled games industry.",
    icon: WalletCards,
    tone: "from-violet to-[#0f9f9a]"
  },
  {
    year: "2026",
    title: "A new direction",
    copy: "Continuing the mission to innovate, empower, and deliver payment solutions that drive success and create new possibilities.",
    icon: Sparkles,
    tone: "from-violet to-[#2563eb]"
  }
];

export function Timeline() {
  const rootRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const active = journey[activeIndex];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!rootRef.current || !progressRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressRef.current,
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 68%",
            end: "bottom 55%",
            scrub: 0.7,
            onUpdate: (self) => {
              const next = Math.min(journey.length - 1, Math.floor(self.progress * journey.length));
              setActiveIndex(next);
            }
          }
        }
      );

      gsap.from(".journey-card", {
        opacity: 0,
        y: 46,
        scale: 0.94,
        stagger: 0.12,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 70%"
        }
      });

      gsap.to(".journey-card", {
        y: -18,
        stagger: 0.05,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1
        }
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="relative overflow-hidden bg-[#ebe6f6] pb-36 pt-24 text-[#190b35]">
      <div className="container-px relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-violet">The Journey</p>
          <h2 className="mt-4 text-balance text-4xl font-black uppercase tracking-wide sm:text-6xl">The Journey</h2>
          <p className="mt-4 text-lg font-semibold text-[#3d3157]/[0.72]">
            Decades of innovation. One mission: building solutions that power payments.
          </p>
        </div>

        <motion.div
          key={active.year}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mx-auto mt-10 flex w-fit items-center gap-3 rounded-full border border-violet/16 bg-white px-5 py-3"
        >
          <span className="text-sm font-black uppercase tracking-[0.18em] text-violet">Active year</span>
          <span className="text-2xl font-black text-[#190b35]">{active.year}</span>
        </motion.div>

        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-[4.65rem] hidden h-px bg-violet/16 lg:block" />
          <div
            ref={progressRef}
            className="absolute left-0 right-0 top-[4.55rem] hidden h-[4px] rounded-full bg-gradient-to-r from-violet via-[#2563eb] via-[#13a87c] to-violet shadow-[0_0_28px_rgba(124,58,237,0.55)] lg:block"
          />

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-6">
            {journey.map((item, index) => {
              const Icon = item.icon;
              const isActive = index <= activeIndex;
              return (
                <motion.article
                  key={item.year}
                  className={`journey-card relative rounded-[1.5rem] border bg-white p-5 transition duration-300 xl:min-h-[440px] ${
                    isActive ? "border-violet/32 shadow-[0_20px_60px_rgba(124,58,237,0.14)]" : "border-violet/12"
                  }`}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: isActive ? -6 : 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="timeline-glow"
                      className="pointer-events-none absolute inset-x-6 top-0 h-24 rounded-full bg-violet/10 blur-2xl"
                      transition={{ duration: 0.4 }}
                    />
                  ) : null}
                  <motion.div
                    animate={{
                      scale: isActive ? [1, 1.1, 1] : 1,
                      boxShadow: isActive
                        ? ["0 0 0 rgba(124,58,237,0)", "0 0 32px rgba(124,58,237,0.45)", "0 0 0 rgba(124,58,237,0)"]
                        : "0 0 0 rgba(124,58,237,0)"
                    }}
                    transition={{ duration: 1.8, repeat: isActive ? Infinity : 0, ease: "easeInOut" }}
                    className={`relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br ${item.tone} text-white ring-4 ring-white`}
                  >
                    <Icon className="h-9 w-9" />
                  </motion.div>
                  <div className={`mx-auto mt-4 w-fit rounded-full px-4 py-1 text-sm font-black text-white bg-gradient-to-r ${item.tone}`}>
                    {item.year}
                  </div>
                  <h3 className="mt-5 text-center text-lg font-black leading-tight text-[#190b35]">{item.title}</h3>
                  <p className="mt-3 text-center text-sm leading-6 text-[#3d3157]/[0.72]">{item.copy}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>

      <svg className="absolute bottom-[-1px] left-0 h-28 w-full text-white sm:h-36" viewBox="0 0 1440 180" preserveAspectRatio="none" aria-hidden="true">
        <path
          fill="currentColor"
          d="M0,44 C130,74 270,106 418,124 C548,140 642,126 780,112 C966,92 1116,70 1280,58 C1358,52 1408,48 1440,44 L1440,180 L0,180 Z"
        />
      </svg>
    </section>
  );
}
