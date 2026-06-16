import type { LucideIcon } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { IconCard } from "@/components/sections/IconCard";

export function FeatureGrid({
  eyebrow,
  title,
  description,
  items
}: {
  eyebrow: string;
  title: string;
  description: string;
  items: { title: string; description: string; icon: LucideIcon }[];
}) {
  return (
    <section className="container-px mx-auto max-w-7xl bg-soft py-24 sm:py-28 lg:py-32">
      <ScrollReveal>
        <p className="eyebrow-violet">{eyebrow}</p>
        <div className="mt-4 grid gap-6 lg:grid-cols-[0.8fr_1fr] lg:items-end">
          <h2 className="heading-section text-balance">{title}</h2>
          <p className="max-w-xl text-pretty text-base leading-relaxed text-muted-theme">{description}</p>
        </div>
      </ScrollReveal>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <ScrollReveal key={item.title} delay={index * 0.1}>
            <IconCard {...item} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
