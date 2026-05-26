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
      title: "Leadership Team",
      href: "/our-story#leadership",
      description: "Executive leadership and compliance-minded program guidance.",
      icon: UserRoundCheck
    },
    {
      title: "Trust & Innovation",
      href: "/our-story#trust",
      description: "Compliance-minded payment infrastructure built on speed and security.",
      icon: ShieldCheck
    },
    {
      title: "Timeline / Company Journey",
      href: "/our-story#timeline",
      description: "Explore the evolution of payment technology and the BEST road.",
      icon: Waypoints
    }
  ],
  products: [
    {
      title: "Custom Card Programs",
      href: "/products/custom-card-programs",
      description: "Configurable card ecosystems for loyalty, benefits, and branded financial experiences.",
      icon: CreditCard
    },
    {
      title: "Custom Donation Platforms",
      href: "/products/custom-donation-platforms",
      description: "Digital giving flows built for trust, conversion, and donor visibility.",
      icon: HeartHandshake
    },
    {
      title: "DubHub E-Wallet",
      href: "/products/dubhub-ewallet",
      description: "A minimalist wallet with power — virtual cards, transfers, and instant linking.",
      icon: WalletCards
    },
    {
      title: "POS & Reporting Systems",
      href: "/products/pos-reporting-systems",
      description: "Operational dashboards that connect transactions, insights, and performance.",
      icon: BarChart3
    }
  ],
  contact: [{ title: "Let's Connect!", href: "/contact", description: "Discuss your payment ecosystem with BEST.", icon: Waypoints }]
};
