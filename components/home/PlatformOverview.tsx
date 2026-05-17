import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { IconCard } from "@/components/sections/IconCard";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { platformCards } from "@/data/solutions";

export function PlatformOverview() {
  return (
    <SectionWrapper>
      <ScrollReveal>
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-600">Platform overview</p>
        <div className="mt-3 grid gap-4 lg:grid-cols-[0.8fr_1fr] lg:items-end">
          <h2 className="text-balance text-3xl font-black text-ink sm:text-5xl">One platform for payment acceptance, payouts, and billing.</h2>
          <p className="text-pretty text-base leading-7 text-muted">
            Connect the experiences customers see with the back-office controls your teams need: reconciliation, risk,
            settlement, reporting, and support.
          </p>
        </div>
      </ScrollReveal>
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {platformCards.map((card, index) => (
          <ScrollReveal key={card.title} delay={index * 0.06}>
            <IconCard {...card} />
          </ScrollReveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
