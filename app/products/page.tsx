import type { Metadata } from "next";
import { ProductPanels } from "@/components/best/ProductPanels";
import { BestPageShell } from "@/components/best/PageShell";

export const metadata: Metadata = {
  title: "Products",
  description: "BEST Financial Technologies product areas."
};

export default function ProductsPage() {
  return (
    <>
      <BestPageShell eyebrow="Products" title="Four connected product lines for modern payment ecosystems." description="Custom cards, donation platforms, wallets, and POS reporting systems presented as a motion-driven fintech product layer." />
      <ProductPanels />
    </>
  );
}
