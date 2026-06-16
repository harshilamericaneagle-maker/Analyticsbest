"use client";

import { SectionWave } from "@/components/best/SectionWave";
import { bandContentPad, bandContentWrap, bandLight, bandSectionBase, bandTopPad } from "@/components/best/section-band";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { AnimatedSectionBg } from "@/components/ui/AnimatedSectionBg";
import { HeroSlideshow } from "@/components/best/HeroSlideshow";


export function AboutBestSection() {
  return (
    <section id="about-best" className={`${bandSectionBase} ${bandLight} pb-20 ${bandTopPad}`}>
      <AnimatedSectionBg />
      <div className={`${bandContentWrap} ${bandContentPad}`}>
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
          <ScrollReveal className="max-w-xl">
            <h2 className="heading-section text-balance">A true fintech with experience and flexibility.</h2>
            <p className="mt-6 text-body leading-relaxed sm:text-lg">
              With the experience and flexibility to get the job done, no matter the scale, BEST Financial Technologies delivers and supports a diverse range of payment programs. Backed by decades of hands-on expertise, we empower teams to launch compliant, reliable, and scalable financial products.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.2} className="w-full">
            <HeroSlideshow />
          </ScrollReveal>
        </div>
      </div>
      <SectionWave tone="band-purple" />
    </section>
  );
}
