"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, AlertTriangle, ShieldCheck } from "lucide-react";
import { ProductsPageHero } from "@/components/products/ProductsPageHero";
import { ProductFloatingStage } from "@/components/products/ProductFloatingStage";
import { sceneToPanelVisual } from "@/components/products/product-visual-map";
import { productSections } from "@/data/product-sections";
import { productProblemsSolutions } from "@/data/product-problems-solutions";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { twMerge } from "tailwind-merge";

function ChallengeCard({ 
  problemTitle, 
  problemDesc, 
  solutionTitle, 
  solutionDesc 
}: { 
  problemTitle: string; 
  problemDesc: string; 
  solutionTitle: string; 
  solutionDesc: string; 
}) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      onClick={() => setIsFlipped(!isFlipped)}
      className="group h-[320px] w-full [perspective:1000px] cursor-pointer"
    >
      <div 
        className={twMerge(
          "relative h-full w-full rounded-[2rem] shadow-sm transition-all duration-700 [transform-style:preserve-3d] select-none",
          isFlipped ? "[transform:rotateY(180deg)]" : ""
        )}
      >
        {/* Front: Problem Card */}
        <div className="absolute inset-0 h-full w-full rounded-[2rem] border border-red-500/14 bg-white p-6 [backface-visibility:hidden] flex flex-col justify-between hover:border-red-500/30 transition-colors shadow-[0_8px_30px_rgb(239,68,68,0.01)]">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-1.5 h-7 px-3 rounded-full bg-red-500/10 border border-red-500/20 text-red-600 text-[10px] font-black uppercase tracking-wider">
              <AlertTriangle className="h-3 w-3" /> The Challenge
            </div>
            <h4 className="text-base font-black text-[#190b35] leading-snug">{problemTitle}</h4>
            <p className="text-xs leading-6 text-[#3d3157]/70">{problemDesc}</p>
          </div>
          
          <div className="flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-violet/60 select-none">
            <span>Decode solution</span> <ArrowRight className="h-3 w-3 animate-pulse" />
          </div>
        </div>

        {/* Back: Solution Card */}
        <div className="absolute inset-0 h-full w-full rounded-[2rem] border border-[#4bcd3e]/20 bg-white p-6 [transform:rotateY(180deg)] [backface-visibility:hidden] flex flex-col justify-between transition-colors shadow-[0_12px_40px_rgba(75,205,62,0.02)] shadow-inner">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-1.5 h-7 px-3 rounded-full bg-[#4bcd3e]/10 border border-[#4bcd3e]/20 text-[#4bcd3e] text-[10px] font-black uppercase tracking-wider">
              <ShieldCheck className="h-3 w-3" /> The BEST Solution
            </div>
            <h4 className="text-base font-black text-violet leading-snug">{solutionTitle}</h4>
            <p className="text-xs leading-6 text-[#3d3157]/70">{solutionDesc}</p>
          </div>

          <div className="flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-[#4bcd3e] select-none">
            <span>View challenge</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <>
      <ProductsPageHero />
      
      {productSections.map((section, idx) => {
        const visual = sceneToPanelVisual(section.scene);
        const isEven = idx % 2 === 0;
        
        // Find specific problems/solutions for this product
        const challengesPillar = productProblemsSolutions.find(
          (pillar) => pillar.productId === section.id
        );
        const challenges = challengesPillar ? challengesPillar.challenges : [];

        return (
          <section 
            key={section.id} 
            className={twMerge(
              "py-20 text-[#190b35] relative overflow-hidden border-b border-[#190b35]/5",
              isEven ? "bg-white" : "bg-soft"
            )}
          >
            {/* Background glowing decorations */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-violet/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="container-px mx-auto max-w-7xl relative z-10">
              
              {/* Product Info Block */}
              <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center mb-16">
                
                {/* Product Content Column */}
                <div className={twMerge("space-y-6", isEven ? "" : "lg:order-2")}>
                  <span className="text-xs font-black uppercase tracking-[0.16em] text-violet">
                    {section.eyebrow}
                  </span>
                  <h2 className="heading-section leading-tight">
                    {section.title}
                  </h2>
                  <p className="text-body max-w-xl">
                    {section.description}
                  </p>
                  <div className="pt-2">
                    <Link 
                      href={section.href} 
                      className={twMerge(premiumButtonLayout, premiumButtonSizes.sm)}
                    >
                      {section.cta} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                {/* Product 3D/Visual Column */}
                <div className={twMerge("flex justify-center", isEven ? "" : "lg:order-1")}>
                  <ProductFloatingStage 
                    visual={visual} 
                    className="w-full max-w-md min-h-[300px]" 
                  />
                </div>

              </div>

              {/* Problems & Solutions Decoders Grid */}
              <div className="border-t border-[#190b35]/[0.08] pt-12">
                <div className="mb-10 text-center lg:text-left">
                  <h3 className="text-xl font-black text-[#190b35]">
                    Operational Challenges & Solutions
                  </h3>
                  <p className="text-xs text-[#3d3157]/70 mt-2">
                    Explore the most common hurdles for {section.eyebrow} and how the BEST ecosystem resolves them.
                  </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {challenges.map((challenge) => (
                    <ChallengeCard 
                      key={challenge.problemId}
                      problemTitle={challenge.problemTitle}
                      problemDesc={challenge.problemDesc}
                      solutionTitle={challenge.solutionTitle}
                      solutionDesc={challenge.solutionDesc}
                    />
                  ))}
                </div>
              </div>

            </div>
          </section>
        );
      })}

      {/* Bottom CTA Section */}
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
