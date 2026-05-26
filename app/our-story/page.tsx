"use client";

import { motion } from "framer-motion";
import { 
  ShieldCheck, 
  Sparkles, 
  UserRoundCheck, 
  Cpu, 
  CreditCard, 
  Wallet, 
  Layers, 
  Activity, 
  CheckCircle2, 
  Award,
  Zap,
  TrendingUp,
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
    accent: "from-violet-400 to-violet-600"
  },
  {
    year: "1988",
    title: "Payment Operations Software",
    subtitle: "Software for Currency Exchanges",
    copy: "Designed custom software platforms to help cash institutions manage check cashing, money orders, and daily transactions.",
    icon: CreditCard,
    accent: "from-purple-400 to-violet-600"
  },
  {
    year: "2013",
    title: "The Perfect Processor (TPP)",
    subtitle: "Card Program Management at Scale",
    copy: "Merged operations to form TPP — a specialized card program manager and issuing processor, issuing over 1,000,000 cards.",
    icon: Wallet,
    accent: "from-violet-500 to-purple-700"
  },
  {
    year: "2016",
    title: "Track-N-Pay",
    subtitle: "High-Volume Transaction Auditing",
    copy: "Launched TandP LLC (Track-N-Pay) to build high-volume secure processors, routing in excess of $10,000,000 monthly at peak.",
    icon: ShieldCheck,
    accent: "from-purple-500 to-indigo-700"
  },
  {
    year: "2021",
    title: "DubHub E-Wallet",
    subtitle: "Minimalist E-Wallet Architectures",
    copy: "Developed DubHub virtual card and wallet capabilities to process micro-transactions and game-oriented consumer accounts.",
    icon: Layers,
    accent: "from-violet-600 to-indigo-600"
  },
  {
    year: "2026",
    title: "The BEST Fintech Ecosystem",
    subtitle: "Unified Compliance-First Gateway",
    copy: "Consolidated decades of experience in card issuing, digital wallets, donation networks, and POS reporting into a single gateway.",
    icon: Sparkles,
    accent: "from-purple-600 to-violet-700"
  }
];

