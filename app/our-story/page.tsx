"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  ArrowRight, 
  ShieldCheck, 
  Sparkles, 
  Cpu, 
  CreditCard, 
  Wallet, 
  Layers, 
  Zap, 
  Award, 
  TrendingUp,
  UserRoundCheck,
  Waypoints
} from "lucide-react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import Image from "next/image";
import { BestPageShell } from "@/components/best/PageShell";
import { site } from "@/data/site";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { twMerge } from "tailwind-merge";

// ── Tab Setup ──
const TABS = [
  { id: "story", label: "Our Story", icon: Sparkles, description: "The vision, compliance culture, and partners behind BEST." },
  { id: "leadership", label: "Leadership Team", icon: UserRoundCheck, description: "Meet the executive, technical, and operational team." },
  { id: "timeline", label: "Timeline", icon: Waypoints, description: "Explore four decades of payment software evolution." }
] as const;

type TabId = (typeof TABS)[number]["id"];

// ── Leadership Team Data ──
type Leader = {
  initials: string;
  name: string;
  role: string;
  avatar: string;
};

const leaders: Leader[] = [
  {
    initials: "SK",
    name: "Sarah K.",
    role: "Operations / Integration",
    avatar: "/images/best/avatar-sarah.png"
  },
  {
    initials: "DM",
    name: "David M.",
    role: "Technology / Architecture",
    avatar: "/images/best/avatar-david.png"
  },
  {
    initials: "ER",
    name: "Elena R.",
    role: "Program Management / Compliance",
    avatar: "/images/best/avatar-elena.png"
  }
];

// ── Timeline Milestones Data ──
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

// ── Timeline Scroll Component ──
function InteractiveTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"]
  });

  return (
    <div className="relative mt-12" ref={containerRef}>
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
                <div className="group relative overflow-hidden rounded-[2rem] border border-violet/14 bg-white p-8 shadow-[0_12px_40px_rgba(124,58,237,0.04)] transition-all duration-300 hover:border-violet/24 hover:shadow-[0_20px_50px_rgba(124,58,237,0.08)] hover:-translate-y-1.5 text-left">
                  {/* Card Year Floating Watermark in Background */}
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
  );
}

