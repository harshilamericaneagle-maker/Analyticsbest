import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { IconCard } from "@/components/sections/IconCard";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { productEcosystem } from "@/data/solutions";

export function SolutionCards() {
  return (
    <SectionWrapper className="bg-gradient-to-b from-white to-brand-50/60">
      <ScrollReveal>
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-600">Product ecosystem</p>
        <h2 className="mt-3 max-w-3xl text-balance text-3xl font-black text-ink sm:text-5xl">
          A complete toolkit for money movement and billing.
        </h2>
      </ScrollReveal>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {productEcosystem.map((item, index) => (
          <ScrollReveal key={item.title} delay={index * 0.03}>
            <IconCard title={item.title} description="Configure this capability as a standalone product or as part of a unified payment workflow." icon={item.icon} />
          </ScrollReveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
