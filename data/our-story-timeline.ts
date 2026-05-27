import type { LucideIcon } from "lucide-react";
import {
  Building2,
  Cpu,
  CreditCard,
  Landmark,
  LayoutDashboard,
  Network,
  ShieldCheck,
  Wallet
} from "lucide-react";

export type OurStoryMilestone = {
  year: string;
  badge: string;
  title: string;
  description: string;
  icon: LucideIcon;
  accent: string;
  glow: string;
};

export const ourStoryTimelineHeadline = "A Payment Journey Shaped by Experience";

export const ourStoryTimelineSubtitle =
  "From early commercial technology to modern card, wallet, donation, and reporting ecosystems — BEST's journey reflects decades of payment experience shaped for the future.";

export const ourStoryTimeline: OurStoryMilestone[] = [
  {
    year: "1982",
    badge: "Foundation",
    title: "Technology Foundation",
    description:
      "BEST began with commercial technology experience, building personal computers for business customers.",
    icon: Cpu,
    accent: "#22d3ee",
    glow: "rgba(34, 211, 238, 0.42)"
  },
  {
    year: "1988",
    badge: "Operations",
    title: "Payment Operations Experience",
    description:
      "Expanded into payment-related operations, strengthening practical knowledge of cash, cards, and business transaction workflows.",
    icon: CreditCard,
    accent: "#38bdf8",
    glow: "rgba(56, 189, 248, 0.38)"
  },
  {
    year: "1995",
    badge: "Growth",
    title: "Commercial Systems Scale",
    description:
      "Deepened commercial systems work and operational tooling that supported growing payment-adjacent business needs.",
    icon: Building2,
    accent: "#60a5fa",
    glow: "rgba(96, 165, 250, 0.38)"
  },
  {
    year: "2005",
    badge: "Software",
    title: "Payment Software Maturity",
    description:
      "Built and refined software for currency exchange, checks, money orders, and day-to-day operator workflows.",
    icon: Landmark,
    accent: "#94a3b8",
    glow: "rgba(148, 163, 184, 0.35)"
  },
  {
    year: "2013",
    badge: "Digital Shift",
    title: "Digital Payment Direction",
    description:
      "The business direction evolved toward modern payment systems, digital access, and more flexible financial technology models.",
    icon: Wallet,
    accent: "#818cf8",
    glow: "rgba(129, 140, 248, 0.4)"
  },
  {
    year: "2016",
    badge: "Infrastructure",
    title: "Compliance-Minded Infrastructure",
    description:
      "A stronger focus on risk awareness, control visibility, and compliance-driven payment program design shaped the next phase.",
    icon: ShieldCheck,
    accent: "#a78bfa",
    glow: "rgba(167, 139, 250, 0.4)"
  },
  {
    year: "2021",
    badge: "Expansion",
    title: "Platform Expansion",
    description:
      "Wallets, donation platforms, POS reporting, and operational systems became part of a broader fintech infrastructure vision.",
    icon: LayoutDashboard,
    accent: "#2dd4bf",
    glow: "rgba(45, 212, 191, 0.36)"
  },
  {
    year: "2026",
    badge: "Ecosystem",
    title: "Modern Payment Ecosystem",
    description:
      "BEST Financial Technologies now brings card programs, digital wallets, donation platforms, reporting, and compliance-aware systems into one scalable ecosystem.",
    icon: Network,
    accent: "#c084fc",
    glow: "rgba(192, 132, 252, 0.45)"
  }
];
