import type { Metadata } from "next";
import { ProductsPageHero } from "@/components/products/ProductsPageHero";

export const metadata: Metadata = {
  title: "Products",
  description: "BEST Financial Technologies product areas — cards, wallets, donations, POS reporting, and compliance."
};

export default function ProductsPage() {
  return (
    <>
      <ProductsPageHero />
      
      {/* 
        NOTE: The bottom part of the page may not be Bob's wording. 
        It has been temporarily removed and marked as pending Bob's final confirmation.
      */}
      <section className="bg-soft py-20 text-[#190b35]">
        <div className="container-px mx-auto max-w-3xl text-center">
          <div className="rounded-[1.5rem] border border-dashed border-violet/30 bg-white/50 p-8 shadow-sm">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Awaiting Review</p>
            <h2 className="mt-4 text-2xl font-black">Bottom Section Copy Pending Bob Confirmation</h2>
            <p className="mt-4 text-sm leading-relaxed text-[#3d3157]/70">
              The detailed product showcase sections are temporarily hidden and marked as pending Bob's confirmation. Once the approved copy is confirmed, the visual sections will be re-enabled.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
