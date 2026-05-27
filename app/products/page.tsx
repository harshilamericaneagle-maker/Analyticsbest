import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductsPageHero } from "@/components/products/ProductsPageHero";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { twMerge } from "tailwind-merge";

export const metadata: Metadata = {
  title: "Products",
  description: "BEST Financial Technologies product areas — cards, wallets, donations, POS reporting, and compliance."
};

export default function ProductsPage() {
  return (
    <>
      <ProductsPageHero />
      
      <section className="bg-soft py-20 text-[#190b35]">
        <div className="container-px mx-auto max-w-3xl text-center">
          <div className="rounded-[2rem] border border-violet/14 bg-white p-10 shadow-lg">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Enterprise Systems</p>
            <h2 className="mt-4 text-3xl font-black">Tailored for your business ecosystem.</h2>
            <p className="mt-4 text-sm leading-relaxed text-[#3d3157]/70">
              BEST Financial Technologies designs custom payment solutions tailored to your unique operations. Whether you are building card programs, e-wallets, giving platforms, or POS solutions, our team delivers high-compliance integrations designed to scale.
            </p>
            <div className="mt-8 flex justify-center">
              <Link href="/contact" className={twMerge(premiumButtonLayout, premiumButtonSizes.sm)}>
                Let’s Connect <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
