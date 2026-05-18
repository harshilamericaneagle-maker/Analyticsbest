import type { Metadata } from "next";
import { productSections } from "@/data/product-sections";
import { ProductsPageHero } from "@/components/products/ProductsPageHero";
import { ProductShowcaseSection } from "@/components/products/ProductShowcaseSection";
import { ProductsEcosystemCTA } from "@/components/products/ProductsEcosystemCTA";

export const metadata: Metadata = {
  title: "Products",
  description: "BEST Financial Technologies product areas — cards, wallets, donations, POS reporting, and compliance."
};

export default function ProductsPage() {
  return (
    <>
      <ProductsPageHero />
      {productSections.map((section, index) => (
        <ProductShowcaseSection key={section.id} section={section} reversed={index % 2 === 1} />
      ))}
      <ProductsEcosystemCTA />
    </>
  );
}
