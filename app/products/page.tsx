"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  ArrowRight, 
  AlertTriangle, 
  ShieldCheck, 
  CreditCard, 
  HeartHandshake, 
  WalletCards, 
  BarChart3,
  Utensils, 
  Dices, 
  Fuel, 
  ShoppingBag, 
  Wine, 
  Check, 
  X, 
  Sparkles, 
  Lock,
  Flag,
  Puzzle,
  Rocket,
  Layers,
  Store,
  CheckCircle2,
  Activity,
  FileText,
  TrendingUp,
  RefreshCw,
  Server,
  Scale,
  LayoutDashboard
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ProductsPageHero } from "@/components/products/ProductsPageHero";
import { ProductFloatingStage } from "@/components/products/ProductFloatingStage";
import { ProductMockup } from "@/components/ui/ProductMockup";
import { productProblemsSolutions } from "@/data/product-problems-solutions";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { twMerge } from "tailwind-merge";
import Image from "next/image";

// ── Tab Setup ──
const TABS = [
  { id: "cards", label: "Card Programs", icon: CreditCard, description: "Configurable physical and virtual card issuing." },
  { id: "donations", label: "Donation Platforms", icon: HeartHandshake, description: "Digital giving flows for non-profits & churches." },
  { id: "wallet", label: "DubHub E-Wallet", icon: WalletCards, description: "Minimalist virtual wallets & push payouts." },
  { id: "reporting", label: "POS & Reporting", icon: BarChart3, description: "Cash reconciliation, retail POS & CTR reporting." }
] as const;

type TabId = (typeof TABS)[number]["id"];

// ── Milestone Data ──
const milestones = [
  {
    num: 1,
    title: "Card Program Launch",
    shortTitle: "Launch",
    copy: "We help you launch your card program with ease and confidence.",
    icon: Flag,
    service: "Best Card Solutions Service",
    delivery: "Custom, Ready-to-Integrate APIs",
    deliveryDesc: "Integrate seamlessly with our platforms and achieve the level of customization required for your program."
  },
  {
    num: 2,
    title: "Issuing & Card Management",
    shortTitle: "Issuing",
    copy: "Issue, manage, and control cards in real time.",
    icon: CreditCard,
    service: "Best Card Solutions Service",
    delivery: "Issuer Processing & Card Management",
    deliveryDesc: "Integrated directly with our unified API ecosystem for automated compliance auditing."
  },
  {
    num: 3,
    title: "Seamless Integrations",
    shortTitle: "Integrations",
    copy: "Connect effortlessly with technology platforms and third-party services.",
    icon: Puzzle,
    service: "Best Card Solutions Service",
    delivery: "API Integration & Partnerships",
    deliveryDesc: "Integrated directly with our unified API ecosystem for automated compliance auditing."
  },
  {
    num: 4,
    title: "Security & Compliance",
    shortTitle: "Security",
    copy: "Built-in compliance, risk management, and fraud prevention.",
    icon: ShieldCheck,
    service: "Best Card Solutions Service",
    delivery: "Compliance & Risk Management",
    deliveryDesc: "Compliance and reporting tools designed to support your project, address your risk requirements, and meet your program needs."
  },
  {
    num: 5,
    title: "Data & Insights",
    shortTitle: "Insights",
    copy: "Gain real-time insights to make smarter business decisions.",
    icon: BarChart3,
    service: "Best Card Solutions Service",
    delivery: "Reporting & Intelligence",
    deliveryDesc: "Custom reports and analytics designed to provide actionable insights and drive your success."
  },
  {
    num: 6,
    title: "Scale & Grow",
    shortTitle: "Scale",
    copy: "Scale your program with a reliable partner by your side.",
    icon: Rocket,
    service: "Best Card Solutions Service",
    delivery: "Ongoing Support & Growth",
    deliveryDesc: "We are with you from the very beginning, providing ongoing support to help ensure your long-term success."
  }
];

// ── MCC Category Setup ──
type CategoryStatus = "allowed" | "blocked";
interface Category {
  id: string;
  label: string;
  icon: any;
  status: CategoryStatus;
}
const initialCategories: Category[] = [
  { id: "bars", label: "Bars & Restaurants", icon: Utensils, status: "allowed" },
  { id: "gaming", label: "Gaming", icon: Dices, status: "allowed" },
  { id: "gas", label: "Gas Stations", icon: Fuel, status: "allowed" },
  { id: "grocery", label: "Grocery Stores", icon: ShoppingBag, status: "allowed" },
  { id: "liquor", label: "Liquor Stores", icon: Wine, status: "allowed" }
];

const categoryImages: Record<string, string> = {
  bars: "/images/merchant-categories/bars-restaurants.png",
  gaming: "/images/merchant-categories/gaming.png",
  gas: "/images/merchant-categories/gas-stations.png",
  grocery: "/images/merchant-categories/grocery-stores.png",
  liquor: "/images/merchant-categories/liquor-stores.png"
};