// ── Main Page Content ──
function OurStoryPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const tabParam = searchParams.get("tab");

  // Determine active tab
  const activeTab: TabId = TABS.some(t => t.id === tabParam)
    ? (tabParam as TabId)
    : "story";

  const handleTabChange = (tab: TabId) => {
    const params = new URLSearchParams(window.location.search);
    params.set("tab", tab);
    router.replace(`/our-story?${params.toString()}`, { scroll: false });
  };

  return (
    <>
      <BestPageShell
        eyebrow="Who We Are"
        title="Built from payment experience, shaped for the next ecosystem."
        description="BEST Financial Technologies brings together card program knowledge, digital payment thinking, donation platform concepts, and compliance-aware execution."
      />

      {/* ── Sticky Tab Switched Navigation ── */}
      <div className="sticky top-20 z-40 w-full bg-white/80 backdrop-blur-xl border-b border-[#190b35]/5 shadow-sm">
        <div className="container-px mx-auto max-w-7xl">
          <div className="flex overflow-x-auto gap-4 py-4 justify-start md:justify-center scrollbar-none">
            {TABS.map((tab) => {
              const TabIcon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={twMerge(
                    "relative flex items-center gap-2 px-6 py-3 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 outline-none whitespace-nowrap",
                    isActive 
                      ? "text-[#190b35]" 
                      : "text-[#3d3157]/60 hover:text-violet"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeStoryTabPill"
                      className="absolute inset-0 rounded-full border border-violet/20 bg-violet/8 shadow-inner"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <TabIcon className="h-4 w-4 relative z-10" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Animated Tab Content Panel ── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, filter: "blur(12px)", y: 12 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          exit={{ opacity: 0, filter: "blur(12px)", y: -12 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="relative text-[#190b35]"
        >
          {/* ========================================================= */}
          {/* TAB CONTENT: OUR STORY */}
          {/* ========================================================= */}
          {activeTab === "story" && (
            <div>
              {/* Some of Our Partners Section */}
              <section className="bg-white py-16 text-[#190b35]">
                <div className="container-px mx-auto max-w-7xl">
                  <div className="text-center mb-12">
                    <h2 className="heading-section">Some of Our Partners</h2>
                    <p className="mt-4 text-body max-w-2xl mx-auto">
                      We integrate directly with industry-leading payment rails, compliance systems, core processors, and banking networks.
                    </p>
                  </div>
                  
                  <div className="flex flex-col items-center justify-center gap-y-8 mt-12">
                    {/* First Row: FIS, Plaid, Mastercard */}
                    <div className="flex flex-row flex-wrap items-center justify-center gap-x-16 gap-y-8">
                      <div className="select-none cursor-default flex shrink-0 items-center justify-center h-32">
                        <svg viewBox="0 0 2394.3276 1000" className="h-16 w-auto">
                          <g fill="#4bcd3e">
                            <path d="m 2366.11,364.86227 c 0,-29.4654 -23.3228,-52.83616 -52.8362,-52.83616 h -610.5672 c -111.815,0 -201.4589,85.99673 -201.4589,197.81169 0,111.81495 90.8917,196.56397 201.4589,196.56397 h 490.1622 c 47.8933,0 85.9967,44.24608 85.9967,90.89164 0,47.89327 -39.3032,90.89164 -85.9967,90.89164 h -610.5672 c -29.4654,0 -52.8362,23.32277 -52.8362,52.83616 0,29.51339 23.3228,52.83617 52.8362,52.83617 h 610.5672 c 111.815,0 201.4589,-85.99674 201.4589,-196.56397 0,-111.81496 -90.8917,-196.56397 -201.4589,-196.56397 h -490.1622 c -47.8933,0 -85.9967,-44.24609 -85.9967,-90.89164 0,-47.89328 39.3032,-90.89164 85.9967,-90.89164 h 610.5672 c 29.4654,0 52.8362,-24.5705 52.8362,-54.0359 z" fillOpacity="1" />
                            <path d="M 1289.9031,77.40666 C 1289.9031,34.40829 1255.4948,0 1212.4964,0 c -42.9984,0 -77.4067,34.40829 -77.4067,77.40666 0,42.99837 34.4083,77.40666 77.4067,77.40666 42.9984,-1.24772 77.4067,-35.60802 77.4067,-77.40666 z" fillOpacity="1" />
                            <path d="M 1044.1981,77.40666 C 1044.1981,34.40829 1009.7898,0 966.79144,0 c -42.99837,0 -77.40666,34.40829 -77.40666,77.40666 0,42.99837 34.40829,77.40666 77.40666,77.40666 42.99836,-1.24772 77.40666,-35.60802 77.40666,-77.40666 z" fillOpacity="0.8" />
                            <path d="M 798.49314,77.40666 C 798.49314,34.40829 764.08484,0 721.08648,0 c -42.99837,0 -77.40666,34.40829 -77.40666,77.40666 0,42.99837 34.40829,77.40666 77.40666,77.40666 42.99836,-1.24772 77.40666,-35.60802 77.40666,-77.40666 z" fillOpacity="0.6" />
                            <path d="M 554.0359,77.40666 C 554.0359,34.40829 519.6276,0 476.62924,0 c -42.99837,0 -77.40667,34.40829 -77.40667,77.40666 0,42.99837 34.4083,77.40666 77.40667,77.40666 42.99836,-1.24772 77.40666,-35.60802 77.40666,-77.40666 z" fillOpacity="0.4" />
                            <path d="M 308.33093,77.40666 C 308.33093,34.40829 273.92264,0 230.92427,0 187.9259,0 153.51761,34.40829 153.51761,77.40666 c 0,42.99837 34.40829,77.40666 77.40666,77.40666 42.99837,-1.24772 77.40666,-35.60802 77.40666,-77.40666 z" fillOpacity="0.2" />
                            <path d="m 871.00489,312.02611 c -1.24772,0 -3.69517,0 -4.8949,0 v 0 H 346.4344 C 140.03263,312.02611 0,447.16384 0,653.5656 V 942.26893 C 0,974.22977 25.818217,1000 57.731068,1000 89.64392,1000 115.46214,974.18178 115.46214,942.26893 V 653.5656 c 0,-142.52807 85.99673,-235.86716 230.97226,-235.86716 h 519.67559 c 1.24772,0 3.69517,0 4.8949,0 29.4654,0 52.83617,-23.32278 52.83617,-52.83617 0,-28.26567 -23.32278,-52.83616 -52.83616,-52.83616 z" fillOpacity="1" />
                            <path d="m 174.39294,653.5656 c 0,29.4654 23.32277,52.83617 52.83616,52.83617 h 529.51339 c 29.4654,0 52.83616,-23.32278 52.83616,-52.83617 0,-29.51339 -23.32277,-52.83616 -52.83616,-52.83616 H 227.2291 c -29.4654,0 -52.83616,24.57049 -52.83616,52.83616 z" fillOpacity="1" />
                            <path d="m 1154.7653,364.86227 v 577.40666 c 0,31.96084 25.8182,57.73107 57.7311,57.73107 31.9129,0 57.7311,-25.81822 57.7311,-57.73107 V 364.86227 c 0,-31.96084 -25.8182,-57.73107 -57.7311,-57.73107 -31.9608,1.24772 -57.7311,27.01795 -57.7311,57.73107 z" fillOpacity="1" />
                          </g>
                        </svg>
                      </div>
                      <div className="select-none cursor-default flex shrink-0 items-center justify-center h-32">
                        <svg viewBox="-18.89985 -11.86825 163.7987 71.2095" className="h-14 w-auto">
                          <path d="M66.248 16.268c-1.057-.889-2.861-1.333-5.413-1.333h-5.756v17.788h4.304v-5.575h1.928c2.34 0 4.056-.515 5.148-1.546 1.23-1.155 1.849-2.693 1.849-4.613 0-1.991-.687-3.565-2.06-4.721m-5.044 6.855h-1.821V18.96h1.636c1.99 0 2.985.698 2.985 2.094 0 1.378-.934 2.068-2.8 2.068m14.469-8.188h-4.488v17.788h9.69v-4.026h-5.202zm13.995 0l-7.05 17.788h4.832l.924-2.586H94.5l.845 2.586h4.886l-7-17.788zm-.053 11.601l1.849-6.08 1.82 6.08h-3.67zm12.858 6.187h4.489V14.934h-4.489zm21.917-14.454a7.376 7.376 0 00-2.14-2.053c-1.355-.854-3.204-1.28-5.545-1.28h-5.914v17.787h6.918c2.5 0 4.506-.817 6.02-2.453 1.514-1.635 2.27-3.805 2.27-6.508 0-2.15-.537-3.981-1.61-5.493m-7.182 10.427h-1.927v-9.734h1.954c1.373 0 2.428.43 3.168 1.287.74.857 1.11 2.073 1.11 3.647 0 3.2-1.435 4.8-4.305 4.8M18.637 0L4.09 3.81.081 18.439l5.014 5.148L0 28.65l3.773 14.693 14.484 4.047 5.096-5.064 5.014 5.147 14.547-3.81 4.008-14.63-5.013-5.146 5.095-5.063L43.231 4.13 28.745.083l-5.094 5.063zM9.71 6.624l7.663-2.008 3.351 3.44-4.887 4.856zm16.822 1.478l3.405-3.383 7.63 2.132-6.227 6.187zm-21.86 9.136l2.111-7.705 6.125 6.288-4.886 4.856-3.35-3.44zm29.547-1.243l6.227-6.189 1.986 7.74-3.404 3.384zm-15.502-.127l4.887-4.856 4.807 4.936-4.886 4.856zm-7.814 7.765l4.886-4.856 4.81 4.936-4.888 4.856zm15.503.127l4.886-4.856L36.1 23.84l-4.887 4.856zM4.57 29.927l3.406-3.385 4.807 4.937-6.225 6.186zm14.021 1.598l4.887-4.856 4.808 4.936-4.886 4.856zm15.502.128l4.887-4.856 3.351 3.439-2.11 7.705zm-24.656 8.97l6.226-6.189 4.81 4.936-3.406 3.385-7.63-2.133zm16.843-1.206l4.886-4.856 6.126 6.289-7.662 2.007z" fillRule="evenodd" fill="#000000" />
                        </svg>
                      </div>
                      <div className="select-none cursor-default flex shrink-0 items-center justify-center h-32">
                        <svg viewBox="0 0 999.2 776" className="h-16 w-auto">
                          <path d="M181.1,774.3v-51.5c0-19.7-12-32.6-32.6-32.6 c-10.3,0-21.5,3.4-29.2,14.6c-6-9.4-14.6-14.6-27.5-14.6c-8.6,0-17.2,2.6-24,12v-10.3h-18v82.4h18v-45.5c0-14.6,7.7-21.5,19.7-21.5 s18,7.7,18,21.5v45.5h18v-45.5c0-14.6,8.6-21.5,19.7-21.5c12,0,18,7.7,18,21.5v45.5H181.1z M448.1,691.9h-29.2V667h-18v24.9h-16.3 v16.3h16.3v37.8c0,18.9,7.7,30,28.3,30c7.7,0,16.3-2.6,22.3-6l-5.2-15.5c-5.2,3.4-11.2,4.3-15.5,4.3c-8.6,0-12-5.2-12-13.7v-36.9 h29.2V691.9z M600.9,690.1c-10.3,0-17.2,5.2-21.5,12v-10.3h-18v82.4h18v-46.4c0-13.7,6-21.5,17.2-21.5c3.4,0,7.7,0.9,11.2,1.7 l5.2-17.2C609.4,690.1,604.3,690.1,600.9,690.1L600.9,690.1z M370,698.7c-8.6-6-20.6-8.6-33.5-8.6c-20.6,0-34.3,10.3-34.3,26.6 c0,13.7,10.3,21.5,28.3,24l8.6,0.9c9.4,1.7,14.6,4.3,14.6,8.6c0,6-6.9,10.3-18.9,10.3c-12,0-21.5-4.3-27.5-8.6l-8.6,13.7 c9.4,6.9,22.3,10.3,35.2,10.3c24,0,37.8-11.2,37.8-26.6c0-14.6-11.2-22.3-28.3-24.9l-8.6-0.9c-7.7-0.9-13.7-2.6-13.7-7.7 c0-6,6-9.4,15.5-9.4c10.3,0,20.6,4.3,25.8,6.9L370,698.7L370,698.7z M848.9,690.1c-10.3,0-17.2,5.2-21.5,12v-10.3h-18v82.4h18v-46.4 c0-13.7,6-21.5,17.2-21.5c3.4,0,7.7,0.9,11.2,1.7L861,691C857.5,690.1,852.4,690.1,848.9,690.1L848.9,690.1z M618.9,733.1 c0,24.9,17.2,42.9,43.8,42.9c12,0,20.6-2.6,29.2-9.4l-8.6-14.6c-6.9,5.2-13.7,7.7-21.5,7.7c-14.6,0-24.9-10.3-24.9-26.6 c0-15.5,10.3-25.8,24.9-26.6c7.7,0,14.6,2.6,21.5,7.7l8.6-14.6c-8.6-6.9-17.2-9.4-29.2-9.4C636.1,690.1,618.9,708.2,618.9,733.1 L618.9,733.1L618.9,733.1z M785.4,733.1v-41.2h-18v10.3c-6-7.7-14.6-12-25.8-12c-23.2,0-41.2,18-41.2,42.9c0,24.9,18,42.9,41.2,42.9 c12,0,20.6-4.3,25.8-12v10.3h18V733.1L785.4,733.1z M719.3,733.1c0-14.6,9.4-26.6,24.9-26.6c14.6,0,24.9,11.2,24.9,26.6 c0,14.6-10.3,26.6-24.9,26.6C728.8,758.8,719.3,747.6,719.3,733.1L719.3,733.1z M503.9,690.1c-24,0-41.2,17.2-41.2,42.9 c0,25.8,17.2,42.9,42.1,42.9c12,0,24-3.4,33.5-11.2l-8.6-12.9c-6.9,5.2-15.5,8.6-24,8.6c-11.2,0-22.3-5.2-24.9-19.7h60.9 c0-2.6,0-4.3,0-6.9C542.5,707.3,527,690.1,503.9,690.1L503.9,690.1L503.9,690.1z M503.9,705.6c11.2,0,18.9,6.9,20.6,19.7h-42.9 C483.3,714.2,491,705.6,503.9,705.6L503.9,705.6z M951.1,733.1v-73.8h-18v42.9c-6-7.7-14.6-12-25.8-12c-23.2,0-41.2,18-41.2,42.9 c0,24.9,18,42.9,41.2,42.9c12,0,20.6-4.3,25.8-12v10.3h18V733.1L951.1,733.1z M885,733.1c0-14.6,9.4-26.6,24.9-26.6 c14.6,0,24.9,11.2,24.9,26.6c0,14.6-10.3,26.6-24.9,26.6C894.4,758.8,885,747.6,885,733.1L885,733.1z M282.4,733.1v-41.2h-18v10.3 c-6-7.7-14.6-12-25.8-12c-23.2,0-41.2,18-41.2,42.9c0,24.9,18,42.9,41.2,42.9c12,0,20.6-4.3,25.8-12v10.3h18V733.1L282.4,733.1z M215.5,733.1c0-14.6,9.4-26.6,24.9-26.6c14.6,0,24.9,11.2,24.9,26.6c0,14.6-10.3,26.6-24.9,26.6 C224.9,758.8,215.5,747.6,215.5,733.1z" fill="#000000" />
                          <g>
                            <rect x="364" y="66.1" fill="#FF5A00" width="270.4" height="485.8"/>
                            <path fill="#EB001B" d="M382,309c0-98.7,46.4-186.3,117.6-242.9 C447.2,24.9,381.1,0,309,0C138.2,0,0,138.2,0,309s138.2,309,309,309c72.1,0,138.2-24.9,190.6-66.1C428.3,496.1,382,407.7,382,309z" />
                            <path fill="#F79E1B" d="M999.2,309c0,170.8-138.2,309-309,309 c-72.1,0-138.2-24.9-190.6-66.1c72.1-56.7,117.6-144.2,117.6-242.9S570.8,122.7,499.6,66.1C551.9,24.9,618,0,690.1,0 C861,0,999.2,139.1,999.2,309z" />
                          </g>
                        </svg>
                      </div>
                    </div>

                    {/* Second Row: Thomson Reuters, Persona */}
                    <div className="flex flex-row flex-wrap items-center justify-center gap-x-16 gap-y-8">
                      <div className="select-none cursor-default flex shrink-0 items-center justify-center h-32">
                        <svg viewBox="0 0 193 27" className="h-16 w-auto">
                          <path d="M193 16.835c0-1.453-.856-2.204-2.18-2.72-1.043-.405-1.958-.749-2.655-1.014-.694-.265-1.285-.725-1.285-1.223 0-.68.874-1.075 2.031-1.075 1.366 0 2.44.184 3.477.275h.031a.263.263 0 0 0 .265-.272V9.684c0-.15-.123-.257-.28-.286-.532-.123-1.9-.398-3.396-.398-2.917 0-4.307 1.211-4.307 2.878 0 1.058.484 2.102 1.85 2.647 1.37.546 4.175 1.175 4.175 2.31 0 .878-.424 1.36-1.821 1.36-1.45 0-2.918-.198-3.546-.274h-.03a.294.294 0 0 0-.298.289v1.09c0 .167.14.272.297.302.754.167 2.161.398 3.546.398 3.14 0 4.127-1.637 4.127-3.165zm-101.054 0c0-1.453-.855-2.204-2.18-2.72-1.043-.405-1.958-.749-2.655-1.014-.694-.265-1.284-.725-1.284-1.223 0-.68.873-1.075 2.03-1.075 1.367 0 2.44.184 3.477.275h.031a.263.263 0 0 0 .265-.272V9.684c0-.15-.123-.257-.28-.286-.533-.123-1.901-.398-3.397-.398-2.916 0-4.307 1.211-4.307 2.878 0 1.058.484 2.102 1.85 2.647 1.37.546 4.175 1.175 4.175 2.31 0 .878-.423 1.36-1.82 1.36-1.45 0-2.919-.198-3.547-.274h-.03a.294.294 0 0 0-.298.289v1.09c0 .167.14.272.297.302.754.167 2.161.398 3.546.398 3.14 0 4.127-1.637 4.127-3.165zm23.28 2.437V9.41c0-.168-.126-.288-.298-.288h-1.35c-.174 0-.299.12-.299.288v7.47c0 .089-.044.137-.076.137-.05 0-.095-.048-.125-.122l-4.425-7.287c-.19-.396-.362-.486-.69-.486h-1.696a.615.615 0 0 0-.624.605v9.849c0 .165.137.303.313.303h1.33c.173 0 .3-.138.3-.303v-7.123c0-.09.033-.122.078-.122.047 0 .096.033.14.122l4.256 6.881c.246.545.577.545.953.545h1.587a.618.618 0 0 0 .627-.607zm-33.628.38V9.726a.618.618 0 0 0-.628-.605h-1.287a.66.66 0 0 0-.58.363L76.095 15.4c-.08.137-.112.212-.173.212-.066 0-.098-.075-.175-.212l-3.01-5.915a.66.66 0 0 0-.579-.363h-1.287a.618.618 0 0 0-.628.605v9.924c0 .15.126.228.269.228h1.582c.142 0 .252-.154.252-.303v-6.548c0-.106.016-.15.047-.15.014 0 .046.044.08.09l2.549 5.413c.09.166.295.258.5.258h.815c.204 0 .407-.092.499-.258l2.532-5.413c.034-.046.065-.09.077-.09.034 0 .05.044.05.15v6.548c0 .149.11.303.25.303h1.584c.142 0 .269-.077.269-.228zm19.754-5.927c0-1.998-1.25-2.892-2.788-2.892-1.537 0-2.789.894-2.789 2.892v1.55c0 1.999 1.252 2.89 2.789 2.89 1.537 0 2.788-.891 2.788-2.89zm2.198 0v1.55c0 3.331-2.397 4.724-4.986 4.724-2.587 0-4.983-1.393-4.983-4.725v-1.549c0-3.33 2.396-4.723 4.983-4.723 2.589 0 4.986 1.392 4.986 4.723zm-37.426 0c0-1.998-1.25-2.892-2.788-2.892-1.537 0-2.789.894-2.789 2.892v1.55c0 1.999 1.252 2.89 2.79 2.89 1.537 0 2.787-.891 2.787-2.89zm2.199 0v1.55c0 3.331-2.398 4.724-4.987 4.724-2.587 0-4.982-1.393-4.982-4.725v-1.549c0-3.33 2.395-4.723 4.982-4.723 2.589 0 4.987 1.392 4.987 4.723zm-12.108 5.85V9.41c0-.168-.143-.288-.314-.288h-1.55c-.176 0-.317.12-.317.288v3.932h-4.968V9.41c0-.168-.142-.288-.312-.288h-1.552c-.175 0-.315.12-.315.288v10.166c0 .165.14.303.315.303h1.552a.31.31 0 0 0 .312-.303v-4.387h4.968v4.387c0 .165.14.303.317.303h1.55c.17 0 .314-.138.314-.303zm106.049-8.698h-3.128v8.699a.311.311 0 0 1-.317.303h-1.55a.309.309 0 0 1-.313-.303v-8.699h-3.132c-.172 0-.315-.104-.315-.27V9.41c0-.168.143-.288.315-.288h8.44c.172 0 .314.12.314.288v1.196c0 .167-.142.271-.314.271zm-117.51 0h-3.128v8.699a.311.311 0 0 1-.316.303h-1.55a.309.309 0 0 1-.313-.303v-8.699h-3.133c-.171 0-.314-.104-.314-.27V9.41c0-.168.143-.288.314-.288h8.44c.173 0 .315.12.315.288v1.196c0 .167-.142.271-.314.271zm107.368 4.835V9.41c0-.168-.142-.288-.316-.288h-1.553c-.172 0-.312.12-.312.288v6.302c0 1.727-.826 2.545-2.52 2.545-1.692 0-2.519-.818-2.519-2.545V9.41c0-.168-.14-.288-.314-.288h-1.55c-.172 0-.315.12-.315.288v6.302c0 3.227 2.174 4.287 4.698 4.287 2.526 0 4.7-1.06 4.7-4.287zm14.064-.523h5.02a.31.31 0 0 0 .314-.301v-1.094a.31.31 0 0 0-.314-.301h-5.02v-1.39c0-1.266.05-1.3 1.236-1.3h3.972a.312.312 0 0 0 .314-.304V9.53c0-.213-.079-.29-.314-.319-.503-.074-1.524-.21-3.39-.21-2.603 0-3.985-.018-3.985 3.102v4.791c0 3.12 1.382 3.104 3.985 3.104 1.866 0 2.887-.136 3.39-.212.235-.03.314-.106.314-.32v-.966a.31.31 0 0 0-.314-.302h-3.972c-1.186 0-1.236-.035-1.236-1.304zm-30.992 0h5.02a.31.31 0 0 0 .315-.301v-1.094a.31.31 0 0 0-.315-.301h-5.02v-1.39c0-1.266.05-1.3 1.237-1.3h3.971a.312.312 0 0 0 .315-.304V9.53c0-.213-.08-.29-.315-.319-.502-.074-1.524-.21-3.39-.21-2.603 0-3.984-.018-3.984 3.102v4.791c0 3.12 1.381 3.104 3.985 3.104 1.865 0 2.887-.136 3.389-.212.235-.03.315-.106.315-.32v-.966a.31.31 0 0 0-.315-.302h-3.971c-1.187 0-1.237-.035-1.237-1.304zm45.68-2.766c0-1.136-.913-1.62-2.482-1.62-.33 0-1.758.03-2.038.06v3.283c.249.016 1.769.047 2.038.047 1.614 0 2.481-.3 2.481-1.632zm2.54 7.275c0 .104-.062.18-.187.18h-1.916c-.172 0-.235-.153-.313-.302l-2.259-3.672h-.347c-.41 0-1.677-.044-2.038-.062v3.734a.298.298 0 0 1-.3.303h-1.568a.31.31 0 0 1-.313-.303V9.65c0-.303.186-.41.502-.454.817-.12 2.57-.196 3.717-.196 2.415 0 4.645.834 4.645 3.422v.138c0 1.602-.83 2.48-2.116 2.962l2.461 4.053c.033.045.033.088.033.122zm-54.605-7.275c0-1.136-.913-1.62-2.481-1.62-.331 0-1.758.03-2.038.06v3.283c.249.016 1.769.047 2.038.047 1.614 0 2.48-.3 2.48-1.632zm2.541 7.275c0 .104-.063.18-.187.18h-1.916c-.171 0-.235-.153-.313-.302l-2.259-3.672h-.347c-.41 0-1.677-.044-2.038-.062v3.734a.298.298 0 0 1-.3.303h-1.568a.31.31 0 0 1-.312-.303V9.65c0-.303.185-.41.501-.454.817-.12 2.57-.196 3.717-.196 2.415 0 4.645.834 4.645 3.422v.138c0 1.602-.83 2.48-2.116 2.962l2.46 4.053c.033.045.033.088.033.122zm27.784-.623c-.759 0-1.375.605-1.375 1.353 0 .746.616 1.352 1.375 1.352s1.375-.606 1.375-1.352c0-.748-.615-1.353-1.375-1.353zm-1.744 3.511c-.644 0-1.166.514-1.166 1.147 0 .634.522 1.148 1.166 1.148.643 0 1.165-.514 1.165-1.148 0-.633-.522-1.147-1.165-1.147zm-2.59 2.751a1 1 0 0 0-1.009.992 1 1 0 0 0 1.008.993 1 1 0 0 0 1.009-.993 1 1 0 0 0-1.009-.992zm-2.908 1.851a.812.812 0 0 0-.82.806c0 .445.367.806.82.806s.818-.361.818-.806a.812.812 0 0 0-.818-.806zm-2.86.98a.697.697 0 0 0-.702.69c0 .383.314.693.702.693.388 0 .703-.31.703-.692a.697.697 0 0 0-.703-.692zm-2.678.389a.6.6 0 0 0-.605.595.6.6 0 0 0 .605.596.6.6 0 0 0 .604-.596.6.6 0 0 0-.604-.595zm-2.683-.389a.697.697 0 0 0-.703.692c0 .382.315.692.703.692.388 0 .703-.31.703-.692a.697.697 0 0 0-.703-.692zm-2.86-.98c-.45 0-.816.359-.816.802s.366.804.816.804c.451 0 .816-.36.816-.804s-.365-.803-.816-.803zm-2.91-1.848a1 1 0 0 0-1.007.991 1 1 0 0 0 1.007.992 1 1 0 0 0 1.008-.992 1 1 0 0 0-1.008-.991zm-2.587-2.753c-.644 0-1.167.515-1.167 1.149s.523 1.148 1.167 1.148 1.167-.514 1.167-1.148c0-.634-.523-1.149-1.167-1.149zm-1.745-3.515c-.758 0-1.373.605-1.373 1.352 0 .747.615 1.352 1.373 1.352.76 0 1.374-.605 1.374-1.352 0-.747-.615-1.352-1.374-1.352zm-.63-4.386c-.878 0-1.589.7-1.589 1.564 0 .864.711 1.564 1.59 1.564.877 0 1.588-.7 1.588-1.564 0-.864-.711-1.564-1.589-1.564zm.63-3.962c-.758 0-1.373.605-1.373 1.351s.615 1.351 1.373 1.351 1.372-.605 1.372-1.35c0-.747-.614-1.352-1.372-1.352zm1.743-3.11c-.644 0-1.167.515-1.167 1.149s.523 1.148 1.167 1.148c.645 0 1.167-.514 1.167-1.149s-.522-1.149-1.167-1.149zm2.591-2.439a1 1 0 0 0-1.007.991 1 1 0 0 0 1.007.992 1 1 0 0 0 1.008-.992 1 1 0 0 0-1.008-.991zM9.462.955a.81.81 0 0 0-.816.803.81.81 0 0 0 .816.803.81.81 0 0 0 .815-.803.809.809 0 0 0-.815-.803zm2.857-.757c-.388 0-.703.31-.703.692s.315.692.703.692c.39 0 .704-.31.704-.692s-.315-.692-.704-.692zM14.998 0c-.334 0-.604.266-.604.594s.27.595.604.595c.333 0 .604-.267.604-.595S15.332 0 14.998 0zm2.687.2a.697.697 0 0 0-.703.691c0 .382.315.691.703.691.387 0 .701-.31.701-.69A.697.697 0 0 0 17.685.2zm2.857.756c-.45 0-.816.36-.816.802 0 .443.365.802.816.802.45 0 .815-.359.815-.802a.809.809 0 0 0-.815-.802zm2.905 1.474a.999.999 0 0 0-1.007.991c0 .547.45.99 1.007.99a.999.999 0 0 0 1.006-.99c0-.547-.45-.99-1.006-.99zm2.59 2.437a1.16 1.16 0 0 0-1.168 1.15c0 .635.524 1.15 1.169 1.15a1.16 1.16 0 0 0 1.168-1.15 1.16 1.16 0 0 0-1.168-1.15zm1.746 3.105c-.757 0-1.372.605-1.372 1.35 0 .747.615 1.352 1.372 1.352.759 0 1.373-.605 1.373-1.351s-.614-1.351-1.373-1.351zm-6.298 7.595a.612.612 0 0 0-.616.607c0 .336.276.607.616.607.341 0 .617-.271.617-.607a.612.612 0 0 0-.617-.607zm-1.54 2.25a.612.612 0 0 0-.617.607c0 .335.276.607.617.607s.617-.272.617-.607a.612.612 0 0 0-.617-.607zm-2.283 1.445c-.37 0-.67.295-.67.659 0 .364.3.659.67.659.37 0 .67-.295.67-.66 0-.363-.3-.658-.67-.658zm-2.7.393a.895.895 0 0 0-.903.888c0 .49.404.887.902.887s.902-.398.902-.887a.894.894 0 0 0-.902-.888zm-2.693-.53c-.566 0-1.024.45-1.024 1.007 0 .556.458 1.007 1.024 1.007.565 0 1.023-.45 1.023-1.007 0-.557-.458-1.007-1.023-1.007zm-2.445-1.697c-.627 0-1.135.5-1.135 1.118 0 .617.508 1.117 1.135 1.117s1.135-.5 1.135-1.117-.508-1.118-1.135-1.118zm-1.61-2.27a.945.945 0 0 0-.954.938c0 .518.427.937.953.937s.953-.42.953-.937a.946.946 0 0 0-.954-.938zm-.378-2.496a.732.732 0 0 0-.738.727c0 .4.33.726.738.726a.732.732 0 0 0 .737-.726.732.732 0 0 0-.737-.727zm.649-2.439a.615.615 0 0 0-.62.61c0 .336.278.609.62.609a.614.614 0 0 0 .619-.61.614.614 0 0 0-.62-.609zm1.54-2.227a.612.612 0 0 0-.616.607c0 .335.276.606.617.606.34 0 .616-.271.616-.606a.612.612 0 0 0-.616-.607zm2.28-1.56c-.369 0-.669.296-.669.66s.3.659.67.659c.37 0 .67-.295.67-.66s-.3-.659-.67-.659zm2.7-.851a.888.888 0 0 0-.895.881c0 .487.4.882.895.882a.888.888 0 0 0 .896-.882c0-.487-.401-.881-.896-.881zm2.7.292c-.563 0-1.02.45-1.02 1.004s.457 1.004 1.02 1.004c.564 0 1.02-.45 1.02-1.004s-.456-1.004-1.02-1.004zm2.433 1.472c-.628 0-1.137.502-1.137 1.12 0 .618.509 1.12 1.137 1.12s1.138-.502 1.138-1.12c0-.618-.51-1.12-1.138-1.12zm1.613 2.63a.944.944 0 0 0-.952.937c0 .517.426.936.952.936.525 0 .951-.42.951-.936a.944.944 0 0 0-.951-.937zm-2.478 4.114c-.315 0-.57.251-.57.56s.255.56.57.56c.314 0 .569-.25.569-.56s-.255-.56-.57-.56zm-1.105 1.732a.84.84 0 0 0-.847.833c0 .46.38.833.847.833s.846-.373.846-.833a.84.84 0 0 0-.846-.833zm-2.177 1.133a.88.88 0 0 0-.886.872c0 .482.397.873.886.873s.887-.39.887-.873a.88.88 0 0 0-.887-.872zm-2.547-.064a.78.78 0 0 0-.786.774.78.78 0 0 0 .786.773.78.78 0 0 0 .786-.773.78.78 0 0 0-.786-.774zm-1.893-1.263a.572.572 0 0 0-.577.567c0 .314.258.568.577.568a.572.572 0 0 0 .577-.567.572.572 0 0 0-.577-.567zm-.752-1.637a.415.415 0 0 0-.418.412c0 .227.188.412.418.412a.415.415 0 0 0 .42-.412.415.415 0 0 0-.42-.412zm-.043-2.133a.564.564 0 0 0-.57.56c0 .309.255.56.57.56.314 0 .568-.251.568-.56 0-.31-.254-.56-.568-.56zm1.108-2.283a.838.838 0 0 0-.844.83c0 .46.378.832.844.832a.838.838 0 0 0 .844-.831.838.838 0 0 0-.844-.831zm2.164-1.214c-.49 0-.888.391-.888.874s.397.873.888.873c.49 0 .887-.39.887-.873s-.397-.874-.887-.874zm2.554.279a.78.78 0 0 0-.788.774c0 .428.353.775.788.775a.781.781 0 0 0 .787-.775.78.78 0 0 0-.787-.774zm1.882 1.648a.572.572 0 0 0-.576.567c0 .314.258.568.576.568s.577-.254.577-.568a.572.572 0 0 0-.576-.567zm.793 1.962a.416.416 0 0 0-.42.413c0 .227.188.412.42.412.23 0 .419-.185.419-.412a.416.416 0 0 0-.42-.413zm2.865.648c-.409 0-.74.327-.74.73 0 .402.331.728.74.728.41 0 .74-.326.74-.729a.735.735 0 0 0-.74-.729zm3.056.883a.774.774 0 0 0-.78.768c0 .424.348.768.78.768.43 0 .78-.344.78-.768a.774.774 0 0 0-.78-.768zm-.774 2.712a.733.733 0 0 0-.739.727c0 .402.33.727.739.727s.739-.325.739-.727a.733.733 0 0 0-.74-.727zm-1.33 2.276a.619.619 0 0 0-.624.614c0 .339.279.614.623.614a.619.619 0 0 0 .624-.614.619.619 0 0 0-.624-.614zm-1.597 1.691a.535.535 0 0 0-.538.53c0 .293.24.531.538.531a.535.535 0 0 0 .54-.53.535.535 0 0 0-.54-.53zm-1.686 1.234a.458.458 0 0 0-.462.455c0 .25.207.454.462.454a.458.458 0 0 0 .462-.454.458.458 0 0 0-.462-.455zm-1.908.697a.534.534 0 0 0-.538.53c0 .292.24.529.538.529a.533.533 0 0 0 .537-.53c0-.292-.24-.529-.537-.529zm-2.243.36a.616.616 0 0 0-.62.612c0 .337.278.611.62.611a.616.616 0 0 0 .622-.612.616.616 0 0 0-.622-.612zm-2.565-.25a.802.802 0 0 0-.808.796c0 .439.362.795.808.795s.808-.356.808-.795a.801.801 0 0 0-.808-.795zm-2.697-.953a.947.947 0 0 0-.954.939c0 .519.427.94.954.94.527 0 .954-.421.954-.94a.947.947 0 0 0-.954-.94zm-2.39-1.764c-.618 0-1.12.494-1.12 1.103 0 .61.502 1.103 1.12 1.103.62 0 1.121-.494 1.121-1.103 0-.61-.501-1.103-1.12-1.103zm-1.982-2.662c-.67 0-1.213.535-1.213 1.194 0 .66.543 1.195 1.213 1.195s1.214-.535 1.214-1.195-.543-1.194-1.214-1.194zm-1.126-2.77a.948.948 0 0 0-.956.94c0 .52.428.94.956.94a.949.949 0 0 0 .956-.94c0-.52-.428-.94-.956-.94zm-.054-2.677a.778.778 0 0 0-.784.771c0 .427.35.772.784.772a.778.778 0 0 0 .784-.772.778.778 0 0 0-.784-.771zm.77-2.628a.733.733 0 0 0-.739.728c0 .401.33.727.74.727.408 0 .739-.326.739-.727a.734.734 0 0 0-.74-.728zM6.93 7.005a.617.617 0 0 0-.622.613c0 .338.279.612.622.612a.617.617 0 0 0 .622-.612.617.617 0 0 0-.622-.613zm1.594-1.524a.533.533 0 0 0-.537.529c0 .292.24.529.537.529a.533.533 0 0 0 .537-.529.533.533 0 0 0-.537-.529zm1.686-1.089a.46.46 0 0 0-.463.456.46.46 0 0 0 .463.455.46.46 0 0 0 .463-.455.46.46 0 0 0-.463-.456zm1.91-.839a.532.532 0 0 0-.536.528c0 .291.24.528.537.528a.533.533 0 0 0 .536-.528.532.532 0 0 0-.536-.528zm2.236-.53a.619.619 0 0 0-.623.613c0 .339.28.613.623.613a.619.619 0 0 0 .624-.613.619.619 0 0 0-.624-.614zm2.57-.112c-.447 0-.809.356-.809.795s.362.797.809.797c.447 0 .809-.357.809-.797s-.362-.795-.809-.795zm2.622.61a.95.95 0 0 0-.956.94c0 .52.428.942.956.942a.949.949 0 0 0 .956-.942.949.949 0 0 0-.956-.94zM22.024 5c-.62 0-1.122.495-1.122 1.104s.503 1.105 1.122 1.105c.62 0 1.122-.495 1.122-1.105s-.502-1.104-1.122-1.104zm1.968 2.488c-.67 0-1.214.535-1.214 1.194 0 .66.543 1.195 1.214 1.195s1.214-.535 1.214-1.195-.543-1.194-1.214-1.194zm1.127 3.279c-.527 0-.954.42-.954.94s.427.939.954.939c.528 0 .955-.42.955-.94s-.427-.94-.955-.94zM30 13.502c0 .864-.711 1.564-1.59 1.564-.877 0-1.588-.7-1.588-1.564 0-.864.711-1.564 1.589-1.564s1.589.7 1.589 1.564z" fill="#fa6400" />
                        </svg>
                      </div>
                      <div className="select-none cursor-default flex shrink-0 items-center justify-center h-32">
                        <svg viewBox="0 0 135 40" className="h-16 w-auto">
                          <g fill="#6e77f6">
                            <rect x="0" y="32" width="22" height="4.5" rx="2.25" />
                            <g transform="translate(11, 14.5)">
                              <rect x="-2.25" y="-12" width="4.5" height="24" rx="2.25" />
                              <rect x="-2.25" y="-12" width="4.5" height="24" rx="2.25" transform="rotate(60)" />
                              <rect x="-2.25" y="-12" width="4.5" height="24" rx="2.25" transform="rotate(-60)" />
                            </g>
                          </g>
                          <text x="36" y="27" fontSize="26" fontWeight="900" letterSpacing="-0.04em" fontFamily="Inter, system-ui, -apple-system, sans-serif" fill="#000000">persona</text>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Bottom CTA Let's Connect */}
              <section className="bg-white py-20 text-[#190b35] text-center border-t border-[#190b35]/5">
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
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB CONTENT: LEADERSHIP */}
          {/* ========================================================= */}
          {activeTab === "leadership" && (
            <div className="container-px mx-auto max-w-7xl py-16 text-[#190b35]">
              {/* Featured CEO Spotlight */}
              <div className="mb-24">
                <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] items-center">
                  
                  {/* Left Column: Bob Frimet CAMS Photo Card */}
                  <motion.div 
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65 }}
                    className="group relative"
                  >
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
                          unoptimized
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
                    className="space-y-8 text-left"
                  >
                    <div>
                      <h2 className="heading-section">Decades of Payment Operations Leadership</h2>
                      <p className="mt-4 text-body text-base leading-7">
                        Bob Frimet, CAMS, is the CEO of BEST Financial Technologies. A certified compliance specialist since 2005, Bob has led transition architectures—transforming complex cash workflows and MSB/payment operations into robust, compliance-first digital payment networks. His leadership spans card program management, digital wallets, and secure payments infrastructure.
                      </p>
                    </div>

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

              {/* Operational Team Section */}
              <div className="border-t border-[#190b35]/[0.08] pt-16">
                <div className="text-center mb-12">
                  <h2 className="heading-section">Core Execution & Operations Team</h2>
                  <p className="mt-4 text-body max-w-2xl mx-auto">
                    Our operations, engineering, and compliance experts ensure smooth execution and integration across the BEST gateway.
                  </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
                  {leaders.map((leader) => (
                    <div
                      key={leader.name}
                      className="relative group rounded-[2rem] border border-violet/12 bg-white/60 p-8 shadow-[0_8px_30px_rgb(124,58,237,0.02)] backdrop-blur-sm transition-all duration-300 hover:border-violet/24 hover:bg-white hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(124,58,237,0.06)] flex flex-col items-center text-center"
                    >
                      <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-violet to-brand-600 p-[3px] shadow-soft transition-transform duration-300 group-hover:scale-105 select-none overflow-hidden shrink-0">
                        <div className="relative h-full w-full rounded-full overflow-hidden bg-white">
                          <Image
                            src={leader.avatar}
                            alt={leader.name}
                            fill
                            className="object-cover object-center"
                            sizes="96px"
                          />
                        </div>
                      </div>

                      <h3 className="mt-6 text-xl font-black text-[#190b35] transition-colors duration-300 group-hover:text-violet">
                        {leader.name}
                      </h3>
                      <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#3d3157]/60 leading-5">
                        {leader.role}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB CONTENT: TIMELINE */}
          {/* ========================================================= */}
          {activeTab === "timeline" && (
            <section id="timeline" className="py-20 text-[#190b35] sm:py-24 scroll-mt-20 overflow-hidden bg-soft">
              <div className="container-px mx-auto max-w-7xl relative">
                <div className="mx-auto max-w-3xl text-center mb-20 relative z-10">
                  <h2 className="heading-section">Our Journey of Payment Innovation</h2>
                  <p className="mt-4 text-body">
                    How four decades of payment software, processor leadership, and compliance engineering evolved into the modern BEST Financial Technologies ecosystem.
                  </p>
                </div>

                <InteractiveTimeline />
              </div>
            </section>
          )}

        </motion.div>
      </AnimatePresence>
    </>
  );
}

export default function OurStoryPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-soft animate-pulse flex items-center justify-center text-violet font-black">Loading team details...</div>}>
      <OurStoryPageContent />
    </Suspense>
  );
}
