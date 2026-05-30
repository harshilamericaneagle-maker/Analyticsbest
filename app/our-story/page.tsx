"use client";

import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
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

export default function OurStoryPage() {
  const timelineContainerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineContainerRef,
    offset: ["start 80%", "end 60%"]
  });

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
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-violet/14 bg-soft-muted">
                  <Image
                    src="/images/best/bob-photo.png"
                    alt="Bob Frimet, CAMS"
                    fill
                    sizes="(max-w-md) 100vw, 400px"
                    className="object-cover transition-transform duration-500 group-hover:scale-102"
                    priority
                  />
                </div>
                <div className="mt-5 text-center sm:text-left">
                  <h3 className="text-2xl font-black">Bob Frimet, CAMS</h3>
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-violet mt-1">CEO, BEST Financial Technologies</p>
                  
                  <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-2">
                    <span className="rounded-full bg-violet/8 border border-violet/14 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-violet">
                      CAMS Certified since 2005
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
                  Bob Frimet, CAMS, is the CEO of BEST Financial Technologies. A certified compliance specialist since 2005, Bob has led transition architectures—transforming complex cash workflows and MSB/payment operations into robust, compliance-first digital payment networks. His leadership spans card program management, digital wallets, and secure payments infrastructure.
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
                  <h4 className="mt-3 text-base font-black">Decades of Payment Experience</h4>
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

      {/* Who We Work With Section */}
      <section className="bg-white border-t border-violet/14 py-16 text-[#190b35]">
        <div className="container-px mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Integrations & Trust</p>
            <h2 className="mt-3 heading-section">Who We Work With</h2>
            <p className="mt-4 text-body max-w-2xl mx-auto">
              We integrate directly with industry-leading payment rails, compliance systems, core processors, and banking networks.
            </p>
          </div>
          
          <div className="flex flex-col items-center justify-center gap-y-8 mt-12">
            {/* First Row: 3 Logos */}
            <div className="flex flex-row flex-wrap items-center justify-center gap-x-16 gap-y-8">
              {/* FIS */}
              <div className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 hover:scale-108 transition-all duration-300 select-none cursor-default flex shrink-0 items-center justify-center h-32">
                <svg viewBox="0 0 100 40" className="h-24 w-auto fill-none">
                  {/* Stylized arced dots above FIS logo */}
                  <circle cx="34" cy="7.2" r="2" fill="#00BE2C" stroke="none" opacity="0.5"/>
                  <circle cx="42" cy="5.8" r="2" fill="#00BE2C" stroke="none" opacity="0.8"/>
                  <circle cx="50" cy="5.0" r="2" fill="#00BE2C" stroke="none"/>
                  <circle cx="58" cy="5.8" r="2" fill="#00BE2C" stroke="none" opacity="0.8"/>
                  <circle cx="66" cy="7.2" r="2" fill="#00BE2C" stroke="none" opacity="0.5"/>
                  {/* Stylized FIS wordmark with explicit stroke */}
                  <g stroke="#00BE2C" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
                    <path d="M 28 32 L 28 15 L 42 15 M 28 23 L 38 23" />
                    <path d="M 50 15 L 50 32" />
                    <path d="M 68 15 Q 60 15 60 21 T 68 26 Q 76 27 76 32 T 66 32" />
                  </g>
                </svg>
              </div>

              {/* Plaid */}
              <div className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 hover:scale-108 transition-all duration-300 select-none cursor-default flex shrink-0 items-center justify-center h-32">
                <svg viewBox="0 0 120 40" className="h-16 w-auto">
                  {/* Clean Plaid geometry with explicit fill */}
                  <path d="M 0 20 L 8 12 L 16 20 L 8 28 Z M 10 10 L 18 2 L 26 10 L 18 18 Z M 10 30 L 18 22 L 26 30 L 18 38 Z M 20 20 L 28 12 L 36 20 L 28 28 Z" fill="#000000" />
                  <text x="44" y="27" fontSize="18" fontWeight="900" letterSpacing="0.05em" fontFamily="Inter, sans-serif" fill="#000000">PLAID</text>
                </svg>
              </div>

              {/* Mastercard */}
              <div className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 hover:scale-108 transition-all duration-300 select-none cursor-default flex shrink-0 items-center justify-center h-32">
                <svg viewBox="0 0 120 40" className="h-20 w-auto">
                  {/* Precise Mastercard brand circles with high-fidelity blending */}
                  <circle cx="16" cy="20" r="11" fill="#EB001B" />
                  <circle cx="30" cy="20" r="11" fill="#F79E1B" fillOpacity="0.85" />
                  <text x="46" y="26" fontSize="13" fontWeight="500" fontFamily="system-ui, -apple-system, sans-serif" letterSpacing="-0.03em" fill="#000000">mastercard</text>
                </svg>
              </div>
            </div>

            {/* Second Row: 2 Logos */}
            <div className="flex flex-row flex-wrap items-center justify-center gap-x-16 gap-y-8">
              {/* Thomson Reuters */}
              <div className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 hover:scale-108 transition-all duration-300 select-none cursor-default flex shrink-0 items-center justify-center h-32">
                <svg viewBox="0 0 160 40" className="h-20 w-auto">
                  {/* Mathematically precise 24-dot Fermat spiral logo with explicit fill */}
                  <g fill="#FF8000">
                    {/* Inner Ring (r=4.5) */}
                    <circle cx="24.50" cy="20.00" r="1.4" />
                    <circle cx="23.18" cy="23.18" r="1.4" />
                    <circle cx="20.00" cy="24.50" r="1.4" />
                    <circle cx="16.82" cy="23.18" r="1.4" />
                    <circle cx="15.50" cy="20.00" r="1.4" />
                    <circle cx="16.82" cy="16.82" r="1.4" />
                    <circle cx="20.00" cy="15.50" r="1.4" />
                    <circle cx="23.18" cy="16.82" r="1.4" />

                    {/* Middle Ring (r=9.0) */}
                    <circle cx="28.69" cy="22.33" r="1.1" />
                    <circle cx="24.50" cy="27.79" r="1.1" />
                    <circle cx="17.67" cy="28.69" r="1.1" />
                    <circle cx="12.21" cy="24.50" r="1.1" />
                    <circle cx="11.31" cy="17.67" r="1.1" />
                    <circle cx="15.50" cy="12.21" r="1.1" />
                    <circle cx="22.33" cy="11.31" r="1.1" />
                    <circle cx="27.79" cy="15.50" r="1.1" />

                    {/* Outer Ring (r=13.5) */}
                    <circle cx="31.69" cy="26.75" r="0.8" />
                    <circle cx="23.49" cy="33.04" r="0.8" />
                    <circle cx="13.25" cy="31.69" r="0.8" />
                    <circle cx="6.96" cy="23.49" r="0.8" />
                    <circle cx="8.31" cy="13.25" r="0.8" />
                    <circle cx="16.51" cy="6.96" r="0.8" />
                    <circle cx="26.75" cy="8.31" r="0.8" />
                    <circle cx="33.04" cy="16.51" r="0.8" />
                  </g>
                  <g fill="#000000" fontFamily="Inter, sans-serif">
                    <text x="39" y="19" fontSize="10.5" fontWeight="900" letterSpacing="0.04em">THOMSON</text>
                    <text x="39" y="30" fontSize="10.5" fontWeight="900" letterSpacing="0.04em">REUTERS<tspan fontSize="6.5" dy="-3.5">®</tspan></text>
                  </g>
                </svg>
              </div>

              {/* Persona */}
              <div className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 hover:scale-108 transition-all duration-300 select-none cursor-default flex shrink-0 items-center justify-center h-32">
                <svg viewBox="0 0 120 40" className="h-16 w-auto">
                  {/* High-definition Persona identity glyph */}
                  <g stroke="#2D44E7" strokeWidth="3.2" strokeLinecap="round">
                    {/* Centered Asterisk Structure */}
                    <line x1="16" y1="6" x2="16" y2="24" />
                    <line x1="9" y1="11" x2="23" y2="19" />
                    <line x1="9" y1="19" x2="23" y2="11" />
                    {/* Bottom Grounding Bar */}
                    <line x1="9" y1="31" x2="23" y2="31" />
                  </g>
                  <text x="34" y="27" fontSize="18" fontWeight="600" letterSpacing="-0.02em" fontFamily="system-ui, -apple-system, sans-serif" fill="#000000">persona</text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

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
            <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Company Timeline</p>
            <h2 className="mt-3 heading-section">Our Journey of Payment Innovation</h2>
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
