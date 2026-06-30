import {
  BarChart3,
  CreditCard,
  HeartHandshake,
  Sparkles,
  UserRoundCheck,
  WalletCards,
  Waypoints,
  ShieldCheck
} from "lucide-react";

export const navigation = {
  whoWeAre: [
    {
      title: "Our Story",
      href: "/our-story",
      description: "Experience, compliance leadership, and the BEST mission.",
      icon: Sparkles
    },
    {
      title: "Leadership",
      href: "/our-story?tab=leadership",
      description: "Executive leadership and compliance-minded program guidance.",
      icon: UserRoundCheck
    },
    {
      title: "Timeline",
      href: "/our-story?tab=timeline",
      description: "Explore the evolution of payment technology and the BEST road.",
      icon: Waypoints
    },
    {
      title: "Insights",
      href: "/who-we-are/insights",
      description: "Explore industry perspectives, payment innovation, and compliance updates.",
      icon: ShieldCheck
    }
  ],
  products: [
    {
      title: "Custom Card Programs",
      href: "/products?tab=cards",
      description: "Configurable card ecosystems for loyalty, benefits, and branded financial experiences.",
      icon: CreditCard
    },
    {
      title: "Custom Donation Platforms",
      href: "/products?tab=donations",
      description: "Digital giving flows built for trust, conversion, and donor visibility.",
      icon: HeartHandshake
    },
    {
      title: "DubHub E-Wallet",
      href: "/products?tab=wallet",
      description: "A minimalist wallet with power — virtual cards, transfers, and instant linking.",
      icon: WalletCards
    },
    {
      title: "POS & Reporting Systems",
      href: "/products?tab=reporting",
      description: "Operational dashboards that connect transactions, insights, and performance.",
      icon: BarChart3
    }
  ],
  contact: [{ title: "Let's Connect", href: "/contact", description: "Discuss your payment ecosystem with BEST.", icon: Waypoints }]
};
