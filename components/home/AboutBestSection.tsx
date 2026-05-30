"use client";

import { SectionWave } from "@/components/best/SectionWave";
import { bandContentPad, bandContentWrap, bandLight, bandSectionBase, bandTopPad } from "@/components/best/section-band";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { AnimatedSectionBg } from "@/components/ui/AnimatedSectionBg";


export function AboutBestSection() {
  return (
    <section id="about-best" className={`${bandSectionBase} ${bandLight} pb-20 ${bandTopPad}`}>
      <AnimatedSectionBg />
      <div className={`${bandContentWrap} ${bandContentPad}`}>
        <ScrollReveal className="max-w-3xl">
          <h2 className="heading-section text-balance">A true fintech with experience and flexibility.</h2>
          <p className="mt-5 text-body sm:text-lg">
            With the experience and flexibility to get the job done, no matter the scale, BEST Financial Technologies delivers and supports a diverse range of payment programs. Backed by decades of hands-on expertise, we empower teams to launch compliant, reliable, and scalable financial products.
          </p>
        </ScrollReveal>
      </div>
      <SectionWave tone="band-purple" />
    </section>
  );
}