// ── Challenge Flip Card Component ──
function ChallengeCard({ 
  problemTitle, 
  problemDesc, 
  solutionTitle, 
  solutionDesc 
}: { 
  problemTitle: string; 
  problemDesc: string; 
  solutionTitle: string; 
  solutionDesc: string; 
}) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      onClick={() => setIsFlipped(!isFlipped)}
      className="group h-[320px] w-full [perspective:1000px] cursor-pointer"
    >
      <div 
        className={twMerge(
          "relative h-full w-full rounded-[2rem] shadow-sm transition-all duration-700 [transform-style:preserve-3d] select-none",
          isFlipped ? "[transform:rotateY(180deg)]" : ""
        )}
      >
        {/* Front: Problem Card */}
        <div className="absolute inset-0 h-full w-full rounded-[2rem] border border-red-500/14 bg-white p-6 [backface-visibility:hidden] flex flex-col justify-between hover:border-red-500/30 transition-colors shadow-[0_8px_30px_rgb(239,68,68,0.01)]">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-1.5 h-7 px-3 rounded-full bg-red-500/10 border border-red-500/20 text-red-600 text-[10px] font-black uppercase tracking-wider">
              <AlertTriangle className="h-3 w-3" /> The Challenge
            </div>
            <h4 className="text-base font-black text-[#190b35] leading-snug">{problemTitle}</h4>
            <p className="text-xs leading-6 text-[#3d3157]/70">{problemDesc}</p>
          </div>
          
          <div className="flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-violet/60 select-none">
            <span>Decode solution</span> <ArrowRight className="h-3 w-3 animate-pulse" />
          </div>
        </div>

        {/* Back: Solution Card */}
        <div className="absolute inset-0 h-full w-full rounded-[2rem] border border-[#4bcd3e]/20 bg-white p-6 [transform:rotateY(180deg)] [backface-visibility:hidden] flex flex-col justify-between transition-colors shadow-[0_12px_40px_rgba(75,205,62,0.02)] shadow-inner">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-1.5 h-7 px-3 rounded-full bg-[#4bcd3e]/10 border border-[#4bcd3e]/20 text-[#4bcd3e] text-[10px] font-black uppercase tracking-wider">
              <ShieldCheck className="h-3 w-3" /> The BEST Solution
            </div>
            <h4 className="text-base font-black text-violet leading-snug">{solutionTitle}</h4>
            <p className="text-xs leading-6 text-[#3d3157]/70">{solutionDesc}</p>
          </div>

          <div className="flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-[#4bcd3e] select-none">
            <span>View challenge</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChallengesSection({ 
  challenges, 
  title = "Operational Challenges & Solutions",
  subtitle = "Explore the most common hurdles for this product and how the BEST ecosystem resolves them.",
  showVolumeBanner = false
}: { 
  challenges: any[]; 
  title?: string;
  subtitle?: string;
  showVolumeBanner?: boolean;
}) {
  if (challenges.length === 0) return null;
  return (
    <section className="py-16 bg-soft border-b border-[#190b35]/5">
      <div className="container-px mx-auto max-w-7xl">
        {showVolumeBanner && (
          <div className="mb-12 text-center">
            <div className="inline-block bg-[#190b35] px-8 py-6 rounded-[2rem] shadow-lg border border-violet/20 max-w-3xl w-full">
              <h3 className="text-white text-lg sm:text-xl md:text-2xl font-black uppercase tracking-widest block leading-tight">
                OVER $70 MILLION IN TRANSACTIONS PROCESSED
              </h3>
            </div>
          </div>
        )}

        <div className="border-t border-[#190b35]/[0.08] pt-12">
          <div className="mb-10 text-center lg:text-left">
            <h3 className="text-2xl font-black text-[#190b35]">{title}</h3>
            <p className="text-sm text-[#3d3157]/70 mt-2">{subtitle}</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {challenges.map((challenge) => (
              <ChallengeCard 
                key={challenge.problemId}
                problemTitle={challenge.problemTitle}
                problemDesc={challenge.problemDesc}
                solutionTitle={challenge.solutionTitle}
                solutionDesc={challenge.solutionDesc}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const categoryDescriptions: Record<string, string> = {
  bars: "Manage dining and entertainment expenses. Set customized daily limits, track team outings, or block off-hours spending instantly.",
  gaming: "Enforce strict budget controls at licensed gaming and amusement venues. Monitor transactions in real-time or disable access.",
  gas: "Optimize fuel card allocations for your fleet. Automatically allow fuel pump merchant codes while restricting in-store purchases.",
  grocery: "Provide direct allowance allocations for food and household staples. Perfect for employee fringe benefits or family budgets.",
  liquor: "Enforce compliance standards by restricting purchases of age-restricted goods. Implement instant merchant code locks."
};

// ── Main Content Component ──
function ProductsPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const tabParam = searchParams.get("tab");
  const tabContainerRef = useRef<HTMLDivElement>(null);

  // Determine initial active tab
  const getInitialTab = (): TabId => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const tab = params.get("tab");
      if (tab && TABS.some(t => t.id === tab)) {
        return tab as TabId;
      }
    }
    if (tabParam && TABS.some(t => t.id === tabParam)) {
      return tabParam as TabId;
    }
    return "cards";
  };

  const currentTabParam = searchParams.get("tab");
  const expectedTab = (currentTabParam && TABS.some(t => t.id === currentTabParam))
    ? (currentTabParam as TabId)
    : "cards";

  const [activeTab, setActiveTab] = useState<TabId>(expectedTab);
  const [prevExpectedTab, setPrevExpectedTab] = useState<TabId>(expectedTab);

  if (expectedTab !== prevExpectedTab) {
    setPrevExpectedTab(expectedTab);
    setActiveTab(expectedTab);
  }

  const [zoomedImage, setZoomedImage] = useState<{ src: string; title: string } | null>(null);
  const lastActiveElementRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomedImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (zoomedImage) {
      lastActiveElementRef.current = document.activeElement as HTMLElement;
      document.body.style.overflow = "hidden";
      setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 50);
    } else {
      document.body.style.overflow = "unset";
      if (lastActiveElementRef.current) {
        lastActiveElementRef.current.focus();
        lastActiveElementRef.current = null;
      }
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [zoomedImage]);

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
    // Instantly update state for 0ms lag UI feedback
    setActiveTab(tab);

    // Update URL query params in background
    const params = new URLSearchParams(window.location.search);
    params.set("tab", tab);
    router.replace(`/products?${params.toString()}`, { scroll: false });
  };

  // State for Cards Tab MCC widget
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const toggleCategoryStatus = (id: string) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === id ? { ...cat, status: cat.status === "allowed" ? "blocked" : "allowed" } : cat
      )
    );
  };

  // State for Cards Tab Milestones widget
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isMilestoneHovered, setIsMilestoneHovered] = useState(false);

  useEffect(() => {
    if (isMilestoneHovered || activeTab !== "cards") return;
    const interval = setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % milestones.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [isMilestoneHovered, activeSlideIndex, activeTab]);

  // Proximity observer for 3D Edge-Flipping Marquee
  useEffect(() => {
    if (typeof window === "undefined" || activeTab !== "cards") return;

    let active = true;
    const checkEdgeProximity = () => {
      if (!active) return;
      const elements = document.querySelectorAll(".animated-card");
      elements.forEach((card) => {
        const rect = card.getBoundingClientRect();
        // Triggers the flip class right as the card gets near the left edge of the screen
        if (rect.left < 200 && rect.right > 0) {
          card.classList.add("exit-flip");
        } else {
          card.classList.remove("exit-flip");
        }
      });
      requestAnimationFrame(checkEdgeProximity);
    };

    const animId = requestAnimationFrame(checkEdgeProximity);
    return () => {
      active = false;
      cancelAnimationFrame(animId);
    };
  }, [activeTab]);

  // Find challenges & solutions for active tab
  const challengesMapping: Record<TabId, string> = {
    cards: "custom-cards",
    donations: "donations",
    wallet: "digital-wallets",
    reporting: "pos-reporting"
  };
  
  const activePillar = productProblemsSolutions.find(
    (pillar) => pillar.productId === challengesMapping[activeTab]
  );
  const challenges = activePillar ? activePillar.challenges : [];

  return (
    <>
      <ProductsPageHero />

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
                      layoutId="activeTabPill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-violet via-[#ab7bfd] to-plasma shadow-[0_6px_20px_rgba(155,92,255,0.35)] pointer-events-none"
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
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="relative text-[#190b35]"
      >
          {/* BACKGROUND BLUR HIGHLIGHTS */}
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-violet/4 rounded-full blur-[120px] pointer-events-none" />

          {/* ========================================================= */}
          {/* TAB CONTENT: CARDS */}
          {/* ========================================================= */}
          {activeTab === "cards" && (
            <div className="relative">
              {/* Card Overview */}
              <section className="relative py-16 sm:py-20 border-b border-[#190b35]/5 bg-white overflow-hidden">

                <div className="container-px relative z-10 mx-auto max-w-7xl">
                  <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center">
                    <div className="space-y-6">
                      <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">Physical & Virtual Issuer Infrastructure</h2>
                      <p className="text-body max-w-xl">
                        BEST Financial Technologies designs end-to-end card programs tailored specifically to your unique business operations. Connect physical, virtual, single-load, and reloadable card processing rails under absolute, CAMS-compliant security guardrails.
                      </p>
                      
                      <div className="grid gap-4 mt-6">
                        <div className="flex gap-4 p-4 bg-white rounded-2xl border border-violet/14 shadow-sm hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(124,58,237,0.12)] hover:border-violet-400/40 transition-all duration-300">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet/10 text-violet">
                            <Sparkles className="h-5 w-5" />
                          </span>
                          <div>
                            <h4 className="text-sm font-black text-[#190b35]">Highly Configurable Loyalty</h4>
                            <p className="text-xs text-[#3d3157]/70 mt-1 leading-5">
                              Tailor custom benefits, incentive systems, GPR prepaid payouts, and branded company cards.
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex gap-4 p-4 bg-white rounded-2xl border border-violet/14 shadow-sm hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(124,58,237,0.12)] hover:border-violet-400/40 transition-all duration-300">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet/10 text-violet">
                            <Lock className="h-5 w-5" />
                          </span>
                          <div>
                            <h4 className="text-sm font-black text-[#190b35]">CAMS Compliance-Proofing</h4>
                            <p className="text-xs text-[#3d3157]/70 mt-1 leading-5">
                              Integrates automatically with KYC, regulatory banking, and secure card processor compliance paths.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <h3 className="text-2xl font-black text-[#190b35]">Core Program Highlights</h3>
                      <ul className="grid gap-3">
                        {[
                          "Branded card strategy & execution launchboards",
                          "Single-load & reloadable GPR card incentive configurations",
                          "Direct processor integration & issuing bank paths",
                          "Unified transaction analytics & operational dashboarding"
                        ].map((highlight) => (
                          <li key={highlight} className="flex items-center gap-3 rounded-2xl border border-violet/14 bg-white p-4 text-sm font-semibold text-[#3d3157]/[0.78] shadow-sm hover:border-violet/24 transition-colors">
                            <Check className="h-4 w-4 text-[#4bcd3e] shrink-0 stroke-[3px]" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-8">
                        <Link href="/contact" suppressHydrationWarning className={twMerge(premiumButtonLayout, premiumButtonSizes.sm)}>
                          Launch Card Program <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              <section className="py-20 bg-soft border-b border-[#190b35]/5">
                <div className="container-px mx-auto max-w-[1600px] w-full">
                  <div className="text-center space-y-4 max-w-2xl mx-auto mb-12">
                    <h2 className="text-3xl font-black tracking-tight text-balance">
                      Control exactly where <span className="relative inline-block text-violet font-black">you<span className="absolute left-0 bottom-1 w-full h-[6px] bg-violet/15 rounded-full" /></span> use your virtual and physical cards.
                    </h2>
                    <p className="text-sm leading-relaxed text-[#3d3157]/70 mt-4">
                      BEST utilizes a merchant MCC code database for our users, so you can allow or block any type of transaction.
                    </p>
                    <div className="mt-6 flex justify-center">
                      <span className="inline-block bg-[#190b35] text-white text-xs md:text-sm font-black uppercase tracking-widest px-6 py-3 rounded-full border border-violet/20 shadow-md">
                        SET THRESHOLDS BY LOCATION AND LIMIT MCC OR BLOCK MCC CODES AND SO MUCH MORE
                      </span>
                    </div>
                  </div>

                  {/* 3D Edge-Flipping Marquee Styles */}
                  <style dangerouslySetInnerHTML={{ __html: `
                    .perspective-1000 {
                      perspective: 1000px;
                    }
                    .preserve-3d {
                      transform-style: preserve-3d;
                    }
                    @keyframes scrollLeft {
                      0% { transform: translateX(0); }
                      100% { transform: translateX(-50%); }
                    }
                    .animate-marquee {
                      display: flex;
                      width: max-content;
                      animation: scrollLeft 15s linear infinite;
                    }
                    .animate-marquee:hover {
                      animation-play-state: paused;
                    }
                    .animated-card {
                      transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.4s ease-out;
                      will-change: transform;
                    }
                    .animated-card.exit-flip {
                      transform: rotateY(-22deg) scale(0.96);
                      box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.5);
                      z-index: 10;
                    }
                    .animated-card:hover {
                      transform: rotateY(-15deg) scale(1.05) !important;
                      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4);
                      z-index: 50;
                    }
                  `}} />

                  <div className="w-full bg-[#E5D9F2] py-16 overflow-hidden perspective-1000 rounded-[2.5rem] mt-12 shadow-inner">
                    <div className="animate-marquee gap-6 px-4 preserve-3d">
                      
                      {/* Set 1 */}
                      {categories.map((cat) => {
                        const bgImage = categoryImages[cat.id] || "";
                        return (
                          <div
                            key={`set1-${cat.id}`}
                            className="animated-card relative h-[420px] w-[280px] sm:w-[320px] flex-shrink-0 rounded-[2.5rem] overflow-hidden shadow-lg cursor-pointer preserve-3d"
                          >
                            <div className="absolute inset-0 bg-black/40 z-10"></div>
                            {bgImage && (
                              <Image
                                src={bgImage}
                                alt={cat.label}
                                fill
                                className="absolute inset-0 w-full h-full object-cover"
                                sizes="320px"
                              />
                            )}
                            <div className="absolute inset-0 z-20 flex items-center justify-center p-4">
                              <h3 className="text-white text-center font-bold tracking-wider text-base drop-shadow-md select-none">
                                {cat.label.toUpperCase()}
                              </h3>
                            </div>
                          </div>
                        );
                      })}

                      {/* Set 2 (Clones for looping) */}
                      {categories.map((cat) => {
                        const bgImage = categoryImages[cat.id] || "";
                        return (
                          <div
                            key={`set2-${cat.id}`}
                            className="animated-card relative h-[420px] w-[280px] sm:w-[320px] flex-shrink-0 rounded-[2.5rem] overflow-hidden shadow-lg cursor-pointer preserve-3d"
                            aria-hidden="true"
                          >
                            <div className="absolute inset-0 bg-black/40 z-10"></div>
                            {bgImage && (
                              <Image
                                src={bgImage}
                                alt={cat.label}
                                fill
                                className="absolute inset-0 w-full h-full object-cover"
                                sizes="320px"
                              />
                            )}
                            <div className="absolute inset-0 z-20 flex items-center justify-center p-4">
                              <h3 className="text-white text-center font-bold tracking-wider text-base drop-shadow-md select-none">
                                {cat.label.toUpperCase()}
                              </h3>
                            </div>
                          </div>
                        );
                      })}

                    </div>
                  </div>
                </div>
              </section>

              {/* Milestones Track Section */}
              <section className="py-20 bg-soft border-b border-[#190b35]/5">
                <div className="container-px mx-auto max-w-6xl">
                  <div className="text-center max-w-3xl mx-auto mb-12">
                    <h2 className="heading-section">Your Path to Card Program Launch</h2>
                    <p className="mt-4 text-body">
                      BEST Financial Technologies partners with your organization through every milestone—delivering compliant, custom, and scalable programs.
                    </p>
                  </div>

                  <div className="flex border-b border-[#190b35]/[0.08] justify-start md:justify-center overflow-x-auto scrollbar-none max-w-4xl mx-auto w-full px-2 gap-1 md:gap-2">
                    {milestones.map((ms, index) => {
                      const isActive = activeSlideIndex === index;
                      return (
                        <button
                          key={ms.num}
                          onClick={() => setActiveSlideIndex(index)}
                          className={twMerge(
                            "flex items-center gap-2 px-3 py-3 md:px-5 md:py-4 rounded-t-2xl font-black text-xs transition-all duration-300 relative outline-none whitespace-nowrap",
                            isActive ? "text-violet bg-white border-t border-x border-violet/14" : "text-[#3d3157]/50 hover:text-violet bg-transparent"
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
                            <motion.div layoutId="activeTabUnderline" className="absolute bottom-0 inset-x-0 h-[3px] bg-violet rounded-t-full" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div 
                    onMouseEnter={() => setIsMilestoneHovered(true)}
                    onMouseLeave={() => setIsMilestoneHovered(false)}
                    className="relative mt-8 rounded-[2.5rem] border border-violet/14 bg-white p-8 md:p-12 shadow-lg max-w-4xl mx-auto overflow-hidden min-h-[340px] md:min-h-[300px] flex items-center transition-all duration-300 hover:border-violet/24"
                  >
                    <div className="absolute top-4 right-6 flex items-center gap-2 select-none pointer-events-none z-20">
                      <span className={twMerge("flex h-2 w-2 rounded-full", isMilestoneHovered ? "bg-[#3d3157]/30 animate-none" : "bg-[#4bcd3e] animate-pulse")} />
                      <span className="text-[10px] font-black uppercase tracking-wider text-[#3d3157]/40">
                        {isMilestoneHovered ? "Auto-play: Paused" : "Auto-play: Active"}
                      </span>
                    </div>

                    <div className="w-full overflow-hidden relative z-10">
                      <motion.div className="flex" animate={{ x: `-${activeSlideIndex * 100}%` }} transition={{ type: "spring", stiffness: 180, damping: 24 }}>
                        {milestones.map((ms) => {
                          const ActiveIcon = ms.icon;
                          return (
                            <div key={ms.num} className="w-full shrink-0 text-left flex items-center min-h-[220px] relative overflow-hidden pr-2">
                              <div className="absolute right-0 bottom-0 opacity-[0.03] text-[#190b35] pointer-events-none select-none z-0">
                                <ActiveIcon className="h-60 w-60 stroke-[1px]" />
                              </div>
                              <div className="w-full flex flex-col md:grid md:grid-cols-[1.5fr_auto_1.2fr] items-center gap-6 md:gap-12 relative z-10">
                                <div className="w-full text-left space-y-4">
                                  <div className="flex items-center gap-3">
                                    <span className="inline-flex items-center justify-center rounded-md bg-violet/10 border border-violet/20 px-3 py-1 text-[10px] font-black text-violet select-none">
                                      Milestone {ms.num} of 6
                                    </span>
                                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-violet/5 text-violet">
                                      <ActiveIcon className="h-4 w-4" />
                                    </span>
                                  </div>
                                  <h3 className="text-2xl md:text-3xl font-black tracking-tight text-[#190b35]">{ms.title}</h3>
                                  <p className="text-sm leading-relaxed text-[#3d3157]/70">{ms.copy}</p>
                                </div>
                                <div className="hidden md:block w-[1px] h-28 bg-[#190b35]/[0.08] self-stretch" />
                                <div className="w-full text-left md:pl-6 space-y-3">
                                  <span className="block text-[10px] font-black uppercase tracking-[0.15em] text-violet">{ms.service}</span>
                                  <h4 className="text-lg md:text-xl font-black text-[#190b35] leading-snug">{ms.delivery}</h4>
                                  <p className="text-[11px] text-[#3d3157]/60 leading-relaxed">{ms.deliveryDesc}</p>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </motion.div>
                    </div>
                  </div>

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
                          {isActive ? (
                            <motion.div layoutId="activeDotRing" className="absolute inset-0 rounded-full border-2 border-violet/30" transition={{ type: "spring", stiffness: 300, damping: 30 }} />
                          ) : null}
                          <div className={twMerge("h-2 w-2 rounded-full transition-all duration-300", isActive ? "bg-violet scale-125" : "bg-[#190b35]/20 hover:bg-[#190b35]/40")} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>
              <ChallengesSection challenges={challenges} />
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB CONTENT: DONATIONS */}
          {/* ========================================================= */}
          {activeTab === "donations" && (
            <div className="relative">
              {/* Detail section */}
              <section className="relative py-16 sm:py-20 border-b border-[#190b35]/5 bg-white overflow-hidden">

                <div className="container-px relative z-10 mx-auto max-w-7xl">
                  <div className="space-y-4 max-w-3xl">
                    <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">Custom Donation Tools & Non-Profit Ecosystems</h2>
                    <p className="text-body">Digital giving journeys built for trust, conversion, transparent reporting, and donor confidence — with PayMyDonation-ready experiences.</p>
                  </div>
                  
                  <div className="mt-10 grid gap-5 md:grid-cols-3">
                    {[
                      {
                        title: "Giving at the speed of light",
                        copy: "Your payment to your house of worship or not-for-profit is processed quickly and securely.",
                        icon: Sparkles
                      },
                      {
                        title: "Includes the power of communication",
                        copy: "Not only can one make a donation, they can communicate via our powerful instant SMS service whether it be for prayer or to blast out a message to the membership.",
                        icon: HeartHandshake
                      },
                      {
                        title: "Complete Reporting",
                        copy: "Online dashboards featuring custom donation categories, brand logos, comprehensive reconciliation, and automated tax receipt generation.",
                        icon: BarChart3
                      }
                    ].map((step) => {
                      const IconComponent = step.icon;
                      return (
                        <div
                          key={step.title}
                          className="flex gap-4 p-6 bg-white rounded-[1.5rem] border border-violet/14 shadow-sm hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(236,72,153,0.12)] hover:border-pink-400/40 transition-all duration-300"
                        >
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-pink-500/10 text-pink-600">
                            <IconComponent className="h-5 w-5" />
                          </span>
                          <div>
                            <h4 className="text-base font-black text-[#190b35] leading-tight">{step.title}</h4>
                            <p className="text-xs text-[#3d3157]/70 mt-2 leading-relaxed">
                              {step.copy}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>

              {/* Complete Donation Management & Reporting Section */}
              <section className="py-20 bg-white border-b border-[#190b35]/5 overflow-hidden">
                <div className="container-px mx-auto max-w-7xl">
                  {/* Heading & Subtitle */}
                  <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#190b35] leading-tight">
                      Complete Donation Management & Reporting
                    </h2>
                    <p className="text-body text-[#3d3157]/85">
                      Manage donations, members, giving categories, goals, refunds, and reporting from one centralized platform. Generate detailed reports and export results to PDF, Excel, or Word.
                    </p>
                  </div>

                  {/* Screenshots Grid */}
                  <div className="space-y-8">
                    {/* First Row — Priority Reports */}
                    <div className="grid gap-8 md:grid-cols-2">
                      {/* Donation Type Summary */}
                      <div className="flex flex-col rounded-[2rem] border border-violet/14 bg-surface p-6 shadow-sm hover:shadow-md hover:border-violet/24 transition-all duration-300">
                        <div className="overflow-hidden rounded-xl border border-violet/10 bg-white relative aspect-[1024/522] w-full">
                          <Image
                            src="/images/donation-type-summary.png"
                            alt="Donation type summary report showing donation categories, counts, totals, date filters, and export options"
                            fill
                            className="object-contain cursor-zoom-in rounded-lg"
                            sizes="(max-width: 768px) 100vw, 50vw"
                            loading="lazy"
                            onClick={() => setZoomedImage({ src: "/images/donation-type-summary.png", title: "Donation Type Reporting" })}
                          />
                        </div>
                        <div className="mt-6 space-y-2">
                          <h4 className="text-lg font-black text-[#190b35]">Donation Type Reporting</h4>
                          <p className="text-xs leading-relaxed text-[#3d3157]/70">
                            Analyze donations by category, transaction count, total amount, and reporting period, with convenient PDF, Excel, and Word exports.
                          </p>
                        </div>
                      </div>

                      {/* Member Report */}
                      <div className="flex flex-col rounded-[2rem] border border-violet/14 bg-surface p-6 shadow-sm hover:shadow-md hover:border-violet/24 transition-all duration-300">
                        <div className="overflow-hidden rounded-xl border border-violet/10 bg-white relative aspect-[1024/522] w-full">
                          <Image
                            src="/images/member-report.png"
                            alt="Member donation report showing member contact details, contribution totals, date filters, and export options"
                            fill
                            className="object-contain cursor-zoom-in rounded-lg"
                            sizes="(max-width: 768px) 100vw, 50vw"
                            loading="lazy"
                            onClick={() => setZoomedImage({ src: "/images/member-report.png", title: "Member Giving Reports" })}
                          />
                        </div>
                        <div className="mt-6 space-y-2">
                          <h4 className="text-lg font-black text-[#190b35]">Member Giving Reports</h4>
                          <p className="text-xs leading-relaxed text-[#3d3157]/70">
                            Review member contact information, individual contribution totals, reporting-period activity, and overall giving totals from one organized report.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Second Row — Donation Dashboard (Full Width) */}
                    <div className="flex flex-col rounded-[2rem] border border-violet/14 bg-surface p-6 shadow-sm hover:shadow-md hover:border-violet/24 transition-all duration-300 w-full">
                      <div className="overflow-hidden rounded-xl border border-violet/10 bg-white relative aspect-[1024/623] w-full">
                        <Image
                          src="/images/donation-dashboard-full.png"
                          alt="Donation management dashboard showing donation totals, members, goals, refunds, analytics, and payment methods"
                          fill
                          className="object-contain cursor-zoom-in rounded-lg"
                          sizes="100vw"
                          loading="lazy"
                          onClick={() => setZoomedImage({ src: "/images/donation-dashboard-full.png", title: "Centralized Donation Dashboard" })}
                        />
                      </div>
                      <div className="mt-6 space-y-2 max-w-3xl">
                        <h4 className="text-lg font-black text-[#190b35]">Centralized Donation Dashboard</h4>
                        <p className="text-xs leading-relaxed text-[#3d3157]/70">
                          Monitor donation activity, recurring contributions, members, goals, refunds, payment methods, and performance trends from one dashboard.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Supporting Feature Cards */}
                  <div className="mt-16 grid gap-6 md:grid-cols-3">
                    {[
                      {
                        title: "Detailed Reporting",
                        copy: "View donation activity by member, category, amount, count, and custom reporting period.",
                        icon: Sparkles
                      },
                      {
                        title: "Flexible Exports",
                        copy: "Reporting interfaces designed to support PDF, Excel, and Word exports for administration, accounting, and recordkeeping.",
                        icon: FileText
                      },
                      {
                        title: "Centralized Visibility",
                        copy: "Track donations, members, recurring payments, goals, refunds, and payment methods from one management platform.",
                        icon: LayoutDashboard
                      }
                    ].map((card) => {
                      const IconComponent = card.icon;
                      return (
                        <div
                          key={card.title}
                          className="flex gap-4 p-6 bg-white rounded-[1.5rem] border border-violet/14 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300"
                        >
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-pink-500/10 text-pink-600">
                            <IconComponent className="h-5 w-5" />
                          </span>
                          <div>
                            <h4 className="text-base font-black text-[#190b35] leading-tight">{card.title}</h4>
                            <p className="text-xs text-[#3d3157]/70 mt-2 leading-relaxed">
                              {card.copy}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>

              {/* Challenges and solutions */}
              <ChallengesSection 
                challenges={challenges} 
                title="Operational Challenges & Solutions"
                subtitle="Explore the most common hurdles for this product and how the BEST ecosystem resolves them."
                showVolumeBanner={true}
              />
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB CONTENT: WALLET */}
          {/* ========================================================= */}
          {activeTab === "wallet" && (
            <div className="relative">
              {/* Detail section */}
              <section className="relative py-16 sm:py-20 border-b border-[#190b35]/5 bg-white overflow-hidden">

                <div className="container-px relative z-10 mx-auto max-w-7xl">
                  <div className="space-y-6 max-w-3xl relative z-20">
                    <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">Minimalist Virtual Wallets & Push Payouts</h2>
                    <p className="text-lg font-bold text-[#3d3157]/90 leading-snug">Built for gaming, but customizable for any platform.</p>
                    
                    <div className="pt-2 space-y-1.5">
                      <h3 className="text-xl sm:text-2xl font-black text-violet">Same-Day Payouts</h3>
                      <p className="text-sm leading-relaxed text-[#3d3157]/75">
                        Route your funds to your bank account the same day. Instant push-to-card functionality is coming soon.
                      </p>
                    </div>
                  </div>
                  
                  <div className="mt-12 grid gap-5 md:grid-cols-3">
                    {[
                      {
                        title: "Create virtual cards on the fly",
                        copy: "Instantly generate virtual cards with custom balance limits for immediate transactions and secure online payments.",
                        icon: CreditCard
                      },
                      {
                        title: "Link accounts with ease",
                        copy: "Integrate bank accounts and cards to smoothly move balances between consumer and digital wallet accounts.",
                        icon: RefreshCw
                      },
                      {
                        title: "Secure and versatile",
                        copy: "Enjoy a secure, intuitive digital wallet built for gaming but customizable for virtually any platform.",
                        icon: ShieldCheck
                      }
                    ].map((step) => {
                      const IconComponent = step.icon;
                      return (
                        <div
                          key={step.title}
                          className="flex gap-4 p-6 bg-white rounded-[1.5rem] border border-violet/14 shadow-sm hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(6,182,212,0.12)] hover:border-cyan-400/40 transition-all duration-300"
                        >
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600">
                            <IconComponent className="h-5 w-5" />
                          </span>
                          <div>
                            <h4 className="text-base font-black text-[#190b35] leading-tight">{step.title}</h4>
                            <p className="text-xs text-[#3d3157]/70 mt-2 leading-relaxed">
                              {step.copy}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>

              {/* Wallet Mobile App Screenshots */}
              <section className="py-12 bg-white border-b border-[#190b35]/5 overflow-hidden">
                <div className="container-px mx-auto max-w-5xl text-center">
                  <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 justify-items-center">
                    {/* Wallet Overview */}
                    <div className="w-full max-w-[280px] lg:max-w-none group">
                      <div className="overflow-hidden rounded-2xl border border-violet/14 shadow-sm hover:shadow-md hover:border-violet/24 transition-all duration-300 bg-surface">
                        <Image
                          src="/images/wallet-overview.jpg"
                          alt="Digital wallet overview showing linked bank account"
                          width={1024}
                          height={501}
                          className="w-full h-auto object-cover"
                          loading="lazy"
                        />
                      </div>
                    </div>

                    {/* Link Accounts */}
                    <div className="w-full max-w-[280px] lg:max-w-none group">
                      <div className="overflow-hidden rounded-2xl border border-violet/14 shadow-sm hover:shadow-md hover:border-violet/24 transition-all duration-300 bg-surface">
                        <Image
                          src="/images/wallet-link-accounts.jpg"
                          alt="Digital wallet link accounts screen"
                          width={1024}
                          height={491}
                          className="w-full h-auto object-cover"
                          loading="lazy"
                        />
                      </div>
                    </div>

                    {/* Move Money */}
                    <div className="w-full max-w-[280px] lg:max-w-none sm:col-span-2 lg:col-span-1 sm:justify-self-center lg:justify-self-auto group">
                      <div className="overflow-hidden rounded-2xl border border-violet/14 shadow-sm hover:shadow-md hover:border-violet/24 transition-all duration-300 bg-surface w-full max-w-[280px] mx-auto">
                        <Image
                          src="/images/wallet-move-money.jpg"
                          alt="Digital wallet move money screen"
                          width={1024}
                          height={497}
                          className="w-full h-auto object-cover"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Mockup section */}
              <section className="py-20 bg-white border-b border-[#190b35]/5">
                <div className="container-px mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
                  <ProductMockup variant="wallet" />
                  <div className="space-y-6">
                    <h3 className="text-2xl font-black text-[#190b35]">Ecosystem Highlights</h3>
                    <ul className="grid gap-3">
                      {[
                        "Create virtual cards on the fly for web or wallet platforms",
                        "Send and receive funds with a clean mobile wallet experience",
                        "Link accounts instantly for faster onboarding",
                        "Program controls for scale, compliance, and operational confidence"
                      ].map((item) => (
                        <li key={item} className="flex items-center gap-3 rounded-2xl border border-violet/14 bg-white p-4 text-sm font-semibold text-[#3d3157]/[0.78] shadow-sm hover:border-violet/24 transition-colors">
                          <Check className="h-4 w-4 text-[#4bcd3e] shrink-0 stroke-[3px]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8">
                      <a
                        href="https://www.dubhubwallet.com"
                        className={twMerge(premiumButtonLayout, premiumButtonSizes.sm)}
                      >
                        Visit dubhubwallet.com <ArrowRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </section>
              <ChallengesSection challenges={challenges} />
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB CONTENT: REPORTING */}
          {/* ========================================================= */}
          {activeTab === "reporting" && (
            <div className="relative">
              {/* Product overview grid */}
              <section className="relative py-16 sm:py-20 border-b border-[#190b35]/5 bg-white overflow-hidden">

                <div className="container-px relative z-10 mx-auto max-w-7xl grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
                  <div className="space-y-10">
                    <div>
                      <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">Custom POS & Highly-Regulated Integrations</h2>
                      <p className="mt-4 text-body">
                        Flexible data frameworks designed to connect cash-intensive retail setups directly with robust banking and automated compliance workflows.
                      </p>
                    </div>

                    {/* Cannabis Retail POS Support */}
                    <div className="rounded-[1.5rem] border border-violet/14 bg-white p-6 shadow-sm hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(99,102,241,0.12)] hover:border-indigo-400/40 transition-all duration-300">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600">
                          <Layers className="h-5 w-5" />
                        </span>
                        <h3 className="text-lg font-black text-[#190b35]">Cannabis Retail POS Support</h3>
                      </div>
                      <p className="mt-4 text-xs leading-6 text-[#3d3157]/70">
                        Robust frameworks for cash-reconciliation, state compliance pipelines, and customized POS endpoint integrations. Optimized to keep dispensaries compliant at the checkout line.
                      </p>
                    </div>

                    {/* C-Stores Card */}
                    <div className="rounded-[1.5rem] border border-violet/14 bg-white p-6 shadow-sm hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(99,102,241,0.12)] hover:border-indigo-400/40 transition-all duration-300">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600">
                          <Store className="h-5 w-5" />
                        </span>
                        <h3 className="text-lg font-black text-[#190b35]">Convenience Store (C-Stores) Systems</h3>
                      </div>
                      <p className="mt-4 text-xs leading-6 text-[#3d3157]/70">
                        Solutions engineered for fast card transactions, cash management reconciliation, multi-station terminal reporting, and high-frequency store reporting dashboards.
                      </p>
                    </div>

                    {/* Compliance & CTR Card */}
                    <div className="rounded-[1.5rem] border border-violet/14 bg-white p-6 shadow-sm hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(99,102,241,0.12)] hover:border-indigo-400/40 transition-all duration-300">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600">
                          <ShieldCheck className="h-5 w-5" />
                        </span>
                        <h3 className="text-lg font-black text-[#190b35]">Compliance & Automatic CTR Filing</h3>
                      </div>
                      <p className="mt-4 text-xs leading-6 text-[#3d3157]/70">
                        Real-time Currency Transaction Report (CTR) automation, BSA monitoring, and risk indicators to manage regulatory filings dynamically and prevent operational bottlenecks.
                      </p>
                    </div>
                  </div>

                  {/* Dashboard Live Mockup */}
                  <div className="relative">
                    <div className="absolute -inset-4 rounded-[2.5rem] bg-violet/10 blur-3xl opacity-60" />
                    <div className="relative overflow-hidden rounded-[2rem] border border-violet/20 bg-white p-6 shadow-md backdrop-blur-xl">
                      <div className="rounded-xl bg-[#190b35] text-white p-5 font-sans">
                        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                          <div className="flex items-center gap-2">
                            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                            <span className="ml-2 text-[10px] font-bold uppercase tracking-wider text-white/50">POS Workspace v2.0</span>
                          </div>
                          <span className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-wider text-[#10b981] bg-[#10b981]/10 px-2 py-0.5 rounded">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#10b981] animate-ping" />
                            LIVE
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-3 mb-5">
                          <div className="rounded-lg border border-white/5 bg-white/5 p-3">
                            <p className="text-[10px] text-white/40 font-bold uppercase">Compliance Score</p>
                            <p className="text-lg font-black text-[#10b981]">100% Approved</p>
                          </div>
                          <div className="rounded-lg border border-white/5 bg-white/5 p-3">
                            <p className="text-[10px] text-white/40 font-bold uppercase">CTR Filings Today</p>
                            <p className="text-lg font-black text-violet-300">14 Automated</p>
                          </div>
                        </div>

                        <div className="rounded-lg bg-white/5 p-4 border border-white/5 mb-5">
                          <div className="flex items-center justify-between mb-3 text-xs text-white/60">
                            <p className="font-bold">Reconciliation Flow</p>
                            <p className="text-[10px] text-white/40">Last 7 Days</p>
                          </div>
                          <div className="flex items-end justify-between gap-2 h-24 pt-2">
                            {[35, 68, 48, 92, 58, 80, 70].map((height, i) => (
                              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                                <div className="w-full rounded-t bg-gradient-to-t from-violet to-violet-300 transition-all duration-500" style={{ height: `${height * 0.7}px` }} />
                                <span className="text-[8px] text-white/30">Day {i + 1}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="rounded-lg bg-white/5 p-4 border border-white/5 text-[11px]">
                          <p className="text-[10px] text-white/40 font-bold uppercase tracking-wider mb-2">Activity Monitor</p>
                          <div className="space-y-2 font-mono">
                            <div className="flex justify-between border-b border-white/5 pb-1.5">
                              <span className="text-[#10b981]">✓ TX #4928 (Dispensary #1)</span>
                              <span className="text-white/60">$245.50</span>
                            </div>
                            <div className="flex justify-between border-b border-white/5 pb-1.5">
                              <span className="text-[#10b981]">✓ TX #4927 (C-Store #3)</span>
                              <span className="text-white/60">$42.80</span>
                            </div>
                            <div className="flex justify-between border-b border-white/5 pb-1.5">
                              <span className="text-violet-300">⚙ CTR Auto-File #084</span>
                              <span className="text-[#10b981] font-bold">SUCCESS</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 border-t border-[#190b35]/[0.08] pt-4">
                        <p className="text-xs font-black uppercase tracking-wider text-violet">Interactive Mockup Highlights</p>
                        <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-[#3d3157]/[0.78]">
                          <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-violet shrink-0" /> <span>Real-time transaction flow</span></div>
                          <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-violet shrink-0" /> <span>Reconciliation chart</span></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Reporting & Operational Workflows */}
              <section className="py-20 bg-soft border-b border-[#190b35]/5">
                <div className="container-px mx-auto max-w-7xl">
                  <h2 className="heading-section">Reporting Workflows, Reconciliation, & Monitoring</h2>
                  <p className="mt-4 max-w-2xl text-body">How the platform consolidates transaction pipelines, matches ledgers, and detects anomalies dynamically.</p>
                  
                  <div className="mt-12 grid gap-6 md:grid-cols-3">
                    {[
                      {
                        title: "Reconciliation",
                        copy: "Automated matching engine that ties physical sales outputs, card deposits, and cash collections directly with bank ledger records to minimize auditing hours."
                      },
                      {
                        title: "Monitoring",
                        copy: "Dynamic transaction velocity monitoring, risk score evaluation, and automatic AML compliance checks happening synchronously as items are rung up."
                      },
                      {
                        title: "Analytics & Reporting UI",
                        copy: "Bespoke enterprise analytics detailing gross sales, margin distributions, cash-in-transit states, and operational health summaries in elegant downloadable forms."
                      }
                    ].map((step, index) => (
                      <div key={step.title} className="rounded-[1.5rem] border border-violet/14 bg-white p-6 shadow-sm">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-violet/10 text-sm font-black text-violet">
                          {index + 1}
                        </span>
                        <h3 className="mt-4 text-xl font-black">{step.title}</h3>
                        <p className="mt-3 text-sm leading-7 text-[#3d3157]/75">{step.copy}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
              <ChallengesSection challenges={challenges} />
            </div>
          )}

          {/* ========================================================= */}
          {/* UNIFIED CALL-TO-ACTION (CTA) */}
          {/* ========================================================= */}
          <section className="py-20 bg-soft text-[#190b35]">
            <div className="container-px mx-auto max-w-3xl text-center">
              <div className="rounded-[2.5rem] border border-violet/14 bg-white p-10 shadow-lg">
                <h2 className="text-3xl font-black">Tailored for your business ecosystem.</h2>
                <p className="mt-4 text-sm leading-relaxed text-[#3d3157]/70">
                  BEST Financial Technologies designs custom payment solutions tailored to your unique operations. Whether you are building card programs, e-wallets, giving platforms, or POS solutions, our team delivers high-compliance integrations designed to scale.
                </p>
                <div className="mt-8 flex justify-center">
                  <Link href="/contact" suppressHydrationWarning className={twMerge(premiumButtonLayout, premiumButtonSizes.sm)}>
                    Let’s Connect <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Lightbox zoom modal component */}
          {zoomedImage && (
            <div 
              role="dialog"
              aria-modal="true"
              aria-label={zoomedImage.title}
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#050816]/90 backdrop-blur-md p-4 transition-all duration-300 cursor-zoom-out select-none"
              onClick={() => setZoomedImage(null)}
            >
              <button 
                ref={closeButtonRef}
                aria-label="Close image zoom dialog"
                className="absolute top-4 right-4 text-white hover:text-violet transition-colors outline-none focus:ring-2 focus:ring-violet rounded-md p-1"
                onClick={() => setZoomedImage(null)}
              >
                <X className="h-8 w-8" />
              </button>
              <div 
                className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="bg-[#190b35] rounded-t-2xl px-6 py-3 border-t border-x border-white/10 w-full max-w-4xl text-center">
                  <span className="text-white font-black text-sm uppercase tracking-wider">{zoomedImage.title}</span>
                </div>
                <div className="relative overflow-hidden rounded-b-2xl border-b border-x border-white/10 bg-white p-3 max-w-4xl w-full">
                  <Image 
                    src={zoomedImage.src} 
                    alt={zoomedImage.title} 
                    width={1024}
                    height={768}
                    className="w-full h-auto object-contain max-h-[70vh] rounded-lg" 
                  />
                </div>
              </div>
            </div>
          )}

      </motion.div>
    </>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-soft animate-pulse flex items-center justify-center text-violet font-black">Loading products dashboard...</div>}>
      <ProductsPageContent />
    </Suspense>
  );
}
