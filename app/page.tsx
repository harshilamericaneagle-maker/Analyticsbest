import { BarChart3, LockKeyhole, ShieldCheck, Zap } from "lucide-react";
import { AnimatedHero } from "@/components/best/AnimatedHero";
import { GatewayCards } from "@/components/best/GatewayCards";
import { ProductPanels } from "@/components/best/ProductPanels";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { AboutBestSection } from "@/components/home/AboutBestSection";
import { CredibilitySection } from "@/components/home/CredibilitySection";
import { SectionWave } from "@/components/best/SectionWave";
import { FinalCta } from "@/components/sections/FinalCta";
import {
  bandContentPad,
  bandContentWrap,
  bandLight,
  bandSectionBase,
  bandTopPad
} from "@/components/best/section-band";

export default function HomePage() {
  return (
    <>
      <AnimatedHero />
      <AboutBestSection />
      <GatewayCards />
      <ProductPanels />
      <CredibilitySection />
      <InfrastructureSection />
      <FinalCta />
    </>
  );
}

function InfrastructureSection() {
  const items = [
    { title: "Compliance posture", icon: ShieldCheck, copy: "CAMS-aware positioning, payment controls, and risk-conscious program design." },
    { title: "Payment intelligence", icon: BarChart3, copy: "Reporting concepts that make transaction activity easier to understand and present." },
    { title: "Secure infrastructure", icon: LockKeyhole, copy: "Program infrastructure designed for trust, uptime, and operational confidence." },
    { title: "Program scalability", icon: Zap, copy: "Flexible payment infrastructure designed to adapt as programs grow." }
  ];

  return (
    <section id="infrastructure" className={`${bandSectionBase} ${bandLight} pb-0 ${bandTopPad}`}>
      <div className={`${bandContentWrap} ${bandContentPad}`}>
        <ScrollReveal className="max-w-3xl">
          <h2 className="heading-section text-balance">A true fintech with experience and agility.</h2>
          <p className="mt-5 text-body">
            A true fintech with experience and agility to get the job done, no matter how large or small. Backed by decades
            of fintech experience, BEST Financial Technologies delivers and supports a diverse range of payment programs.
            Explore what powers our platform.
          </p>
        </ScrollReveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.title}>
                <div className="h-full rounded-[1.5rem] border border-violet/14 bg-white p-6 shadow-[0_12px_40px_rgba(124,58,237,0.08)] transition hover:-translate-y-1 hover:border-violet/28 hover:shadow-[0_20px_50px_rgba(124,58,237,0.12)]">
                  <Icon className="h-8 w-8 text-violet" />
                  <h3 className="mt-5 text-xl font-black">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#3d3157]/[0.68]">{item.copy}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
      <SectionWave tone="band-purple" />
    </section>
  );
}
