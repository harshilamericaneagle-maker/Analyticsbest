import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Payment Products | Custom Cards, Wallets & Donation Platforms",
  description: "Explore BEST's suite of payment products: Custom Card Programs, Custom Donation Platforms, DubHub E-Wallet, and POS Systems.",
  alternates: {
    canonical: "https://bestfinancialtechnologies.com/products"
  },
  openGraph: {
    title: "Payment Products | BEST Financial Technologies",
    description: "Explore BEST's suite of payment products: Custom Card Programs, Custom Donation Platforms, DubHub E-Wallet, and POS Systems.",
    url: "https://bestfinancialtechnologies.com/products"
  }
};

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
