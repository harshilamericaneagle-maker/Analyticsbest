import { Building2, HeartHandshake, Landmark, Store, Stethoscope, WalletCards } from "lucide-react";

export const industries = [
  {
    slug: "fintechs",
    title: "FinTechs",
    description: "Infrastructure for payment products, embedded wallets, card programs, and fast-moving financial teams.",
    icon: WalletCards
  },
  {
    slug: "saas-platforms",
    title: "SaaS Platforms",
    description: "Payments, onboarding, and monetization tools that sit naturally inside vertical software.",
    icon: Building2
  },
  {
    slug: "nonprofits",
    title: "Nonprofits",
    description: "Donation, pledge, event, and recurring giving experiences designed for trust and simplicity.",
    icon: HeartHandshake
  },
  {
    slug: "government",
    title: "Government",
    description: "Secure citizen payment workflows for fees, utilities, permits, taxes, and public services.",
    icon: Landmark
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    description: "Patient-friendly payment options, statement delivery, and controlled workflows for care organizations.",
    icon: Stethoscope
  },
  {
    slug: "retail-businesses",
    title: "Retail Businesses",
    description: "Flexible acceptance and payout tools for commerce teams with online and operational complexity.",
    icon: Store
  }
];
