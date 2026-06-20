"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  ArrowRight, 
  ShieldCheck, 
  Sparkles, 
  UserRoundCheck,
  Waypoints
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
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

// ── Timeline Scroll Component ──
function InteractiveTimeline() {
  const journeyMilestones = [
    {
      year: "1982",
      title: "Started in 1982",
      copy: "building personal computers for commercial customers.",
      color: "#3b82f6", // blue
      titleColor: "#38bdf8",
      glowColor: "rgba(59, 130, 246, 0.4)",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8">
          <rect x="2" y="3" width="16" height="11" rx="1" />
          <path d="M6 14v4M14 14v4M2 18h20" />
          <rect x="19" y="3" width="3" height="15" rx="0.5" />
          <circle cx="20.5" cy="5" r="0.5" fill="currentColor" />
          <circle cx="20.5" cy="7" r="0.5" fill="currentColor" />
          <path d="M5 21h10M6 21h1M9 21h1M12 21h1" />
        </svg>
      )
    },
    {
      year: "1988",
      title: "Pivoted to building software",
      copy: "to help Currency Exchanges manage their business, e.g. Check Cashing, Money Orders, etc. Installations peaked at around 400 and the business line continues to this day.",
      color: "#84cc16", // green/lime
      titleColor: "#a3e635",
      glowColor: "rgba(132, 204, 22, 0.4)",
      icon: (
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" className="h-9 w-9">
          <circle cx="50" cy="50" r="45" strokeWidth="2" strokeDasharray="3 3" />
          <text x="50" y="38" textAnchor="middle" fill="currentColor" fontSize="7" fontWeight="bold" fontFamily="sans-serif">CURRENCY</text>
          <text x="50" y="48" textAnchor="middle" fill="currentColor" fontSize="7" fontWeight="bold" fontFamily="sans-serif">EXCHANGE</text>
          <rect x="30" y="58" width="18" height="12" rx="1" strokeWidth="2" />
          <path d="M34 64h10" strokeWidth="1.5" />
          <circle cx="64" cy="64" r="8" strokeWidth="2" />
          <text x="64" y="67" textAnchor="middle" fill="currentColor" fontSize="9" fontWeight="bold" fontFamily="sans-serif">$</text>
        </svg>
      )
    },
    {
      year: "2013",
      title: "Merged with multiple business partners to form The Perfect Processor (aka TPP)",
      copy: "which focused on the Prepaid Card industry as Card Program Manager and Card Issuing Processor. 1 million cards have been issued since then.",
      color: "#0ea5e9", // light blue
      titleColor: "#38bdf8",
      glowColor: "rgba(14, 165, 233, 0.4)",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8">
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <line x1="2" y1="10" x2="22" y2="10" strokeWidth="2" />
          <rect x="5" y="14" width="3" height="2" />
          <rect x="10" y="14" width="4" height="2" />
        </svg>
      )
    },
    {
      year: "2016",
      title: "Created a new entity TandP LLC (dba Track-N-Pay)",
      copy: "to build innovative and unique payment solutions for high risk industries. At its peak, processed in excess of $10M per month.",
      color: "#a855f7", // purple
      titleColor: "#c084fc",
      glowColor: "rgba(168, 85, 247, 0.4)",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <rect x="9" y="11" width="6" height="5" rx="1" />
          <path d="M10.5 11V9.5a1.5 1.5 0 0 1 3 0V11" />
        </svg>
      )
    },
    {
      year: "2021",
      title: "Created a new entity Dub Hub LLC",
      copy: "to operate an ewallet payment solution for the skilled games industry.",
      color: "#0d9488", // teal
      titleColor: "#2dd4bf",
      glowColor: "rgba(13, 148, 136, 0.4)",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8">
          <path d="M19 7h-3V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2z" />
          <path d="M21 11.5H17a1.5 1.5 0 0 0 0 3h4" />
        </svg>
      )
    },
    {
      year: "2026",
      title: "A new direction",
      copy: "Continuing our mission to innovate, empower, and deliver payment solutions that drive success and create new possibilities.",
      color: "#3b82f6", // blue
      titleColor: "#93c5fd",
      glowColor: "rgba(59, 130, 246, 0.4)",
      icon: (
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4" className="h-9 w-9">
          <path d="M15 65h70" strokeLinecap="round" />
          <path d="M35 65a15 15 0 0 1 30 0" strokeLinecap="round" />
          <path d="M50 42v-8M36 50l-6-6M64 50l6-6M24 60h-6M76 60h6" strokeLinecap="round" />
          <path d="M48 65c-2 8-8 16-18 25M52 65c2 8 8 16 18 25" strokeLinecap="round" />
          <path d="M50 67v21" strokeDasharray="3 3" strokeLinecap="round" />
        </svg>
      )
    }
  ];

  return (
    <div className="relative overflow-hidden rounded-[2.5rem] bg-[#060a16] border border-white/5 p-8 sm:p-12 shadow-[0_24px_70px_rgba(0,0,0,0.6)]">
      {/* Background visual glows */}
      {/* Bottom-left blue sweep */}
      <div 
        className="absolute bottom-[-50px] left-[-50px] w-[350px] h-[150px] rounded-tr-[120px] border-t-2 border-r-2 pointer-events-none blur-[2px] rotate-[15deg] z-0"
        style={{
          borderColor: "rgba(59, 130, 246, 0.3)",
          boxShadow: "0 0 20px rgba(59, 130, 246, 0.4), inset 0 0 10px rgba(59, 130, 246, 0.1)"
        }}
      />
      <div className="absolute -bottom-16 -left-16 w-80 h-80 bg-blue-600/15 blur-[100px] rounded-full pointer-events-none z-0" />

      {/* Bottom-right green sweep */}
      <div 
        className="absolute bottom-[-50px] right-[-50px] w-[350px] h-[150px] rounded-tl-[120px] border-t-2 border-l-2 pointer-events-none blur-[2px] rotate-[-15deg] z-0"
        style={{
          borderColor: "rgba(132, 204, 22, 0.3)",
          boxShadow: "0 0 20px rgba(132, 204, 22, 0.4), inset 0 0 10px rgba(132, 204, 22, 0.1)"
        }}
      />
      <div className="absolute -bottom-16 -right-16 w-80 h-80 bg-emerald-500/15 blur-[100px] rounded-full pointer-events-none z-0" />
      
      <div className="absolute inset-0 bg-grid-fade opacity-[0.02] pointer-events-none z-0" />

      {/* Header section inside the box */}
      <div className="text-center relative z-10 mb-12">
        <div className="flex items-center justify-center gap-6">
          <span className="flex-1 max-w-[200px] h-[1.5px] bg-gradient-to-r from-transparent via-blue-500 to-cyan-400 opacity-80" />
          <h3 className="font-heading text-2xl sm:text-3xl font-black uppercase tracking-[0.25em] text-white">The Journey</h3>
          <span className="flex-1 max-w-[200px] h-[1.5px] bg-gradient-to-l from-transparent via-blue-500 to-cyan-400 opacity-80" />
        </div>
        <p className="mt-4 text-xs sm:text-sm font-semibold text-white/70">
          Decades of innovation. One mission: Building solutions that{" "}
          <span className="text-emerald-400 font-bold">power payments.</span>
        </p>
      </div>

      {/* Horizontal timeline viewport */}
      <div className="relative z-10 overflow-x-auto pb-4 scrollbar-none lg:overflow-x-visible">
        <div className="min-w-[950px] lg:min-w-0 lg:w-full relative px-4 py-8">
          
          {/* Path Line */}
          <div 
            className="absolute top-[76px] left-[2.5%] right-[2.5%] h-[1.5px] z-0"
            style={{
              background: "linear-gradient(to right, rgba(59, 130, 246, 0.3), rgba(34, 211, 238, 0.6), rgba(59, 130, 246, 0.3))",
              boxShadow: "0 0 8px rgba(34, 211, 238, 0.4)"
            }}
          >
            {/* Arrowhead */}
            <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent border-l-[6px] border-l-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.6)]" />
          </div>

          {/* Start Dot */}
          <div
            className="absolute top-[76px] -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-[#060a16] border-2 border-cyan-400 z-10 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
            style={{ left: "2.5%" }}
          />

          {/* Path Dots */}
          {[16.67, 33.33, 50, 66.67, 83.33].map((pct, idx) => (
            <div
              key={idx}
              className="absolute top-[76px] -translate-y-1/2 h-2 w-2 rounded-full bg-[#060a16] border border-cyan-400 z-10 shadow-[0_0_6px_rgba(34,211,238,0.6)]"
              style={{ left: `${pct}%` }}
            />
          ))}

          {/* Milestones Grid */}
          <div className="grid grid-cols-6 gap-4 relative z-20">
            {journeyMilestones.map((m, index) => (
              <div key={m.year} className="flex flex-col items-center text-center group">
                
                {/* Node Ring */}
                <div 
                  className="flex h-[88px] w-[88px] shrink-0 items-center justify-center rounded-full bg-[#060a16] border-2 transition-all duration-300 group-hover:scale-105 relative"
                  style={{
                    borderColor: m.color,
                    boxShadow: `0 0 16px ${m.glowColor}, inset 0 0 10px ${m.color}30`
                  }}
                >
                  {/* Inner border ring */}
                  <div 
                    className="absolute inset-[3px] rounded-full border opacity-50"
                    style={{ borderColor: m.color }}
                  />
                  <div className="text-white flex items-center justify-center relative z-10">
                    {m.icon}
                  </div>
                </div>

                {/* Text Block */}
                <div className="mt-5 space-y-2 flex flex-col items-center min-h-[150px] justify-start">
                  <span className="text-xl font-black tracking-tight" style={{ color: m.color }}>
                    {m.year}
                  </span>
                  <span className="text-[11px] font-black leading-snug px-1 text-center" style={{ color: m.titleColor }}>
                    {m.title}
                  </span>
                  <p className="text-[10px] leading-relaxed text-white/60 max-w-[155px] font-medium">
                    {m.copy}
                  </p>
                </div>

                {/* Underline Dash */}
                <span className="mt-5 h-[3px] w-8 rounded-full opacity-80" style={{ backgroundColor: m.color }} />

              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}

// ── Main Page Content ──
function OurStoryPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const tabContainerRef = useRef<HTMLDivElement>(null);

  const currentTabParam = searchParams.get("tab");
  const expectedTab: TabId =
    currentTabParam && TABS.some((t) => t.id === currentTabParam)
      ? (currentTabParam as TabId)
      : "story";

  const [activeTab, setActiveTab] = useState<TabId>(expectedTab);
  const [prevExpectedTab, setPrevExpectedTab] = useState<TabId>(expectedTab);

  if (expectedTab !== prevExpectedTab) {
    setPrevExpectedTab(expectedTab);
    setActiveTab(expectedTab);
  }

  useEffect(() => {
    if (currentTabParam && tabContainerRef.current) {
      const timer = setTimeout(() => {
        const element = tabContainerRef.current;
        if (!element) return;
        const rect = element.getBoundingClientRect();
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const targetY = rect.top + scrollTop - 80; // Offset by 80px for the sticky header
        window.scrollTo({
          top: targetY,
          behavior: "smooth"
        });
      }, 450);
      return () => clearTimeout(timer);
    }
  }, [activeTab, currentTabParam]);

  const handleTabChange = (tab: TabId) => {
    setActiveTab(tab);
    const params = new URLSearchParams(window.location.search);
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

        <div className="container-px nav-clearance relative z-10 mx-auto max-w-4xl text-center flex flex-col items-center justify-center">
          <div className="space-y-6 max-w-3xl">

            <h1 className="heading-hero text-[#190b35] leading-[0.9] tracking-tighter">
              Our Story
            </h1>
            <h2 className="text-2xl sm:text-3xl font-black text-violet leading-tight">
              Modernizing traditional processing in a digital economy.
            </h2>
            <p className="text-body text-pretty font-semibold text-[#190b35]/85 mx-auto">
              BEST Financial Technologies, a Division of BEST, is a fintech innovator focused on bridging the gap between cash and digital payments. With long-standing expertise in payments, compliance, financial access, and money service businesses, the company designs and deploys secure solutions that help businesses accept, convert, and manage cash in a digital economy.
            </p>
            <div className="pt-4 flex justify-center">
              <Link href="/contact" className={twMerge(premiumButtonLayout, premiumButtonSizes.sm)}>
                Let&apos;s Connect <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Sticky Tab Switched Navigation ── */}
      <div ref={tabContainerRef} className="sticky top-20 z-40 w-full bg-white/70 backdrop-blur-xl border-b border-violet/10 py-4 shadow-sm shadow-violet/5">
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



              {/* Built for Real-World Transactions Section */}
              <section className="py-20 bg-surface border-t border-b border-violet/10">
                <div className="container-px mx-auto max-w-7xl">
                  <div className="grid gap-12 lg:grid-cols-2 items-center">
                    <div>
                      <h2 className="text-3xl sm:text-4xl font-black mt-2 leading-tight">Built For Real-World of Payments</h2>
                      <p className="mt-4 text-body text-base leading-relaxed text-[#3d3157]/80">
                        BEST’s financial technology is specifically engineered to support high-volume, high-demand environments, from instant-issue virtual card programs to physical programs issued at a kiosk or over the counter. Our technology operates under peak loads.
                      </p>
                      <p className="mt-4 text-body text-base leading-relaxed text-[#3d3157]/80">
                        Our platforms can support thousands of locations and tens of thousands of transactions with ease. We are PCI Level 4 certified and meet the most stringent requirements of both our financial institutions and Mastercard. Our donation platforms and E-Wallets comply with regulatory requirements and provide for Enterprise-Scale Transaction Processing.
                      </p>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="bg-white border border-violet/10 p-6 rounded-2xl shadow-sm">
                        <span className="text-2xl font-black text-violet block">98%</span>
                        <span className="text-xs font-black text-[#190b35] block mt-1 uppercase tracking-wider">Uptime Reliability</span>
                        <p className="text-[11px] text-[#3d3157]/70 mt-2">Engineered with redundant transaction nodes for continuous operations in high-traffic areas.</p>
                      </div>
                      <div className="bg-white border border-violet/10 p-6 rounded-2xl shadow-sm">
                        <span className="text-2xl font-black text-violet block">Instant</span>
                        <span className="text-xs font-black text-[#190b35] block mt-1 uppercase tracking-wider">Conversion Speed</span>
                        <p className="text-[11px] text-[#3d3157]/70 mt-2">Transactions process in real time, regardless of whether it is card issuance or platform-centric.</p>
                      </div>
                      <div className="bg-white border border-violet/10 p-6 rounded-2xl shadow-sm">
                        <span className="text-2xl font-black text-violet block">Regulatory</span>
                        <span className="text-xs font-black text-[#190b35] block mt-1 uppercase tracking-wider">Certification Standards</span>
                        <p className="text-[11px] text-[#3d3157]/70 mt-2">PCI Level 4 and SOC2 compliance certified with constant testing processes in place to meet and exceed program standards.</p>
                      </div>
                      <div className="bg-white border border-violet/10 p-6 rounded-2xl shadow-sm">
                        <span className="text-2xl font-black text-violet block">Seamless</span>
                        <span className="text-xs font-black text-[#190b35] block mt-1 uppercase tracking-wider">Comprehensive Integrations</span>
                        <p className="text-[11px] text-[#3d3157]/70 mt-2">Backed by proven industry expertise, we deliver integrated solutions designed for seamless implementation, intuitive usability, and reliable support throughout every stage of your project.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Some of Our Partners Section */}
              <section className="bg-white py-16 text-[#190b35]">
                <div className="container-px mx-auto max-w-7xl">
                  <div className="text-center mb-12">
                    <h2 className="heading-section">Who We Partner With</h2>
                    <p className="mt-4 text-body max-w-2xl mx-auto">
                      We integrate directly with industry-leading payment rails, compliance systems, core processors, and banking networks.
                    </p>
                  </div>
                  
                  <div className="flex flex-col items-center justify-center gap-y-8 mt-12">
                    {/* First Row: FIS, Plaid, Mastercard */}
                    <div className="flex flex-row flex-wrap items-center justify-center gap-x-16 gap-y-8">
                      <div className="select-none cursor-default flex shrink-0 items-center justify-center h-32 relative w-48">
                        <Image 
                          src="/brand/fis_official.svg" 
                          alt="FIS" 
                          fill 
                          className="object-contain" 
                        />
                      </div>
                      <div className="select-none cursor-default flex shrink-0 items-center justify-center h-32 relative w-48">
                        <Image 
                          src="/brand/plaid_official.svg" 
                          alt="Plaid" 
                          fill 
                          className="object-contain" 
                        />
                      </div>
                      <div className="select-none cursor-default flex shrink-0 items-center justify-center h-32 relative w-36">
                        <Image 
                          src="/brand/mastercard_official.svg" 
                          alt="Mastercard" 
                          fill 
                          className="object-contain" 
                        />
                      </div>
                    </div>

                    {/* Second Row: Thomson Reuters, Persona */}
                    <div className="flex flex-row flex-wrap items-center justify-center gap-x-16 gap-y-8">
                      <div className="select-none cursor-default flex shrink-0 items-center justify-center h-32 relative w-64">
                        <Image 
                          src="/brand/thomsonreuters_official.svg" 
                          alt="Thomson Reuters" 
                          fill 
                          className="object-contain" 
                        />
                      </div>
                      <div className="select-none cursor-default flex shrink-0 items-center justify-center h-32 relative w-44">
                        <Image 
                          src="/brand/persona_official.png" 
                          alt="Persona" 
                          fill 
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
                  <h2 className="heading-section">Ready to Launch a Robust Card Program, E-Wallet, or Platform?</h2>
                  <p className="mt-4 text-body max-w-2xl mx-auto">
                    Contact us today and experience the value that proven industry expertise and personalized service bring to every project.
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
                      <div className="mt-4 space-y-4 text-body text-base leading-7 text-[#3d3157]/80">
                        <p>
                          Robert &ldquo;Bob&rdquo; Frimet is a recognized leader in financial solutions, with a career dedicated to expanding financial access and advancing secure transaction technology.
                        </p>
                        <p>
                          Over the past three decades, Bob has built, owned, and operated more than 100 financial service centers nationwide. His hands-on experience spans consumer financial access products, check cashing, money remittance, prepaid card programs, and other innovative financial solutions.
                        </p>
                        <p>
                          Known for his forward-thinking approach to technology, Bob has designed and deployed integrated kiosk platforms that bring branch-based financial services traditionally—including check cashing, bill payment, and prepaid card issuance—into convenient self-service environments.
                        </p>
                        <p>
                          Following COVID-19, Bob spearheaded the development of an innovative cash-in/prepaid debit-card-out kiosk solution designed to reduce physical cash handling, combat fraud, minimize theft, and mitigate operational risk for venue operators.
                        </p>
                        <p>
                          Today, the platform is widely deployed across major hospitality, entertainment, and sports venues nationwide, helping operators deliver safer, more efficient, and more secure transaction experiences.
                        </p>
                        <p>
                          Building on this success, Bob acquired BEST, a multifaceted fintech company that provides card programs, digital wallet solutions, donation platforms, and payment technologies, continuing to expand access to modern financial services.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-[1.5rem] bg-violet/5 border border-violet/14 p-6">
                      <p className="text-sm font-semibold italic text-violet leading-7">
                        &ldquo;Compliance-minded architecture is not a constraint on growth; it is the foundation that enables financial technology products to scale sustainably across markets.&rdquo;
                      </p>
                      <p className="mt-3 text-xs font-black uppercase tracking-wider text-[#190b35]">— Bob Frimet, CEO</p>
                    </div>
                  </motion.div>

                </div>
              </div>

              {/* Executive Team Section */}
              <div className="border-t border-[#190b35]/[0.08] pt-16">
                <div className="text-center mb-12">
                  <h2 className="heading-section">Executive Leadership Team</h2>
                  <p className="mt-4 text-body max-w-2xl mx-auto">
                    Our executive leadership team ensures smooth execution, compliance management, and technological innovation across the BEST gateway.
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
                  <h2 className="heading-section">Ready to Launch a Robust Card Program, E-Wallet, or Platform?</h2>
                  <p className="mt-4 text-body max-w-2xl mx-auto">
                    Contact us today and experience the value that proven industry expertise and personalized service bring to every project.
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
                  How BEST Financial Technologies has evolved over four decades to bridge traditional processing and compliant digital payment networks.
                </p>
              </div>

              <InteractiveTimeline />

              {/* Bottom CTA */}
              <section className="bg-white py-20 text-[#190b35] text-center border-t border-[#190b35]/5 mt-20">
                <div className="container-px mx-auto max-w-4xl">
                  <h2 className="heading-section">Ready to Launch a Robust Card Program, E-Wallet, or Platform?</h2>
                  <p className="mt-4 text-body max-w-2xl mx-auto">
                    Contact us today and experience the value that proven industry expertise and personalized service bring to every project.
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
