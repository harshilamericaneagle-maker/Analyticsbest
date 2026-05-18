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
    eyebrow: "Custom Card Programs",
    title: "Rotating card stacks with program-ready controls.",
    description:
      "Launch branded prepaid and debit programs with configurable limits, card art, fulfillment workflows, and processor-ready APIs.",
    href: "/products/custom-card-programs",
    cta: "Explore card programs",
    scene: "cards"
  },
  {
    id: "digital-wallets",
    eyebrow: "Digital Wallets",
    title: "A 3D wallet experience built for everyday money movement.",
    description:
      "Give customers balance visibility, transfers, and branded wallet surfaces with the operational tooling your team needs behind the scenes.",
    href: "/products/digital-wallets",
    cta: "Explore digital wallets",
    scene: "wallet"
  },
  {
    id: "donations",
    eyebrow: "Donation Platforms",
    title: "Glowing donation flows with heart-led giving moments.",
    description:
      "Support recurring gifts, campaign pages, and donor-friendly checkout with reporting that keeps finance and fundraising aligned.",
    href: "/products/donation-platforms",
    cta: "Explore donation platforms",
    scene: "donations"
  },
  {
    id: "pos-reporting",
    eyebrow: "POS & Reporting Systems",
    title: "Terminal intelligence paired with live analytics panels.",
    description:
      "Connect in-store activity to dashboards, settlement views, and exception queues so operators can act on payment data immediately.",
    href: "/products/pos-reporting-systems",
    cta: "Explore POS & reporting",
    scene: "pos"
  },
  {
    id: "security",
    eyebrow: "Security & Compliance",
    title: "Shielded infrastructure with encrypted payment tunnels.",
    description:
      "Risk-aware architecture, audit-friendly controls, and compliance-minded workflows designed for teams managing sensitive money movement.",
    href: "/contact",
    cta: "Talk to our team",
    scene: "security"
  }
];
