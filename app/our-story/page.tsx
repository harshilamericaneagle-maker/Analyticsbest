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
  description: string;
  bullets: string[];
};

const leaders: Leader[] = [
  {
    initials: "JW",
    name: "John Wong",
    role: "Director of Operations",
    avatar: "/images/best/avatar-john.png?v=3",
    description: "Programs & Operations",
    bullets: [
      "Product & Operations Executive with 11 years experience",
      "Expert in Product Strategy, Payments & Digital Transformation",
      "Specialist in Payment Processing, Operations & Customer Success",
      "MBA from Northwestern Kellogg | Cornell Engineering Graduate"
    ]
  },
  {
    initials: "SR",
    name: "Shreya Raval",
    role: "Senior Project Manager",
    avatar: "/images/best/avatar-shreya.png?v=4",
    description: "Product & Delivery",
    bullets: [
      "Senior Project Manager with 10+ Years in Payment Technology",
      "Payment Network & API Integrations Specialization",
      "Expert in Prepaid Card Programs and Payment Processing",
      "Drives Cross-Functional Teams from Design to Production",
      "Specialist in Quality Assurance, Testing & Regulatory Coordination"
    ]
  },
  {
    initials: "JK",
    name: "Joel Kosloski, CAMS",
    role: "Compliance Advisor",
    avatar: "/images/best/avatar-joel.png?v=3",
    description: "Security & Technology",
    bullets: [
      "Technology Executive with 25+ Years in Global Financial Services",
      "Former CIO, CTO & CISO for Leading Payments and Digital Asset Firms",
      "Expert in Cybersecurity, Governance & Enterprise Risk",
      "Specialist in Cloud, AI, Platform Modernization & Compliance"
    ]
  },
  {
    initials: "LH",
    name: "Luzelena Hinacapie",
    role: "Business Development Lead",
    avatar: "/images/best/avatar-luzelena.png?v=3",
    description: "Business Development",
    bullets: [
      "30+ Years of Executive Leadership in FinTech",
      "Customer Acquisition & Retention",
      "Business Development Leader",
      "International FinTech with Emphasis in Latin America",
      "Relationship-Driven Executive"
    ]
  }
];

