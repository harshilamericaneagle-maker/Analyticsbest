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
          <h2 className="heading-section text-balance">A true fintech with experience and agility.</h2>
          <p className="mt-5 text-body sm:text-lg">
            A true fintech with experience and agility to get the job done, no matter how large or small. Backed by decades
            of fintech experience, BEST Financial Technologies delivers and supports a diverse range of payment programs.
            Explore what powers our platform.
          </p>
        </ScrollReveal>
      </div>
      <SectionWave tone="band-purple" />
    </section>
  );
}
