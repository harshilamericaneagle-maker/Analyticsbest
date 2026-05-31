"use client";

import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { 
  ShieldCheck, 
  Sparkles, 
  Cpu, 
  CreditCard, 
  Wallet, 
  Layers, 
  ArrowRight
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BestPageShell } from "@/components/best/PageShell";
import { site } from "@/data/site";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { twMerge } from "tailwind-merge";

const milestones = [
  {
    year: "1982",
    title: "Computing Foundations",
    subtitle: "Cash-to-Digital Pioneering",
    copy: "Began assembling personal computers and hardware networks for commercial operators, laying early digital groundwork.",
    icon: Cpu,
    accent: "from-brand-700 to-violet"
  },
  {
    year: "1988",
    title: "Payment Operations Software",
    subtitle: "Software for Currency Exchanges",
    copy: "Designed custom software platforms to help cash institutions manage check cashing, money orders, and daily transactions.",
    icon: CreditCard,
    accent: "from-violet to-plasma"
  },
  {
    year: "2013",
    title: "The Perfect Processor (TPP)",
    subtitle: "Card Program Management at Scale",
    copy: "Merged operations to form TPP — a specialized card program manager and issuing processor, issuing over 1,000,000 cards.",
    icon: Wallet,
    accent: "from-plasma to-brand-600"
  },
  {
    year: "2016",
    title: "Track-N-Pay",
    subtitle: "High-Volume Transaction Auditing",
    copy: "Launched TandP LLC (Track-N-Pay) to build high-volume secure processors, routing in excess of $10,000,000 monthly at peak.",
    icon: ShieldCheck,
    accent: "from-brand-600 to-aqua"
  },
  {
    year: "2021",
    title: "DubHub E-Wallet",
    subtitle: "Minimalist E-Wallet Architectures",
    copy: "Developed DubHub virtual card and wallet capabilities to process micro-transactions and game-oriented consumer accounts.",
    icon: Layers,
    accent: "from-aqua to-brand-700"
  },
  {
    year: "2026",
    title: "The BEST Fintech Ecosystem",
    subtitle: "Unified Compliance-First Gateway",
    copy: "Consolidated decades of experience in card issuing, digital wallets, donation networks, and POS reporting into a single gateway.",
    icon: Sparkles,
    accent: "from-brand-700 to-violet"
  }
];

