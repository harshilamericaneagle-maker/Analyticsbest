"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  ArrowRight, 
  Flag, 
  CreditCard, 
  Puzzle, 
  ShieldCheck, 
  BarChart3, 
  Rocket,
  Utensils,
  Dices,
  Fuel,
  ShoppingBag,
  Wine,
  Check,
  X,
  Sparkles,
  Lock
} from "lucide-react";
import { motion } from "framer-motion";
import { BestPageShell } from "@/components/best/PageShell";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { twMerge } from "tailwind-merge";
import Image from "next/image";

type CategoryStatus = "allowed" | "blocked";

interface Category {
  id: string;
  label: string;
  icon: any;
  status: CategoryStatus;
}

const initialCategories: Category[] = [
  { id: "bars", label: "Bars & Restaurants", icon: Utensils, status: "allowed" },
  { id: "gaming", label: "Gaming", icon: Dices, status: "blocked" },
  { id: "gas", label: "Gas Stations", icon: Fuel, status: "allowed" },
  { id: "grocery", label: "Grocery Stores", icon: ShoppingBag, status: "allowed" },
  { id: "liquor", label: "Liquor Stores", icon: Wine, status: "blocked" }
];

const milestones = [
  {
    num: 1,
    title: "Card Program Launch",
    shortTitle: "Launch",
    copy: "We help you launch your card program with ease and confidence.",
    icon: Flag,
    service: "Best Card Solutions Service",
    delivery: "Program Management & Strategic Consulting"
  },
  {
    num: 2,
    title: "Issuing & Card Management",
    shortTitle: "Issuing",
    copy: "Issue, manage, and control cards in real time.",
    icon: CreditCard,
    service: "Best Card Solutions Service",
    delivery: "Issuer Processing & Card Management"
  },
  {
    num: 3,
    title: "Seamless Integrations",
    shortTitle: "Integrations",
    copy: "Connect effortlessly with technology platforms and third-party services.",
    icon: Puzzle,
    service: "Best Card Solutions Service",
    delivery: "API Integration & Partnerships"
  },
  {
    num: 4,
    title: "Security & Compliance",
    shortTitle: "Security",
    copy: "Built-in compliance, risk management, and fraud prevention.",
    icon: ShieldCheck,
    service: "Best Card Solutions Service",
    delivery: "Compliance & Risk Management"
  },
  {
    num: 5,
    title: "Data & Insights",
    shortTitle: "Insights",
    copy: "Gain real-time insights to make smarter business decisions.",
    icon: BarChart3,
    service: "Best Card Solutions Service",
    delivery: "Reporting & Intelligence"
  },
  {
    num: 6,
    title: "Scale & Grow",
    shortTitle: "Scale",
    copy: "Scale your program with a reliable partner by your side.",
    icon: Rocket,
    service: "Best Card Solutions Service",
    delivery: "Ongoing Support & Growth"
  }
];