// ── Leader Card Flip Component ──
function LeaderCard({ leader }: { leader: Leader }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="w-full h-[390px] perspective-1000 cursor-pointer select-none transition-all duration-300 hover:scale-[1.02]"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div
        className={twMerge(
          "relative w-full h-full duration-700 preserve-3d transition-transform",
          isFlipped ? "rotate-y-180" : ""
        )}
      >
        {/* Front Side */}
        <div className="absolute inset-0 w-full h-full backface-hidden rounded-[2rem] border border-violet/12 bg-white/70 p-6 shadow-[0_8px_30px_rgb(124,58,237,0.02)] backdrop-blur-sm flex flex-col items-center justify-between overflow-hidden">
          {/* Card Shine Overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-violet/[0.02] to-plasma/[0.02] pointer-events-none" />
          
          <div className="relative w-36 h-36 overflow-hidden rounded-full border-2 border-violet/14 bg-violet/5 flex-shrink-0 mt-2 shadow-sm flex items-center justify-center">
            {!imgError ? (
              <Image
                src={leader.avatar}
                alt={leader.name}
                width={144}
                height={144}
                onError={() => setImgError(true)}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                unoptimized
                priority
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-violet to-purple-700 text-white text-2xl font-black">
                {leader.initials}
              </div>
            )}
          </div>
          
          <div className="mt-4 flex-grow flex flex-col justify-center text-center">
            <h4 className="text-lg font-black text-[#190b35] leading-tight">{leader.name}</h4>
            <p className="text-xs text-violet font-black uppercase tracking-wider mt-1.5">{leader.role}</p>
          </div>
          
          <div className="mt-2 text-[10px] font-black uppercase tracking-widest text-[#3d3157]/40 flex items-center gap-1.5 shrink-0">
            <span>Tap for Info</span>
            <span className="w-1.5 h-1.5 rounded-full bg-violet animate-pulse" />
          </div>
        </div>

        {/* Back Side */}
        <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 rounded-[2rem] border border-violet/20 bg-gradient-to-br from-[#190b35] to-[#2c1555] p-6 shadow-2xl flex flex-col justify-between overflow-hidden text-white text-left">
          {/* Decorative glowing background elements */}
          <div className="absolute -top-10 -right-10 w-28 h-28 bg-plasma/10 rounded-full blur-xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-28 h-28 bg-violet/10 rounded-full blur-xl pointer-events-none" />
          
          <div className="flex flex-col h-full justify-between">
            <div className="shrink-0 pb-3 border-b border-white/10">
              <h4 className="text-base font-black text-white">{leader.name}</h4>
              <p className="text-[11px] text-plasma font-semibold mt-0.5 uppercase tracking-wider">{leader.role}</p>
            </div>
            
            <div className="flex-grow flex items-center py-2 overflow-y-auto scrollbar-none">
              <ul className="space-y-2 text-[11px] text-white/90 leading-relaxed font-semibold">
                {leader.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-plasma shrink-0 mt-1">✦</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="text-[10px] font-black uppercase tracking-widest text-white/30 text-center shrink-0 pt-2 border-t border-white/5">
              Tap to Flip back
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Timeline Scroll Component ──
function InteractiveTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 85%", "end 70%"]
  });

  const journeyMilestones = [
    {
      year: "1982",
      title: "LAUNCHED IN 1982",
      copy: "building personal computers for commercial customers.",
      color: "#3b82f6", // blue
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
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
      title: "PIVOTED TO BUILDING SOFTWARE",
      copy: "to help Currency Exchanges manage their business, e.g. Check Cashing, Money Orders, etc. Installations peaked at around 400 and the business line continues to this day.",
      color: "#84cc16", // green/lime
      icon: (
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" className="h-6 w-6">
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
      title: "TPP (THE PERFECT PROCESSOR) LAUNCHES",
      copy: "Launched through a collaboration of multiple industry partners. Focused on the prepaid card industry as a Card Program Manager and Card Issuing Processor. Over 1MM cards issued.",
      color: "#0ea5e9", // light blue
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <line x1="2" y1="10" x2="22" y2="10" strokeWidth="2" />
          <rect x="5" y="14" width="3" height="2" />
          <rect x="10" y="14" width="4" height="2" />
        </svg>
      )
    },
    {
      year: "2016",
      title: "CREATED A NEW ENTITY TANDP LLC (DBA TRACK-N-PAY)",
      copy: "to build innovative and unique payment solutions for high risk industries. At its peak, processed in excess of $10M per month.",
      color: "#a855f7", // purple
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <rect x="9" y="11" width="6" height="5" rx="1" />
          <path d="M10.5 11V9.5a1.5 1.5 0 0 1 3 0V11" />
        </svg>
      )
    },
    {
      year: "2021",
      title: "DUB HUB LLC LAUNCHES AS A SUBSIDIARY OF BEST",
      copy: "Designed to operate an e-wallet payment solution for the skill-games industry.",
      color: "#0d9488", // teal
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
          <path d="M19 7h-3V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2z" />
          <path d="M21 11.5H17a1.5 1.5 0 0 0 0 3h4" />
        </svg>
      )
    },
    {
      year: "2026",
      title: "A NEW DIRECTION",
      copy: "Continuing our mission to innovate, empower, and deliver payment solutions that drive success and create new possibilities.",
      color: "#3b82f6", // blue
      icon: (
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4" className="h-7 w-7">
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
    <div className="relative mt-12" ref={containerRef}>
      {/* Faint BEST Logo Watermark behind timeline cards - 5% Opacity */}
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center select-none overflow-hidden">
        <Image
          src="/brand/best-logo-mark.png"
          alt=""
          width={600}
          height={600}
          className="opacity-[0.05] object-contain"
        />
      </div>

      {/* Timeline Progress Center Line - Glowing progress indicator */}
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[4px] -translate-x-1/2 bg-violet/10 rounded-full overflow-hidden">
        <motion.div 
          className="w-full bg-gradient-to-b from-violet via-fuchsia-500 to-plasma rounded-full shadow-[0_0_15px_rgba(124,58,237,0.5)] origin-top h-full"
          style={{ scaleY: scrollYProgress }}
        />
      </div>

      {/* Timeline Milestones Cards */}
      <div className="space-y-12 md:space-y-16 relative z-10">
        {journeyMilestones.map((milestone, index) => {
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
                  className="flex h-7 w-7 items-center justify-center rounded-full border-4 border-white shadow-[0_0_12px_rgba(124,58,237,0.4)]"
                  style={{ backgroundColor: milestone.color }}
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
                <div className="group relative overflow-hidden rounded-[2rem] border border-violet/10 bg-white p-8 shadow-[0_12px_40px_rgba(124,58,237,0.03)] transition-all duration-300 hover:border-violet/20 hover:shadow-[0_20px_50px_rgba(124,58,237,0.06)] hover:-translate-y-1.5 text-left">
                  {/* Card Year Floating Watermark in Background */}
                  <span 
                    className={twMerge(
                      "absolute top-4 text-6xl font-black tracking-tighter tabular-nums select-none opacity-[0.05] transition-all duration-500 group-hover:scale-108 group-hover:-translate-y-1 group-hover:opacity-[0.12] z-0",
                      isEven ? "md:left-8 md:right-auto right-8" : "right-8"
                    )}
                    style={{ color: milestone.color }}
                  >
                    {milestone.year}
                  </span>

                  {/* Sweeping skewed diagonal gloss reflection overlay on hover */}
                  <div 
                    className="pointer-events-none absolute -inset-y-0 -left-[100%] w-[50%] skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-all duration-1000 group-hover:left-[150%]"
                    style={{ backgroundImage: `linear-gradient(to right, transparent, ${milestone.color}15, transparent)` }}
                  />
                  
                  {/* Milestone card header */}
                  <div className={twMerge(
                    "flex items-center gap-4 mb-4 relative z-10",
                    isEven ? "md:flex-row-reverse" : ""
                  )}>
                    <span 
                      className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md shrink-0"
                      style={{ 
                        background: `linear-gradient(135deg, ${milestone.color}, ${milestone.color}dd)`,
                        boxShadow: `0 8px 16px ${milestone.color}30`
                      }}
                    >
                      <div className="text-white">
                        {milestone.icon}
                      </div>
                    </span>
                    <div className={twMerge(
                      "flex flex-col flex-1",
                      isEven ? "md:items-end" : "items-start"
                    )}>
                      <span 
                        className="inline-flex items-center justify-center rounded-md border px-2.5 py-0.5 text-[10px] font-black select-none mb-1 shrink-0"
                        style={{ 
                          color: milestone.color, 
                          borderColor: `${milestone.color}30`,
                          backgroundColor: `${milestone.color}10` 
                        }}
                      >
                        {milestone.year}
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

function scrollToTabModule(anchor: HTMLElement | null) {
  if (!anchor) return;
  
  const rect = anchor.getBoundingClientRect();
  const currentScrollY = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
  const navOffset = typeof window !== "undefined" && window.innerWidth < 768 ? 72 : 80;
  const targetY = Math.max(0, rect.top + currentScrollY - navOffset);

  window.scrollTo({
    top: targetY,
    behavior: "smooth"
  });

  requestAnimationFrame(() => {
    window.scrollTo({ top: targetY, behavior: "smooth" });
  });

  setTimeout(() => {
    window.scrollTo({ top: targetY, behavior: "smooth" });
  }, 100);
}

function OurStoryPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const tabAnchorRef = useRef<HTMLDivElement>(null);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const skipNextScrollEffectRef = useRef(false);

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

  // Deep-link / browser back-forward: scroll to the tab module once the panel settles
  useEffect(() => {
    if (!currentTabParam) return;
    if (skipNextScrollEffectRef.current) {
      skipNextScrollEffectRef.current = false;
      return;
    }
    if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = setTimeout(() => {
      scrollToTabModule(tabAnchorRef.current);
    }, 450);
    return () => {
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    };
  }, [activeTab, currentTabParam]);

  const handleTabChange = (tab: TabId) => {
    // Click handler owns scroll; prevent the URL-sync effect from also scrolling
    skipNextScrollEffectRef.current = true;
    setActiveTab(tab);
    const params = new URLSearchParams(window.location.search);
    params.set("tab", tab);
    router.replace(`/our-story?${params.toString()}`, { scroll: false });

    // Instantly scroll smoothly to the tab module anchor
    scrollToTabModule(tabAnchorRef.current);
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

      {/* Non-sticky sentinel so scroll targets the module's document position */}
      <div ref={tabAnchorRef} className="h-0 w-full scroll-mt-20" aria-hidden="true" />

      {/* ── Sticky Tab Switched Navigation ── */}
      <div className="sticky top-20 z-40 w-full bg-white/70 backdrop-blur-xl border-b border-violet/10 py-3 sm:py-4 shadow-sm shadow-violet/5">
        <div className="container-px mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center justify-center gap-1.5 p-1.5 bg-[#190b35]/[0.03] border border-violet/10 rounded-3xl sm:rounded-full w-full max-w-4xl mx-auto">
            {TABS.map((tab) => {
              const TabIcon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={twMerge(
                    "relative flex flex-1 sm:flex-initial items-center justify-center gap-2 px-3.5 sm:px-6 py-2 sm:py-2.5 rounded-full text-[11px] sm:text-xs font-black uppercase tracking-wider transition-all duration-300 outline-none select-none text-center min-w-fit",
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
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, filter: "blur(8px)", y: 10 }}
        animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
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



              {/* Built for Real-World Payments Section */}
              <section className="py-20 bg-surface border-t border-b border-violet/10">
                <div className="container-px mx-auto max-w-7xl">
                  <div className="grid gap-12 lg:grid-cols-2 items-center">
                    <div>
                      <h2 className="text-3xl sm:text-4xl font-black mt-2 leading-tight">Built for Real-World Payments</h2>
                      <p className="mt-4 text-body text-base leading-relaxed text-[#3d3157]/80">
                        BEST’s financial technology is specifically engineered to support high-volume, high-demand environments. From instant-issue virtual card programs and physical card programs issued at kiosks or over the counter, to custom-built, high-volume POS systems that support high-risk transactions, we have it covered.
                      </p>
                      <p className="mt-4 text-body text-base leading-relaxed text-[#3d3157]/80">
                        Our platforms are designed to support large-scale locations and tens of thousands of transactions with ease. We maintain PCI Level 4 and SOC 1 Type II compliance standards and meet the stringent requirements of our financial-institution partners and Mastercard. Our donation platforms and e-wallets are designed to comply with applicable regulatory requirements while providing enterprise-scale transaction processing.
                      </p>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="bg-white border border-violet/10 p-6 rounded-2xl shadow-sm">
                        <span className="text-2xl font-black text-violet block">99%</span>
                        <span className="text-xs font-black text-[#190b35] block mt-1 uppercase tracking-wider">Uptime Reliability</span>
                        <p className="text-[11px] text-[#3d3157]/70 mt-2">Engineered with redundant transaction systems across two secure data centers to support continuous operations.</p>
                      </div>
                      <div className="bg-white border border-violet/10 p-6 rounded-2xl shadow-sm">
                        <span className="text-2xl font-black text-violet block">Instant</span>
                        <span className="text-xs font-black text-[#190b35] block mt-1 uppercase tracking-wider">Conversion Speed</span>
                        <p className="text-[11px] text-[#3d3157]/70 mt-2">Transactions are processed in real time, whether they involve card issuance or platform-based activity.</p>
                      </div>
                      <div className="bg-white border border-violet/10 p-6 rounded-2xl shadow-sm">
                        <span className="text-2xl font-black text-violet block">Regulatory</span>
                        <span className="text-xs font-black text-[#190b35] block mt-1 uppercase tracking-wider">Certification Standards</span>
                        <p className="text-[11px] text-[#3d3157]/70 mt-2">PCI Level 4 and SOC 1 Type II compliance standards, supported by continuous testing processes designed to meet and exceed program requirements.</p>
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
              {/* Featured CEO Spotlight - Leadership Built on Experience, Innovation, and Compliance */}
              <div className="mb-24">
                <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] items-start">
                  
                  {/* Left Column: Bob Frimet Photo Card */}
                  <motion.div 
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65 }}
                    className="group relative lg:sticky lg:top-28"
                  >
                    <div className="absolute -inset-4 rounded-[2.5rem] bg-violet/10 blur-3xl opacity-60 transition group-hover:opacity-85" />
                    
                    <div className="relative overflow-hidden rounded-[2rem] border border-violet/14 bg-white p-6 shadow-xl transition-all duration-300 group-hover:border-violet/24 group-hover:-translate-y-1 group-hover:shadow-2xl">
                      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-violet/14 bg-soft-muted">
                        <Image
                          src="/images/best/bob-photo.png"
                          alt="Bob Frimet"
                          fill
                          sizes="(max-w-md) 100vw, 400px"
                          className="object-cover transition-transform duration-500 group-hover:scale-102"
                          priority
                          unoptimized
                        />
                      </div>
                      <div className="mt-5 text-center sm:text-left">
                        <h3 className="text-2xl font-black">Bob Frimet, CAMS</h3>
                        <p className="text-xs font-black uppercase tracking-[0.16em] text-violet mt-1">CEO</p>
                        
                        <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-2">
                          <span className="rounded-full bg-violet/8 border border-violet/14 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-violet">
                            35+ Years in Financial Services
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Right Column: Founder Details & Biography */}
                  <motion.div 
                    initial={{ opacity: 0, x: 32 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65, delay: 0.15 }}
                    className="space-y-8 text-left"
                  >
                    <div>
                      <h2 className="heading-section mt-2 leading-tight">
                        Leadership Built on Experience, Innovation, and Compliance
                      </h2>
                      
                      <div className="mt-6 space-y-5 text-body text-base leading-7 text-[#3d3157]/80">
                        <p>
                          Bob Frimet is a recognized leader in financial solutions, with more than 30 years of experience dedicated to expanding access to financial services.
                        </p>
                        <p>
                          Throughout his career, Bob has built, owned, and operated more than 100 financial service centers across the United States. His hands-on experience includes consumer financial access products, check cashing, money remittance, prepaid card programs, and other innovative solutions designed to serve unbanked and underbanked communities.
                        </p>
                        <p>
                          Known for his forward-thinking approach to solving complex industry challenges, Bob has designed and deployed integrated kiosk platforms that bring traditionally assisted financial services into convenient self-service environments. These platforms have supported services such as check cashing, bill payment, prepaid card issuance, and other essential financial transactions.
                        </p>
                        <p>
                          One of Bob’s latest achievements is founding a cash-to-debit-card conversion kiosk platform, providing consumers and businesses with a faster, more convenient way to convert cash into immediately usable card-based funds.
                        </p>
                        <p>
                          Building on this success, Bob acquired BEST, a financial technology company offering card programs, digital wallets, donation platforms, payment technologies, and other enterprise financial solutions. Through BEST, he continues to develop technologies that expand access to modern financial services while supporting operational efficiency, scalability, and compliance.
                        </p>
                      </div>
                    </div>

                    {/* Visually Distinct Compliance Quote Block */}
                    <div className="relative overflow-hidden rounded-[2rem] border-l-4 border-l-violet border border-violet/12 bg-gradient-to-r from-violet/[0.03] to-transparent p-6 sm:p-8 shadow-sm">
                      <p className="text-base font-semibold italic text-violet leading-8 text-balance">
                        &ldquo;Compliance-minded architecture is not a constraint on growth. It is the foundation that enables Money Services Businesses to scale sustainably and maintain a true Culture of Compliance.&rdquo;
                      </p>
                      <p className="mt-4 text-xs font-black uppercase tracking-wider text-[#190b35]">— Bob Frimet, CEO</p>
                    </div>
                  </motion.div>

                </div>

                {/* Key Experience Highlights (Statistic Cards) */}
                <div className="mt-20">
                  <div className="text-center mb-10">
                    <span className="rounded-full bg-violet/8 border border-violet/14 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-violet">
                      Accomplishments
                    </span>
                    <h3 className="text-2xl font-black text-[#190b35] mt-3">Key Experience Highlights</h3>
                  </div>
                  <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
                    {[
                      { val: "30+ Years", title: "Of Financial Services Experience" },
                      { val: "100+", title: "Financial Service Centers Built and Operated" },
                      { val: "Nationwide", title: "Industry Experience Across the United States" },
                      { val: "Innovator", title: "Financial Access and Payment Technology Innovator" },
                      { val: "Kiosks", title: "Kiosk and Self-Service Platform Expertise" },
                      { val: "Compliance", title: "Compliance-Driven Technology Leadership" }
                    ].map((stat, i) => (
                      <motion.div
                        key={stat.title}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.05 }}
                        className="rounded-2xl border border-violet/12 bg-white/60 p-6 shadow-[0_4px_20px_rgba(124,58,237,0.01)] text-center flex flex-col justify-center min-h-[140px]"
                      >
                        <h4 className="text-3xl font-black text-violet leading-none">{stat.val}</h4>
                        <p className="text-sm font-semibold text-[#3d3157]/85 mt-3">{stat.title}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Areas of Expertise Grid */}
                <div className="mt-20">
                  <div className="text-center mb-10">
                    <span className="rounded-full bg-violet/8 border border-violet/14 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-violet">
                      Core Strengths
                    </span>
                    <h3 className="text-2xl font-black text-[#190b35] mt-3">Areas of Expertise</h3>
                  </div>
                  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 max-w-6xl mx-auto">
                    {[
                      "Prepaid and Instant-Issue Card Programs",
                      "Digital Wallets",
                      "Check Cashing Technology",
                      "Money Remittance",
                      "Bill Payment Solutions",
                      "Cash-to-Card Conversion",
                      "Self-Service Financial Kiosks",
                      "Donation and Payment Platforms",
                      "Money Services Business (MSB) Operations",
                      "Compliance-Focused Financial Architecture"
                    ].map((exp, i) => (
                      <motion.div
                        key={exp}
                        initial={{ opacity: 0, scale: 0.96 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: i * 0.03 }}
                        className="rounded-xl border border-violet/12 bg-white/40 p-5 flex items-center justify-center text-center shadow-inner-white hover:border-violet/24 hover:bg-white transition-all duration-300"
                      >
                        <p className="text-xs font-bold leading-relaxed text-[#190b35]">{exp}</p>
                      </motion.div>
                    ))}
                  </div>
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

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
                  {leaders.map((leader) => (
                    <LeaderCard key={leader.name} leader={leader} />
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
