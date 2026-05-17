import { BarChart3, BookOpenText, CreditCard, HeartHandshake, Newspaper, Sparkles, WalletCards, Waypoints } from "lucide-react";

export const navigation = {
  about: [
    { title: "Our Story", href: "/our-story", description: "Experience, compliance leadership, and the BEST mission.", icon: Sparkles },
    { title: "Insights", href: "/insights", description: "Payment technology thinking and implementation guidance.", icon: BookOpenText },
    { title: "News", href: "/news", description: "Company updates, launches, and press notes.", icon: Newspaper }
  ],
  products: [
    {
      title: "Custom Card Programs",
      href: "/products/custom-card-programs",
      description: "Configurable card ecosystems for loyalty, benefits, and branded financial experiences.",
      icon: CreditCard
    },
    {
      title: "Donation Platforms",
      href: "/products/donation-platforms",
      description: "Digital giving flows built for trust, conversion, and donor visibility.",
      icon: HeartHandshake
    },
    {
      title: "Digital Wallets",
      href: "/products/digital-wallets",
      description: "Wallet-ready payment experiences for stored value, disbursements, and engagement.",
      icon: WalletCards
    },
    {
      title: "POS & Reporting Systems",
      href: "/products/pos-reporting-systems",
      description: "Operational dashboards that connect transactions, insights, and performance.",
      icon: BarChart3
    }
  ],
  contact: [{ title: "Contact", href: "/contact", description: "Start the conversation with BEST.", icon: Waypoints }]
};