export default function CustomCardProgramsPage() {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;

    const interval = setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % milestones.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isHovered, activeSlideIndex]);

  const toggleCategoryStatus = (id: string) => {
    setCategories((prev) =>
      prev.map((cat) => {
        if (cat.id === id) {
          return {
            ...cat,
            status: cat.status === "allowed" ? "blocked" : "allowed"
          };
        }
        return cat;
      })
    );
  };

  return (
    <>
      <BestPageShell
        eyebrow="Product"
        title="Custom Card Programs"
        description="Configurable physical and virtual card ecosystems engineered around your business incentives, payouts, and customer loyalty flows."
      />

      {/* Product Overview Section */}
      <section className="bg-soft py-16 text-[#190b35] sm:py-20 border-b border-[#190b35]/5">
        <div className="container-px mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center">
            
            {/* Left Column: Core Description & High-fidelity highlights */}
            <div className="space-y-6">
              <h2 className="text-3xl font-black tracking-tight leading-tight">
                Physical & Virtual Issuer Infrastructure
              </h2>
              <p className="text-body max-w-xl">
                BEST Financial Technologies designs end-to-end card programs tailored specifically to your unique business operations. Connect physical, virtual, single-load, and reloadable card processing rails under absolute, CAMS-compliant security guardrails.
              </p>
              
              <div className="grid gap-4 mt-6">
                <div className="flex gap-4 p-4 bg-white rounded-2xl border border-violet/14 shadow-sm hover:border-violet/24 transition-colors">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet/10 text-violet">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <div>
                    <h4 className="text-sm font-black">Highly Configurable Loyalty</h4>
                    <p className="text-xs text-[#3d3157]/70 mt-1 leading-5">
                      Tailor custom benefits, incentive systems, GPR prepaid payouts, and branded company cards.
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4 p-4 bg-white rounded-2xl border border-violet/14 shadow-sm hover:border-violet/24 transition-colors">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet/10 text-violet">
                    <Lock className="h-5 w-5" />
                  </span>
                  <div>
                    <h4 className="text-sm font-black">CAMS Compliance-Proofing</h4>
                    <p className="text-xs text-[#3d3157]/70 mt-1 leading-5">
                      Integrates automatically with KYC, regulatory banking, and secure card processor compliance paths.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Key Capabilities Cards List */}
            <div className="space-y-4">
              <span className="text-xs font-black uppercase tracking-[0.16em] text-violet">
                Core Program Highlights
              </span>
              <ul className="grid gap-3">
                {[
                  "Branded card strategy & execution launchboards",
                  "Single-load & reloadable GPR card incentive configurations",
                  "Direct processor integration & issuing bank paths",
                  "Unified transaction analytics & operational dashboarding"
                ].map((highlight) => (
                  <li key={highlight} className="rounded-2xl border border-violet/14 bg-white/70 px-5 py-4 text-xs font-semibold leading-6 text-[#3d3157]/[0.78]">
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* MCC Transaction Controls Interactive Panel (Image 2) */}
      <section className="bg-white py-20 text-[#190b35] relative overflow-hidden">
        {/* Decorative backdrop gradients */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-violet/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-aqua/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="container-px mx-auto max-w-5xl">
          
          {/* Logo & Headline */}
          <div className="text-center space-y-4 max-w-2xl mx-auto mb-12">
            {/* High-fidelity Brand Mark */}
            <div className="flex justify-center items-center gap-3 select-none">
              <div className="relative h-10 w-10">
                <Image
                  src="/brand/best-logo-mark.png"
                  alt="BEST"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="text-left leading-none">
                <span className="block font-black text-xl tracking-tight text-[#190b35]">BEST</span>
                <span className="block text-[8px] font-black uppercase tracking-[0.25em] text-[#3d3157]/60">Financial Technologies</span>
              </div>
            </div>

            <h2 className="text-3xl font-black tracking-tight text-balance mt-6">
              Control exactly where <span className="relative inline-block text-violet">your customers<span className="absolute left-0 bottom-1 w-full h-[6px] bg-violet/15 rounded-full" /></span> use your virtual and physical cards.
            </h2>
            
            <p className="text-sm leading-relaxed text-[#3d3157]/70">
              BEST Financial Technologies utilizes a merchant MCC code database for our users, so you can allow or block any type of transaction.
            </p>
          </div>

          {/* Interactive Bounding Card */}
          <div className="relative rounded-[2.5rem] border border-violet/14 bg-surface p-8 shadow-lg max-w-4xl mx-auto">
            {/* Card Header Tab */}
            <div className="flex border-b border-[#190b35]/[0.08] pb-1">
              <div className="relative pb-3 px-6 flex items-center gap-2 select-none cursor-default font-black text-sm text-violet">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-violet text-white text-[10px]">1</span>
                Merchant Codes
                <span className="absolute bottom-0 inset-x-4 h-[3px] bg-violet rounded-t-full" />
              </div>
            </div>

            {/* Instruction tooltip */}
            <p className="text-center text-[10px] font-black uppercase tracking-wider text-violet/60 mt-6 select-none animate-pulse">
              💡 Click any category card to toggle permission and preview transaction block controls
            </p>

            {/* Category Grid */}
            <div className="mt-6 flex flex-wrap md:flex-nowrap justify-center gap-3 sm:gap-4 md:gap-5">
              {categories.map((cat) => {
                const IconComponent = cat.icon;
                const isAllowed = cat.status === "allowed";
                
                return (
                  <button
                    key={cat.id}
                    onClick={() => toggleCategoryStatus(cat.id)}
                    className={twMerge(
                      "flex flex-col items-center justify-center p-3 sm:p-5 md:p-6 w-[125px] sm:w-[140px] md:w-[150px] aspect-square rounded-[1.5rem] sm:rounded-[2rem] border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-md outline-none",
                      isAllowed 
                        ? "border-[#4bcd3e]/40 hover:border-[#4bcd3e]/70 shadow-sm shadow-[#4bcd3e]/5" 
                        : "border-red-400/40 hover:border-red-400/70 shadow-sm shadow-red-500/5"
                    )}
                  >
                    {/* Status Circular Icon Wrapper */}
                    <div className={twMerge(
                      "relative flex h-14 w-14 items-center justify-center rounded-full border mb-4",
                      isAllowed 
                        ? "bg-[#4bcd3e]/5 border-[#4bcd3e]/20 text-[#4bcd3e]" 
                        : "bg-red-500/5 border-red-500/20 text-red-500"
                    )}>
                      <IconComponent className="h-6 w-6" />
                      
                      {/* Floating allowed/blocked indicator badge */}
                      <span className={twMerge(
                        "absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full text-white shadow-sm border-2 border-white",
                        isAllowed ? "bg-[#4bcd3e]" : "bg-red-500"
                      )}>
                        {isAllowed ? <Check className="h-3 w-3 stroke-[3px]" /> : <X className="h-3 w-3 stroke-[3px]" />}
                      </span>
                    </div>

                    {/* Category Label */}
                    <span className="text-xs font-black text-[#190b35] text-center leading-tight">
                      {cat.label}
                    </span>

                    {/* Allowed/Blocked micro badge */}
                    <span className={twMerge(
                      "mt-2 text-[9px] font-black uppercase tracking-wider",
                      isAllowed ? "text-[#4bcd3e]" : "text-red-500"
                    )}>
                      {isAllowed ? "Allowed" : "Blocked"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* Program Timeline / Milestone Timeline (Image 1) */}
      <section className="bg-soft py-20 text-[#190b35] relative overflow-hidden">
        {/* Background Best Watermark */}
        <div className="absolute inset-0 z-0 flex items-center justify-center select-none overflow-hidden opacity-[0.04] pointer-events-none">
          <Image
            src="/brand/best-logo-mark.png"
            alt=""
            width={700}
            height={700}
            className="object-contain"
          />
        </div>

        <div className="container-px mx-auto max-w-6xl relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="heading-section">Your Path to Card Program Launch</h2>
            <p className="mt-4 text-body">
              How BEST Financial Technologies partners with your organization through every milestone—delivering issuer compliance, custom processors, and scalable card networks.
            </p>
          </div>

          {/* Horizontal Tab Track */}
          <div className="flex border-b border-[#190b35]/[0.08] justify-start md:justify-center overflow-x-auto scrollbar-none max-w-4xl mx-auto w-full px-2 gap-1 md:gap-2">
            {milestones.map((ms, index) => {
              const isActive = activeSlideIndex === index;

              return (
                <button
                  key={ms.num}
                  onClick={() => setActiveSlideIndex(index)}
                  className={twMerge(
                    "flex items-center gap-2 px-3 py-3 md:px-5 md:py-4 rounded-t-2xl font-black text-xs transition-all duration-300 relative outline-none whitespace-nowrap",
                    isActive 
                      ? "text-violet bg-white border-t border-x border-violet/14"
                      : "text-[#3d3157]/50 hover:text-violet bg-transparent"
                  )}
                >
                  <span className={twMerge(
                    "flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-black transition-colors",
                    isActive ? "bg-violet text-white" : "bg-[#190b35]/5 text-[#3d3157]/70"
                  )}>
                    {ms.num}
                  </span>
                  <span className="hidden sm:inline font-bold tracking-tight">{ms.shortTitle}</span>
                  {isActive && (
                    <motion.div 
                      layoutId="activeTabUnderline"
                      className="absolute bottom-0 inset-x-0 h-[3px] bg-violet rounded-t-full"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Main Slide Container Card */}
          <div 
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="relative mt-8 rounded-[2.5rem] border border-violet/14 bg-white p-8 md:p-12 shadow-lg max-w-4xl mx-auto overflow-hidden min-h-[340px] md:min-h-[300px] flex items-center transition-all duration-300 hover:border-violet/24"
          >
            {/* Play/Pause Pulse Indicator */}
            <div className="absolute top-4 right-6 flex items-center gap-2 select-none pointer-events-none z-20">
              <span className={twMerge(
                "flex h-2 w-2 rounded-full",
                isHovered ? "bg-[#3d3157]/30 animate-none" : "bg-[#4bcd3e] animate-pulse"
              )} />
              <span className="text-[10px] font-black uppercase tracking-wider text-[#3d3157]/40">
                {isHovered ? "Auto-play: Paused" : "Auto-play: Active"}
              </span>
            </div>

            {/* Sliding Track Viewport */}
            <div className="w-full overflow-hidden relative z-10">
              <motion.div
                className="flex"
                animate={{ x: `-${activeSlideIndex * 100}%` }}
                transition={{ type: "spring", stiffness: 180, damping: 24 }}
              >
                {milestones.map((ms) => {
                  const ActiveIcon = ms.icon;
                  
                  return (
                    <div 
                      key={ms.num} 
                      className="w-full shrink-0 text-left flex items-center min-h-[220px] relative overflow-hidden pr-2"
                    >
                      {/* Slide-specific Watermark (Slides with the card for a premium parallax effect) */}
                      <div className="absolute right-0 bottom-0 opacity-[0.03] text-[#190b35] pointer-events-none select-none z-0">
                        <ActiveIcon className="h-60 w-60 stroke-[1px]" />
                      </div>

                      {/* Main Slide Content Grid */}
                      <div className="w-full flex flex-col md:grid md:grid-cols-[1.5fr_auto_1.2fr] items-center gap-6 md:gap-12 relative z-10">
                        
                        {/* Left Column: Number, Title, Copy */}
                        <div className="w-full text-left space-y-4">
                          <div className="flex items-center gap-3">
                            <span className="inline-flex items-center justify-center rounded-md bg-violet/10 border border-violet/20 px-3 py-1 text-[10px] font-black text-violet select-none">
                              Milestone {ms.num} of 6
                            </span>
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-violet/5 text-violet">
                              <ActiveIcon className="h-4 w-4" />
                            </span>
                          </div>
                          
                          <h3 className="text-2xl md:text-3xl font-black tracking-tight text-[#190b35]">
                            {ms.title}
                          </h3>
                          
                          <p className="text-sm leading-relaxed text-[#3d3157]/70">
                            {ms.copy}
                          </p>
                        </div>

                        {/* Middle split divider (Desktop only) */}
                        <div className="hidden md:block w-[1px] h-28 bg-[#190b35]/[0.08] self-stretch" />

                        {/* Right Column: Solutions Service details */}
                        <div className="w-full text-left md:pl-6 space-y-3">
                          <span className="block text-[10px] font-black uppercase tracking-[0.15em] text-violet">
                            {ms.service}
                          </span>
                          <h4 className="text-lg md:text-xl font-black text-[#190b35] leading-snug">
                            {ms.delivery}
                          </h4>
                          <p className="text-[11px] text-[#3d3157]/60 leading-relaxed">
                            Integrated directly with our unified API ecosystem for automated compliance auditing.
                          </p>
                        </div>

                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </div>
          </div>

          {/* Bottom Dots Indicator Bar */}
          <div className="flex justify-center items-center gap-3 mt-8 select-none">
            {milestones.map((_, index) => {
              const isActive = activeSlideIndex === index;
              return (
                <button
                  key={index}
                  onClick={() => setActiveSlideIndex(index)}
                  className="relative h-6 w-6 flex items-center justify-center focus:outline-none"
                  aria-label={`Go to milestone ${index + 1}`}
                >
                  {/* Active dot radial ring */}
                  {isActive ? (
                    <motion.div
                      layoutId="activeDotRing"
                      className="absolute inset-0 rounded-full border-2 border-violet/30"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  ) : null}
                  <div className={twMerge(
                    "h-2 w-2 rounded-full transition-all duration-300",
                    isActive ? "bg-violet scale-125" : "bg-[#190b35]/20 hover:bg-[#190b35]/40"
                  )} />
                </button>
              );
            })}
          </div>

        </div>
      </section>

      {/* Bottom CTA Block */}
      <section className="bg-white py-20 text-[#190b35] text-center border-t border-[#190b35]/5">
        <div className="container-px mx-auto max-w-4xl">
          <h2 className="heading-section">Ready to Design Your Branded Card Program?</h2>
          <p className="mt-4 text-body max-w-2xl mx-auto">
            Partner with BEST Financial Technologies to package your virtual or physical card ecosystem for bank approval, connect with core networks, and scale.
          </p>
          <div className="mt-8 flex justify-center">
            <Link href="/contact" className={twMerge(premiumButtonLayout, premiumButtonSizes.sm)}>
              Get Started Today <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