export default function OurStoryPage() {
  return (
    <>
      <BestPageShell
        eyebrow="Who We Are"
        title="Built from payment experience, shaped for the next ecosystem."
        description="BEST Financial Technologies brings together card program knowledge, digital payment thinking, donation platform concepts, and compliance-aware execution."
      />

      {/* Leadership Profile Section */}
      <section id="leadership" className="bg-soft py-20 text-[#190b35] sm:py-24 scroll-mt-20">
        <div className="container-px mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] items-center">
            
            {/* Left Column: Bob Frimet CAMS Photo Card */}
            <motion.div 
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="group relative"
            >
              {/* Soft purple accent glow */}
              <div className="absolute -inset-4 rounded-[2.5rem] bg-violet/10 blur-3xl opacity-60 transition group-hover:opacity-85" />
              
              <div className="relative overflow-hidden rounded-[2rem] border border-violet/14 bg-white p-6 shadow-xl transition-all duration-300 group-hover:border-violet/24 group-hover:-translate-y-1 group-hover:shadow-2xl">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-dashed border-violet/28 bg-gradient-to-br from-violet/8 via-soft to-white flex items-center justify-center">
                  <div className="text-center px-4">
                    <UserRoundCheck className="mx-auto h-12 w-12 text-violet/40 animate-pulse" />
                    <p className="mt-4 text-xs font-black uppercase tracking-[0.16em] text-violet/70">Leadership photo</p>
                    <p className="mt-2 text-sm font-semibold text-[#3d3157]/50">Client photo will be placed here</p>
                  </div>
                </div>
                <div className="mt-5 text-center sm:text-left">
                  <h3 className="text-2xl font-black">Bob Frimet, CAMS</h3>
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-violet mt-1">Founder & Managing Director</p>
                  
                  <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-2">
                    <span className="rounded-full bg-violet/8 border border-violet/14 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-violet">
                      Certified Anti-Money Laundering Specialist
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Founder Details & Credentials */}
            <motion.div 
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="space-y-8"
            >
              <div>
                <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Leadership</p>
                <h2 className="mt-3 heading-section">Decades of Payment Operations Leadership</h2>
                <p className="mt-4 text-body">
                  With over 40 years of hands-on experience, Bob Frimet, CAMS, has been a visionary driver in transition architectures — transforming cash workflows into robust digital payment networks.
                </p>
              </div>

              {/* Core Credentials / Strengths */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-violet/14 bg-white p-5 shadow-[0_4px_24px_rgba(124,58,237,0.03)]">
                  <Zap className="h-6 w-6 text-violet" />
                  <h4 className="mt-3 text-base font-black">Cash-to-Digital Innovation</h4>
                  <p className="mt-2 text-xs leading-6 text-[#3d3157]/70">
                    A pioneer in mapping hardware terminals and secure digital ledger bridges for traditional cash industries.
                  </p>
                </div>
                
                <div className="rounded-2xl border border-violet/14 bg-white p-5 shadow-[0_4px_24px_rgba(124,58,237,0.03)]">
                  <ShieldCheck className="h-6 w-6 text-violet" />
                  <h4 className="mt-3 text-base font-black">Compliance & Risk Leadership</h4>
                  <p className="mt-2 text-xs leading-6 text-[#3d3157]/70">
                    Certified Anti-Money Laundering Specialist (CAMS) providing high-compliance guidance for banking card platforms.
                  </p>
                </div>
                
                <div className="rounded-2xl border border-violet/14 bg-white p-5 shadow-[0_4px_24px_rgba(124,58,237,0.03)]">
                  <Award className="h-6 w-6 text-violet" />
                  <h4 className="mt-3 text-base font-black">40+ Years Payment Expertise</h4>
                  <p className="mt-2 text-xs leading-6 text-[#3d3157]/70">
                    Extensive experience across money orders, issuing processors, prepaid cards, and automated billing solutions.
                  </p>
                </div>

                <div className="rounded-2xl border border-violet/14 bg-white p-5 shadow-[0_4px_24px_rgba(124,58,237,0.03)]">
                  <TrendingUp className="h-6 w-6 text-violet" />
                  <h4 className="mt-3 text-base font-black">Modern Ecosystem Vision</h4>
                  <p className="mt-2 text-xs leading-6 text-[#3d3157]/70">
                    Empowering platforms to merge card issuing, e-wallets, POS reporting, and donations into unified networks.
                  </p>
                </div>
              </div>

              <div className="rounded-[1.5rem] bg-violet/5 border border-violet/14 p-6">
                <p className="text-sm font-semibold italic text-violet leading-7">
                  &ldquo;A compliance-minded architecture is not a barrier to growth—it is the very infrastructure that allows a financial technology product to scale sustainably in any marketplace.&rdquo;
                </p>
                <p className="mt-3 text-xs font-black uppercase tracking-wider text-[#190b35]">— Bob Frimet, CAMS</p>
              </div>

            </motion.div>

          </div>
        </div>
      </section>

      {/* Trust & Innovation Credibility Section */}
      <section id="trust" className="bg-white border-y border-violet/14 py-20 text-[#190b35] sm:py-24 scroll-mt-20">
        <div className="container-px mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Core Values</p>
            <h2 className="mt-3 heading-section">Compliance-First Architecture</h2>
            <p className="mt-4 text-body">
              Every card, wallet, donation, and reporting flow we design is backed by decades of audit experience, AML governance, and bank compliance frameworks.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Proven Experience",
                desc: "We bring four decades of physical money-service and digital processing knowledge to card programs, POS grids, and wallet terminals.",
                icon: Award
              },
              {
                title: "CAMS Verified Governance",
                desc: "Led by certified BSA/AML compliance specialists. KYC, regulatory auditing, and risk management systems are built into the core.",
                icon: ShieldCheck
              },
              {
                title: "Scale & Convergence",
                desc: "Helps SaaS platforms, nonprofits, and retailers converge disparate financial tools into a single, cohesive, high-performance API ecosystem.",
                icon: Sparkles
              }
            ].map((value, i) => {
              const Icon = value.icon;
              return (
                <motion.div 
                  key={value.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="rounded-[1.5rem] border border-violet/14 bg-soft p-8 transition-all hover:border-violet/24"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet/10 text-violet">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-xl font-black">{value.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#3d3157]/[0.78]">{value.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Glowing Timeline/Journey Section */}
      <section id="timeline" className="bg-soft py-20 text-[#190b35] sm:py-24 scroll-mt-20 overflow-hidden">
        <div className="container-px mx-auto max-w-7xl relative">
          
          <div className="mx-auto max-w-3xl text-center mb-20">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Company Timeline</p>
            <h2 className="mt-3 heading-section">Our Journey of Payment Innovation</h2>
            <p className="mt-4 text-body">
              How four decades of payment software, processor leadership, and compliance engineering evolved into the modern BEST Financial Technologies ecosystem.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Progress Center Line - Glowing progress indicator */}
            <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-[4px] -translate-x-1/2 bg-violet/14 rounded-full overflow-hidden">
              <motion.div 
                className="w-full bg-gradient-to-b from-violet to-purple-600 rounded-full shadow-[0_0_15px_rgba(124,58,237,0.65)] origin-top h-full"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </div>

            {/* Timeline Milestones Cards */}
            <div className="space-y-12 lg:space-y-16">
              {milestones.map((milestone, index) => {
                const Icon = milestone.icon;
                const isEven = index % 2 === 0;

                return (
                  <div key={milestone.year} className="relative grid gap-8 lg:grid-cols-2 items-center">
                    
                    {/* Glowing Node Dot in Center Line */}
                    <div className="absolute left-4 lg:left-1/2 top-6 -translate-x-1/2 z-10">
                      <motion.div 
                        initial={{ scale: 0.5, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.45, delay: 0.1 }}
                        className="flex h-7 w-7 items-center justify-center rounded-full border-4 border-white bg-violet shadow-[0_0_12px_rgba(124,58,237,0.8)]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      </motion.div>
                    </div>

                    {/* Milestone Card Content */}
                    <motion.div 
                      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.65, ease: "easeOut" }}
                      className={twMerge(
                        "relative pl-12 lg:pl-0 lg:max-w-[500px]",
                        isEven ? "lg:mr-auto lg:text-right lg:pr-10 lg:pl-0" : "lg:ml-auto lg:col-start-2 lg:pl-10"
                      )}
                    >
                      <div className="group relative rounded-[2rem] border border-violet/14 bg-white p-8 shadow-[0_12px_40px_rgba(124,58,237,0.04)] transition-all duration-300 hover:border-violet/24 hover:shadow-[0_20px_50px_rgba(124,58,237,0.08)]">
                        
                        {/* Milestone card header */}
                        <div className={twMerge(
                          "flex items-center gap-4 mb-4",
                          isEven ? "lg:flex-row-reverse" : ""
                        )}>
                          <span className={twMerge(
                            "flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md bg-gradient-to-br shrink-0",
                            milestone.accent
                          )}>
                            <Icon className="h-6 w-6" />
                          </span>
                          <div>
                            <span className="text-xs font-black uppercase tracking-[0.16em] text-violet">
                              {milestone.subtitle}
                            </span>
                            <h3 className="text-xl font-black text-[#190b35] mt-0.5">{milestone.title}</h3>
                          </div>
                        </div>

                        {/* Milestone card body */}
                        <p className="text-sm leading-7 text-[#3d3157]/[0.78]">
                          {milestone.copy}
                        </p>

                        {/* Card Year Floating Label */}
                        <span className={twMerge(
                          "absolute top-6 text-3xl font-black tabular-nums text-violet/10 select-none",
                          isEven ? "left-8" : "right-8"
                        )}>
                          {milestone.year}
                        </span>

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
      <section className="bg-white border-t border-violet/14 py-20 text-[#190b35] text-center">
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
