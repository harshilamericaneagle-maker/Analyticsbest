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
    <section className="container-px mx-auto max-w-7xl bg-soft py-20 sm:py-24">
      <ScrollReveal>
        <p className="eyebrow-violet">{eyebrow}</p>
        <div className="mt-3 grid gap-4 lg:grid-cols-[0.8fr_1fr] lg:items-end">
          <h2 className="text-balance text-3xl font-black text-[#190b35] sm:text-5xl">{title}</h2>
          <p className="text-pretty text-base leading-7 text-muted-theme">{description}</p>
        </div>
      </ScrollReveal>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <ScrollReveal key={item.title} delay={index * 0.04}>
            <IconCard {...item} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
