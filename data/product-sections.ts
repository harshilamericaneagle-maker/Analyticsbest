import type { ProductSceneVariant } from "@/types/product-scene";

export type ProductSection = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  cta: string;
  scene: ProductSceneVariant;
};

export const productSections: ProductSection[] = [
  {
    id: "custom-cards",
    eyebrow: "Customizable Card Programs",
    title: "Card Programs with Flexibility",
    description:
      "Launch branded prepaid and debit programs with configurable limits, card art, fulfillment workflows, and processor-ready APIs.",
    href: "/products/custom-card-programs",
    cta: "Explore card programs",
    scene: "cards"
  },
  {
    id: "donations",
    eyebrow: "Custom Donation Platforms",
    title: "Donations with Impact.",
    description:
      "Support recurring gifts, campaign pages, and donor-friendly checkout with reporting that keeps finance and fundraising aligned.",
    href: "/products/donation-platforms",
    cta: "Explore donation platforms",
    scene: "donations"
  },
  {
    id: "digital-wallets",
    eyebrow: "DubHub E-Wallet",
    title: "A minimalist wallet with power",
    description:
      "Create virtual cards on the fly, send and receive funds, and link accounts instantly for web or wallet applications.",
    href: "/products/digital-wallets",
    cta: "Explore DubHub E-Wallet",
    scene: "wallet"
  },
  {
    id: "pos-reporting",
    eyebrow: "POS & Reporting Systems",
    title: "Compliance-ready reporting and operational intelligence.",
    description:
      "Connect in-store activity to dashboards, CTR workflows, reconciliation views, and exception queues for cannabis, C-stores, and regulated operators.",
    href: "/products/pos-reporting-systems",
    cta: "Explore POS & reporting",
    scene: "pos"
  }
];
