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
  Waypoints,
  Store,
  RefreshCw
} from "lucide-react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import Image from "next/image";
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
    subtitle: "40+ Year Foundation",
    copy: "Began assembling personal computer systems and hardware networks for commercial operators, laying the technical foundation for financial platforms.",
    icon: Cpu,
    accent: "from-brand-700 to-violet"
  },
  {
    year: "1988",
    title: "Money Services Business Software",
    subtitle: "Financial Access Software",
    copy: "Designed and launched custom database platforms for currency exchanges and MSBs to manage check cashing, money orders, and remittance operations.",
    icon: Store,
    accent: "from-violet to-plasma"
  },
  {
    year: "2013",
    title: "TPP Card Program Management",
    subtitle: "Prepaid debit & card programs",
    copy: "Co-founded The Perfect Processor (TPP), serving as program manager and processor issuing over 1,000,000 physical and virtual prepaid debit cards.",
    icon: CreditCard,
    accent: "from-plasma to-brand-600"
  },
  {
    year: "2016",
    title: "Cash-to-Digital Kiosk Platforms",
    subtitle: "Kiosk-based platforms",
    copy: "Developed state-of-the-art cash-to-digital hardware kiosk software, enabling seamless cash conversion in high-volume hospitality venues.",
    icon: Layers,
    accent: "from-brand-600 to-aqua"
  },
  {
    year: "2021",
    title: "Real-World Venue Deployments",
    subtitle: "Hospitality & sports venues",
    copy: "Deployed unified cash-to-prepaid card kiosk networks in major stadiums, arenas, and theme parks to eliminate physical cash handling risks.",
    icon: ShieldCheck,
    accent: "from-aqua to-brand-700"
  },
  {
    year: "2026",
    title: "BEST Financial Technologies",
    subtitle: "Unified Payment Infrastructure",
    copy: "Rebranded and consolidated our decades of experience in card programs, digital e-wallets, POS software, and compliance networks under a single fintech gateway.",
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
  
  // Local state for active tab to guarantee instant client-side rendering
  const [activeTab, setActiveTab] = useState<TabId>("story");

  // Sync tab state with URL search parameters on mount/change
  useEffect(() => {
    const tabParam = searchParams.get("tab");
    if (tabParam && TABS.some(t => t.id === tabParam)) {
      setActiveTab(tabParam as TabId);
    } else {
      setActiveTab("story");
    }
  }, [searchParams]);

  const handleTabChange = (tab: TabId) => {
    setActiveTab(tab);
    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", tab);
    router.replace(`/our-story?${params.toString()}`, { scroll: false });
  };

  return (
    <>
      {/* ── Premium Hero Section ── */}
      <section className="hero-surface relative overflow-hidden py-24 sm:py-32 text-[#190b35]">
        {/* Background Visual Glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-violet/8 via-[#ab7bfd]/5 to-plasma/8 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute inset-0 bg-grid-fade opacity-30 pointer-events-none" />

        <div className="container-px nav-clearance relative z-10 mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] items-center">
            <div className="space-y-6">

              <h1 className="heading-hero text-[#190b35] leading-[0.9] tracking-tighter">
                Our Story
              </h1>
              <h2 className="text-2xl sm:text-3xl font-black text-violet leading-tight">
                Modernizing how cash moves in a digital economy.
              </h2>
              <p className="text-body max-w-2xl text-pretty font-semibold text-[#190b35]/85">
                BEST Financial Technologies LLC, formerly BEST, is a fintech innovator focused on bridging the gap between cash and digital financial ecosystems. With decades of experience in payments, compliance, financial access, and money services, the company designs and deploys secure solutions that help businesses accept, convert, and manage cash in a digital economy.
              </p>
              <div className="pt-4">
                <Link href="/contact" className={twMerge(premiumButtonLayout, premiumButtonSizes.sm)}>
                  Let&apos;s Connect <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Side Visual Component */}
            <div className="relative group">
              <div className="absolute -inset-4 rounded-[2.5rem] bg-violet/10 blur-3xl opacity-60" />
              <div className="relative overflow-hidden rounded-[2rem] border border-violet/14 bg-white p-6 shadow-xl">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-violet/10 bg-soft-muted">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#190b35] to-[#3d3157] flex flex-col justify-between p-6 overflow-hidden">
                    {/* Grid Overlay */}
                    <div className="absolute inset-0 bg-grid-fade opacity-10" />
                    
                    {/* Animated Floating Glows */}
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1], x: [0, 20, 0], y: [0, -20, 0] }}
                      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-violet/20 blur-2xl" 
                    />
                    <motion.div 
                      animate={{ scale: [1, 1.3, 1], x: [0, -30, 0], y: [0, 30, 0] }}
                      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                      className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-plasma/20 blur-2xl" 
                    />

                    <div className="flex justify-between items-start z-10">
                      <div className="h-10 w-10">
                        <Image src="/brand/best-logo-mark.png" alt="BEST" width={40} height={40} className="object-contain invert brightness-200" />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-violet bg-violet/10 border border-violet/20 px-2 py-0.5 rounded">
                        EST. 1982
                      </span>
                    </div>

                    {/* Cash-to-Digital Flow Visual */}
                    <div className="my-auto flex items-center justify-between px-8 relative z-10">
                      <div className="flex flex-col items-center gap-2">
                        <span className="h-10 w-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white font-bold">
                          $
                        </span>
                        <span className="text-[8px] font-black text-white/60 uppercase tracking-widest">Cash</span>
                      </div>

                      <div className="flex-1 mx-4 relative h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <motion.div 
                          animate={{ x: ["-100%", "100%"] }}
                          transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                          className="absolute inset-y-0 w-12 bg-gradient-to-r from-transparent via-violet to-transparent"
                        />
                      </div>

                      <div className="flex flex-col items-center gap-2">
                        <span className="h-10 w-10 rounded-full bg-violet/20 backdrop-blur-md border border-violet/40 flex items-center justify-center text-violet-300">
                          <CreditCard className="h-4 w-4" />
                        </span>
                        <span className="text-[8px] font-black text-white/60 uppercase tracking-widest">Digital</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-end z-10">
                      <div>
                        <span className="block text-[8px] font-bold text-white/40 uppercase tracking-wider">Gateway Platform</span>
                        <span className="block text-xs font-black text-white mt-0.5">BEST FinTech Solutions</span>
                      </div>
                      <div className="flex gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#10b981]" />
                        <span className="h-2 w-2 rounded-full bg-violet" />
                        <span className="h-2 w-2 rounded-full bg-plasma" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Sticky Tab Switched Navigation ── */}
      <div className="sticky top-20 z-40 w-full bg-white/70 backdrop-blur-xl border-b border-violet/10 py-4 shadow-sm shadow-violet/5">
        <div className="container-px mx-auto max-w-7xl">
          <div className="flex overflow-x-auto gap-1.5 p-1 bg-[#190b35]/[0.03] border border-violet/10 rounded-full justify-start md:justify-center scrollbar-none w-fit mx-auto">
            {TABS.map((tab) => {
              const TabIcon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={twMerge(
                    "relative flex items-center gap-2.5 px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 outline-none whitespace-nowrap select-none",
                    isActive 
                      ? "text-white" 
                      : "text-[#3d3157]/65 hover:text-violet hover:bg-violet/[0.04]"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeStoryTabPill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-violet via-[#ab7bfd] to-plasma shadow-[0_6px_20px_rgba(155,92,255,0.35)]"
                      transition={{ type: "spring", stiffness: 350, damping: 28 }}
                    />
                  )}
                  <motion.span
                    animate={isActive ? { scale: [1, 1.15, 1], rotate: [0, -6, 6, 0] } : { scale: 1, rotate: 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="relative z-10 flex items-center justify-center"
                  >
                    <TabIcon className="h-4 w-4" />
                  </motion.span>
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
              {/* Mission statement section */}
              <section className="py-20 bg-[#190b35] text-white overflow-hidden relative">
                <div className="absolute inset-0 bg-grid-fade opacity-[0.03] pointer-events-none" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet/10 rounded-full blur-[120px] pointer-events-none" />
                <div className="container-px mx-auto max-w-5xl text-center relative z-10 space-y-6">

                  <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-snug max-w-3xl mx-auto text-balance text-white">
                    &ldquo;Our mission is to modernize how cash moves in a digital economy — securely, efficiently, and at scale.&rdquo;
                  </h3>
                  <div className="w-12 h-[3px] bg-gradient-to-r from-violet to-plasma mx-auto rounded-full" />
                  <p className="text-sm font-bold uppercase tracking-widest text-[#cfc4e6] animate-pulse">
                    &ldquo;We don’t just adapt to the future of payments — we help define it.&rdquo;
                  </p>
                </div>
              </section>

              {/* What We Do Section */}
              <section className="bg-white py-20 text-[#190b35]">
                <div className="container-px mx-auto max-w-7xl">
                  <div className="text-center max-w-3xl mx-auto mb-16">

                    <h2 className="heading-section mt-2">What We Do</h2>
                    <p className="mt-4 text-body">
                      We design and deploy secure, compliant solutions that bridge the gap between cash processing and digital payment rails.
                    </p>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {[
                      {
                        title: "Cash-to-Digital Conversion Technologies",
                        copy: "State-of-the-art kiosk technologies designed to convert physical cash into digital prepaid debit accounts instantly, streamlining checkouts and reducing physical cash handling risks.",
                        icon: RefreshCw,
                        color: "bg-violet/10 text-violet"
                      },
                      {
                        title: "Prepaid & Card Program Management",
                        copy: "End-to-end card program management tailored to specialized operations, providing custom physical, virtual, single-load, and reloadable prepaid debit card solutions.",
                        icon: CreditCard,
                        color: "bg-plasma/10 text-plasma"
                      },
                      {
                        title: "POS Systems for Specialized Industries",
                        copy: "Point-of-sale reporting architectures and cash-reconciliation pipelines built specifically for high-throughput venues, dispensaries, convenience stores, and specialized retail setups.",
                        icon: Store,
                        color: "bg-indigo-500/10 text-indigo-600"
                      },
                      {
                        title: "Payment Infrastructure & Integrations",
                        copy: "Robust API-driven payment integration channels connecting physical checkouts, legacy cash software, and bank core ledgers to major processing networks.",
                        icon: Layers,
                        color: "bg-cyan-500/10 text-cyan-600"
                      },
                      {
                        title: "Compliance-Focused Financial Solutions",
                        copy: "CAMS-compliant financial framework featuring automated Currency Transaction Reporting (CTR) filing, BSA compliance monitoring, and real-time risk indicator auditing.",
                        icon: ShieldCheck,
                        color: "bg-[#4bcd3e]/10 text-[#4bcd3e]"
                      }
                    ].map((card) => {
                      const CardIcon = card.icon;
                      return (
                        <div
                          key={card.title}
                          className="group rounded-[2rem] border border-violet/12 bg-surface p-8 shadow-sm hover:shadow-md hover:border-violet/24 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between min-h-[280px]"
                        >
                          <div className="space-y-4">
                            <span className={twMerge("flex h-12 w-12 items-center justify-center rounded-2xl shadow-inner", card.color)}>
                              <CardIcon className="h-6 w-6" />
                            </span>
                            <h4 className="text-lg font-black text-[#190b35]">{card.title}</h4>
                            <p className="text-xs leading-6 text-[#3d3157]/75">{card.copy}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>

              {/* Built for Real-World Transactions Section */}
              <section className="py-20 bg-surface border-t border-b border-violet/10">
                <div className="container-px mx-auto max-w-7xl">
                  <div className="grid gap-12 lg:grid-cols-2 items-center">
                    <div>

                      <h2 className="text-3xl sm:text-4xl font-black mt-2 leading-tight">Built for Real-World Transactions</h2>
                      <p className="mt-4 text-body text-base leading-relaxed text-[#3d3157]/80">
                        BEST’s financial technology is specifically engineered to support high-volume, high-demand environments. From major sports stadiums and large entertainment venues to high-throughput hospitality hubs, our technology operates under peak loads.
                      </p>
                      <p className="mt-4 text-body text-base leading-relaxed text-[#3d3157]/80">
                        Where reliability, data security, fast checkout speed, and seamless user experiences are critical to daily operations, BEST delivers absolute uptime and transaction integrity.
                      </p>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="bg-white border border-violet/10 p-6 rounded-2xl shadow-sm">
                        <span className="text-2xl font-black text-violet block">100%</span>
                        <span className="text-xs font-black text-[#190b35] block mt-1 uppercase tracking-wider">Uptime Reliability</span>
                        <p className="text-[11px] text-[#3d3157]/70 mt-2">Engineered with redundant transaction nodes for continuous operations in high-traffic areas.</p>
                      </div>
                      <div className="bg-white border border-violet/10 p-6 rounded-2xl shadow-sm">
                        <span className="text-2xl font-black text-violet block">Instant</span>
                        <span className="text-xs font-black text-[#190b35] block mt-1 uppercase tracking-wider">Conversion Speed</span>
                        <p className="text-[11px] text-[#3d3157]/70 mt-2">Cash-to-card processing completes in seconds, preventing bottlenecks at checkout counters.</p>
                      </div>
                      <div className="bg-white border border-violet/10 p-6 rounded-2xl shadow-sm">
                        <span className="text-2xl font-black text-violet block">CAMS</span>
                        <span className="text-xs font-black text-[#190b35] block mt-1 uppercase tracking-wider">Security Standards</span>
                        <p className="text-[11px] text-[#3d3157]/70 mt-2">Regulatory-first security guardrails protecting user balances and transaction data.</p>
                      </div>
                      <div className="bg-white border border-violet/10 p-6 rounded-2xl shadow-sm">
                        <span className="text-2xl font-black text-violet block">Seamless</span>
                        <span className="text-xs font-black text-[#190b35] block mt-1 uppercase tracking-wider">Venue Integration</span>
                        <p className="text-[11px] text-[#3d3157]/70 mt-2">Direct POS connectivity allowing immediate acceptance of virtual and physical cards.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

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
                      <div className="select-none cursor-default flex shrink-0 items-center justify-center h-32 w-48">
                        <Image 
                          src="/brand/fis_official.svg" 
                          alt="FIS" 
                          width={192}
                          height={128}
                          className="object-contain" 
                        />
                      </div>
                      <div className="select-none cursor-default flex shrink-0 items-center justify-center h-32 w-48">
                        <Image 
                          src="/brand/plaid_official.svg" 
                          alt="Plaid" 
                          width={192}
                          height={128}
                          className="object-contain" 
                        />
                      </div>
                      <div className="select-none cursor-default flex shrink-0 items-center justify-center h-32 w-36">
                        <Image 
                          src="/brand/mastercard_official.svg" 
                          alt="Mastercard" 
                          width={144}
                          height={128}
                          className="object-contain" 
                        />
                      </div>
                    </div>

                    {/* Second Row: Thomson Reuters, Persona */}
                    <div className="flex flex-row flex-wrap items-center justify-center gap-x-16 gap-y-8">
                      <div className="select-none cursor-default flex shrink-0 items-center justify-center h-32 w-64">
                        <Image 
                          src="/brand/thomsonreuters_official.svg" 
                          alt="Thomson Reuters" 
                          width={256}
                          height={128}
                          className="object-contain" 
                        />
                      </div>
                      <div className="select-none cursor-default flex shrink-0 items-center justify-center h-32 w-44">
                        <Image 
                          src="/brand/persona_official.png" 
                          alt="Persona" 
                          width={176}
                          height={128}
                          className="object-contain" 
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Bottom CTA */}
              <section className="bg-white py-20 text-[#190b35] text-center border-t border-[#190b35]/5">
                <div className="container-px mx-auto max-w-4xl">
                  <h2 className="heading-section">Ready to modernize your payment infrastructure?</h2>
                  <p className="mt-4 text-body max-w-2xl mx-auto">
                    Consolidate your card programs, donation gateways, customer wallets, and POS reconciliation grids under a single, compliance-first, highly robust ecosystem.
                  </p>
                  <div className="mt-8 flex justify-center">
                    <Link href="/contact" className={twMerge(premiumButtonLayout, premiumButtonSizes.sm)}>
                      Contact Us <ArrowRight className="h-4 w-4" />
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
              {/* Featured CEO Spotlight - Leading the Vision */}
              <div className="mb-24">
                <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] items-center">
                  
                  {/* Left Column: Bob Frimet Photo Card */}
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
                          alt="Robert 'Bob' Frimet"
                          fill
                          sizes="(max-w-md) 100vw, 400px"
                          className="object-cover transition-transform duration-500 group-hover:scale-102"
                          priority
                          unoptimized
                        />
                      </div>
                      <div className="mt-5 text-center sm:text-left">
                        <h3 className="text-2xl font-black">Robert &ldquo;Bob&rdquo; Frimet</h3>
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
                    className="space-y-6 text-left"
                  >
                    <div>

                      <h2 className="heading-section mt-2">Leading the Vision</h2>
                      <h3 className="text-xl sm:text-2xl font-black text-violet mt-1">Robert &ldquo;Bob&rdquo; Frimet, CEO of BEST Financial Technologies</h3>
                      <p className="mt-4 text-body text-base leading-7">
                        Robert &ldquo;Bob&rdquo; Frimet is a recognized leader in cash-to-digital financial solutions, with a career dedicated to expanding financial access and deploying secure transaction technology.
                      </p>
                      <p className="mt-4 text-body text-base leading-7">
                        Over the past three decades, Bob has built, owned, and operated more than 100 financial service locations nationwide. His extensive operational experience spans providing critical consumer financial access products, including check cashing and money remittance networks.
                      </p>
                      <p className="mt-4 text-body text-base leading-7">
                        Known for forward-thinking technology innovation, Bob designed and deployed integrated kiosk platforms combining check cashing, utility bill pay, cryptocurrency transactions, and prepaid card programs. Following COVID-19, he led the creation of an innovative cash-to-prepaid debit card kiosk model designed to reduce physical cash handling, combat fraud, minimize theft, and optimize operational risk for venue operators. This platform is now widely deployed in major hospitality, entertainment, and sports venues across the nation.
                      </p>
                    </div>

                    <div className="rounded-[1.5rem] bg-violet/5 border border-violet/14 p-6">
                      <p className="text-sm font-semibold italic text-violet leading-7">
                        &ldquo;A compliance-minded architecture is not a barrier to growth—it is the very infrastructure that allows a financial technology product to scale sustainably in any marketplace.&rdquo;
                      </p>
                      <p className="mt-3 text-xs font-black uppercase tracking-wider text-[#190b35]">— Bob Frimet, CEO</p>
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
                      <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-violet/14 bg-soft-muted text-violet overflow-hidden shadow-inner">
                        <Image
                          src={leader.avatar}
                          alt={leader.name}
                          fill
                          sizes="96px"
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                      <div className="mt-5">
                        <h4 className="text-lg font-black">{leader.name}</h4>
                        <p className="text-xs text-violet font-semibold mt-0.5">{leader.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom CTA */}
              <section className="bg-white py-20 text-[#190b35] text-center border-t border-[#190b35]/5 mt-20">
                <div className="container-px mx-auto max-w-4xl">
                  <h2 className="heading-section">Ready to modernize your payment infrastructure?</h2>
                  <p className="mt-4 text-body max-w-2xl mx-auto">
                    Consolidate your card programs, donation gateways, customer wallets, and POS reconciliation grids under a single, compliance-first, highly robust ecosystem.
                  </p>
                  <div className="mt-8 flex justify-center">
                    <Link href="/contact" className={twMerge(premiumButtonLayout, premiumButtonSizes.sm)}>
                      Contact Us <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB CONTENT: TIMELINE */}
          {/* ========================================================= */}
          {activeTab === "timeline" && (
            <div className="container-px mx-auto max-w-7xl py-16 text-[#190b35]">
              <div className="text-center max-w-3xl mx-auto mb-16">

                <h2 className="heading-section mt-2">40+ Years of Financial Innovation</h2>
                <p className="mt-4 text-body">
                  How BEST Financial Technologies has evolved over four decades to bridge traditional cash processing and compliant digital payment networks.
                </p>
              </div>

              <InteractiveTimeline />

              {/* Bottom CTA */}
              <section className="bg-white py-20 text-[#190b35] text-center border-t border-[#190b35]/5 mt-20">
                <div className="container-px mx-auto max-w-4xl">
                  <h2 className="heading-section">Ready to modernize your payment infrastructure?</h2>
                  <p className="mt-4 text-body max-w-2xl mx-auto">
                    Consolidate your card programs, donation gateways, customer wallets, and POS reconciliation grids under a single, compliance-first, highly robust ecosystem.
                  </p>
                  <div className="mt-8 flex justify-center">
                    <Link href="/contact" className={twMerge(premiumButtonLayout, premiumButtonSizes.sm)}>
                      Contact Us <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </section>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </>
  );
}

export default function OurStoryPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-violet/20 border-t-violet" />
      </div>
    }>
      <OurStoryPageContent />
    </Suspense>
  );
}