export default function TimelinePage() {
  const timelineContainerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineContainerRef,
    offset: ["start 80%", "end 60%"]
  });

  return (
    <>
      <BestPageShell
        eyebrow="Our Journey"
        title="Four decades of payment evolution."
        description="Explore the milestones, technologies, and breakthroughs that shaped the BEST Financial Technologies ecosystem."
      />

      {/* Interactive Glowing Timeline/Journey Section */}
      <section id="timeline" className="bg-soft py-20 text-[#190b35] sm:py-24 scroll-mt-20 overflow-hidden">
        <div className="container-px mx-auto max-w-7xl relative" ref={timelineContainerRef}>
          {/* Faint BEST Logo Watermark behind timeline cards - 8% Opacity */}
          <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center select-none overflow-hidden">
            <Image
              src="/brand/best-logo-mark.png"
              alt=""
              width={600}
              height={600}
              className="opacity-[0.08] object-contain"
            />
          </div>
          
          <div className="mx-auto max-w-3xl text-center mb-20 relative z-10">
            <h2 className="heading-section">Our Journey of Payment Innovation</h2>
            <p className="mt-4 text-body">
              How four decades of payment software, processor leadership, and compliance engineering evolved into the modern BEST Financial Technologies ecosystem.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Progress Center Line - Glowing progress indicator */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[4px] -translate-x-1/2 bg-violet/14 rounded-full overflow-hidden">
              <motion.div 
                className="w-full bg-gradient-to-b from-violet to-brand-700 rounded-full shadow-[0_0_15px_rgba(124,58,237,0.65)] origin-top h-full"
                style={{ scaleY: scrollYProgress }}
              />
            </div>

            {/* Timeline Milestones Cards */}
            <div className="space-y-12 md:space-y-16">
              {milestones.map((milestone, index) => {
                const Icon = milestone.icon;
                const isEven = index % 2 === 0;

                return (
                  <div key={milestone.year} className="relative grid gap-8 md:grid-cols-2 items-center">
                    
                    {/* Glowing Node Dot in Center Line */}
                    <div className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2 z-10">
                      <motion.div 
                        initial={{ scale: 0.5, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.45, delay: 0.1 }}
                        className="flex h-7 w-7 items-center justify-center rounded-full border-4 border-white bg-violet shadow-[0_0_12px_rgba(124,58,237,0.8)]"
                      >
                        {/* Pulsing Dot Core */}
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white"></span>
                        </span>
                      </motion.div>
                    </div>

                    {/* Milestone Card Content */}
                    <motion.div 
                      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.65, ease: "easeOut" }}
                      className={twMerge(
                        "relative pl-12 md:pl-0 md:max-w-[500px]",
                        isEven ? "md:mr-auto md:text-right md:pr-10 md:pl-0" : "md:ml-auto md:col-start-2 md:pl-10"
                      )}
                    >
                      <div className="group relative overflow-hidden rounded-[2rem] border border-violet/14 bg-white p-8 shadow-[0_12px_40px_rgba(124,58,237,0.04)] transition-all duration-300 hover:border-violet/24 hover:shadow-[0_20px_50px_rgba(124,58,237,0.08)] hover:-translate-y-1.5">
                        {/* Card Year Floating Watermark in Background - Stacked under text (DOM-first + z-0) */}
                        <span className={twMerge(
                          "absolute top-4 text-6xl font-black tracking-tighter tabular-nums text-violet select-none opacity-[0.06] transition-all duration-500 group-hover:scale-108 group-hover:-translate-y-1 group-hover:opacity-[0.14] z-0",
                          isEven ? "md:left-8 md:right-auto right-8" : "right-8"
                        )}>
                          {milestone.year}
                        </span>

                        {/* Sweeping skewed diagonal gloss reflection overlay on hover */}
                        <div className="pointer-events-none absolute -inset-y-0 -left-[100%] w-[50%] skew-x-12 bg-gradient-to-r from-transparent via-violet/15 to-transparent transition-all duration-1000 group-hover:left-[150%]" />
                        
                        {/* Milestone card header */}
                        <div className={twMerge(
                          "flex items-center gap-4 mb-4 relative z-10",
                          isEven ? "md:flex-row-reverse" : ""
                        )}>
                          <span className={twMerge(
                            "flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md bg-gradient-to-br shrink-0",
                            milestone.accent
                          )}>
                            <Icon className="h-6 w-6" />
                          </span>
                          <div className={twMerge(
                            "flex flex-col flex-1",
                            isEven ? "md:items-end" : "items-start"
                          )}>
                            <span className="inline-flex items-center justify-center rounded-md bg-violet/10 border border-violet/20 px-2.5 py-0.5 text-[10px] font-black text-violet select-none mb-1 shrink-0">
                              {milestone.year}
                            </span>
                            <span className="text-xs font-black uppercase tracking-[0.16em] text-violet leading-none">
                              {milestone.subtitle}
                            </span>
                            <h3 className="text-xl font-black text-[#190b35] mt-1">{milestone.title}</h3>
                          </div>
                        </div>

                        {/* Milestone card body */}
                        <p className="text-sm leading-7 text-[#3d3157]/[0.78] relative z-10">
                          {milestone.copy}
                        </p>
                      </div>
                    </motion.div>

                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* Bottom CTA Let's Connect */}
      <section className="bg-white py-20 text-[#190b35] text-center">
        <div className="container-px mx-auto max-w-4xl">
          <h2 className="heading-section">Partner with BEST Technologies</h2>
          <p className="mt-4 text-body max-w-2xl mx-auto">
            Consolidate your card programs, donation gateways, customer wallets, and POS reconciliation grids under a single, compliance-first, highly robust ecosystem.
          </p>
          <div className="mt-8 flex justify-center">
            <Link href="/contact" className={twMerge(premiumButtonLayout, premiumButtonSizes.sm)}>
              {site.contactLabel} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
