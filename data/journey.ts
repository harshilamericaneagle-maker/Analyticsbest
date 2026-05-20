import type { LucideIcon } from "lucide-react";
import { Cpu, CreditCard, LayoutDashboard, Network, ShieldCheck, Wallet } from "lucide-react";

export type JourneyMilestone = {
  year: string;
  title: string;
  tagline: string;
  copy: string;
  accent: string;
  icon: LucideIcon;
  glow: string;
};

export const journey: JourneyMilestone[] = [
  {
    year: "1982",
    title: "Computing foundations",
    tagline: "Early technology for commercial operators.",
    copy: "Building personal computers for commercial customers.",
    accent: "#22d3ee",
    glow: "rgba(34, 211, 238, 0.45)",
    icon: Cpu
  },
  {
    year: "1988",
    title: "Payment operations software",
    tagline: "Currency exchange, checks, and money orders.",
    copy: "Built software to help currency exchanges manage their business, including check cashing, money orders, and daily operations.",
    accent: "#38bdf8",
    glow: "rgba(56, 189, 248, 0.4)",
    icon: CreditCard
  },
  {
    year: "2013",
    title: "The Perfect Processor",
    tagline: "Prepaid card program management at scale.",
    copy: "Merged to form TPP — card program manager and issuing processor with one million cards issued.",
    accent: "#818cf8",
    glow: "rgba(129, 140, 248, 0.42)",
    icon: Wallet
  },
  {
    year: "2016",
    title: "Track-N-Pay",
    tagline: "High-risk payment innovation with controls.",
    copy: "Created TandP LLC (Track-N-Pay) — processing in excess of $10M per month at peak.",
    accent: "#a78bfa",
    glow: "rgba(167, 139, 250, 0.42)",
    icon: ShieldCheck
  },
  {
    year: "2021",
    title: "Dub Hub e-wallet",
    tagline: "Digital wallet infrastructure for skilled games.",
    copy: "Created Dub Hub LLC to operate an e-wallet payment solution for the skilled games industry.",
    accent: "#2dd4bf",
    glow: "rgba(45, 212, 191, 0.38)",
    icon: LayoutDashboard
  },
  {
    year: "2026",
    title: "Modern fintech ecosystem",
    tagline: "Scalable infrastructure for what comes next.",
    copy: "Continuing the mission to innovate, empower, and deliver payment solutions that drive success.",
    accent: "#c084fc",
    glow: "rgba(192, 132, 252, 0.48)",
    icon: Network
  }
];

export const journeyYears = journey.map((item) => item.year);
