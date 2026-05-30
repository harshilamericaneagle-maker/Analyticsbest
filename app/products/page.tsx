import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, AlertTriangle, ShieldCheck, Cpu } from "lucide-react";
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
      
      {/* Problem & Solution Section */}
      <section className="bg-white py-20 text-[#190b35] relative overflow-hidden">
        {/* Subtle decorative glow in background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-violet/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="container-px mx-auto max-w-7xl relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="heading-section">Bridging the Payment Infrastructure Gap</h2>
            <p className="mt-4 text-body">
              Building financial technology is plagued by brittle code, legacy banking rules, and fragmented compliance frameworks. Here is how BEST Financial Technologies solves the most complex payment hurdles.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Pillar 1: Legacy vs Unified */}
            <div className="group relative overflow-hidden rounded-[2rem] border border-violet/14 bg-surface p-8 shadow-sm transition-all duration-300 hover:border-violet/24 hover:shadow-md hover:-translate-y-1.5">
              {/* Problem block */}
              <div className="space-y-3 pb-6 border-b border-[#190b35]/[0.06]">
                <div className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-red-500/10 border border-red-500/20 text-red-600 text-xs font-black uppercase tracking-wider">
                  <AlertTriangle className="h-3.5 w-3.5" /> The Problem
                </div>
                <h3 className="text-xl font-black">Brittle, Siloed Payment Rails</h3>
                <p className="text-xs leading-6 text-[#3d3157]/70">
                  Legacy processors run on completely separate networks. Connecting card issuing, virtual e-wallets, and donation gates requires custom middleware, leading to high maintenance, regular timeouts, and transaction drops.
                </p>
              </div>

              {/* Solution block */}
              <div className="pt-6 space-y-3">
                <div className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-[#4bcd3e]/10 border border-[#4bcd3e]/20 text-[#4bcd3e] text-xs font-black uppercase tracking-wider">
                  <Cpu className="h-3.5 w-3.5" /> The BEST Solution
                </div>
                <h3 className="text-xl font-black text-violet">Unified Payments Core</h3>
                <p className="text-xs leading-6 text-[#3d3157]/70">
                  A modern, single-gateway ecosystem linking issuing banks, processing centers, e-wallets, and POS devices natively. Build virtual card configurations, secure donor checkouts, and payouts on one codebase.
                </p>
              </div>
            </div>

            {/* Pillar 2: Compliance vs CAMS Engine */}
            <div className="group relative overflow-hidden rounded-[2rem] border border-violet/14 bg-surface p-8 shadow-sm transition-all duration-300 hover:border-violet/24 hover:shadow-md hover:-translate-y-1.5">
              {/* Problem block */}
              <div className="space-y-3 pb-6 border-b border-[#190b35]/[0.06]">
                <div className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-red-500/10 border border-red-500/20 text-red-600 text-xs font-black uppercase tracking-wider">
                  <AlertTriangle className="h-3.5 w-3.5" /> The Problem
                </div>
                <h3 className="text-xl font-black">Complex Regulatory & AML Risks</h3>
                <p className="text-xs leading-6 text-[#3d3157]/70">
                  Managing banking relationships, CAMS compliance, and anti-money laundering (AML) controls takes massive overhead. Traditional platforms leave security as an afterthought, leading to audits and shutdowns.
                </p>
              </div>

              {/* Solution block */}
              <div className="pt-6 space-y-3">
                <div className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-[#4bcd3e]/10 border border-[#4bcd3e]/20 text-[#4bcd3e] text-xs font-black uppercase tracking-wider">
                  <ShieldCheck className="h-3.5 w-3.5" /> The BEST Solution
                </div>
                <h3 className="text-xl font-black text-violet">CAMS Certified Guardrails</h3>
                <p className="text-xs leading-6 text-[#3d3157]/70">
                  Designed natively by Bob Frimet, CAMS (Certified Anti-Money Laundering Specialist). Automatic KYB/KYC verification, AML risk-scoring, and compliance reporting built directly into every transaction route.
                </p>
              </div>
            </div>

            {/* Pillar 3: Disconnected Reports vs Real-time Reconciliation */}
            <div className="group relative overflow-hidden rounded-[2rem] border border-violet/14 bg-surface p-8 shadow-sm transition-all duration-300 hover:border-violet/24 hover:shadow-md hover:-translate-y-1.5">
              {/* Problem block */}
              <div className="space-y-3 pb-6 border-b border-[#190b35]/[0.06]">
                <div className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-red-500/10 border border-red-500/20 text-red-600 text-xs font-black uppercase tracking-wider">
                  <AlertTriangle className="h-3.5 w-3.5" /> The Problem
                </div>
                <h3 className="text-xl font-black">Fragmented Offline Auditing</h3>
                <p className="text-xs leading-6 text-[#3d3157]/70">
                  Retail operations, donations, and GPR prepaid card transactions usually end up in different ledgers. Accountants waste endless hours manually aligning CSV files, causing operational delays and data discrepancies.
                </p>
              </div>

              {/* Solution block */}
              <div className="pt-6 space-y-3">
                <div className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-[#4bcd3e]/10 border border-[#4bcd3e]/20 text-[#4bcd3e] text-xs font-black uppercase tracking-wider">
                  <ShieldCheck className="h-3.5 w-3.5" /> The BEST Solution
                </div>
                <h3 className="text-xl font-black text-violet">Automated Reconciliation Engine</h3>
                <p className="text-xs leading-6 text-[#3d3157]/70">
                  Real-time transaction auditing and accounting integration. Your cards, retail outlets, donation panels, and custom wallets feed directly into a centralized dashboard with absolute atomic ledger consistency.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-soft py-20 text-[#190b35]">
        <div className="container-px mx-auto max-w-3xl text-center">
          <div className="rounded-[2rem] border border-violet/14 bg-white p-10 shadow-lg">
            <h2 className="text-3xl font-black">Tailored for your business ecosystem.</h2>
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
