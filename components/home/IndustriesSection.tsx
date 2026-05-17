import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HoverLift } from "@/components/animations/HoverLift";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { industries } from "@/data/industries";

export function IndustriesSection() {
  return (
    <SectionWrapper className="bg-slate-50">
      <ScrollReveal>
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-600">Industries</p>
        <h2 className="mt-3 max-w-3xl text-balance text-3xl font-black text-ink sm:text-5xl">
          Payment workflows for regulated, high-volume, and relationship-driven markets.
        </h2>
      </ScrollReveal>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((item, index) => {
          const Icon = item.icon;
          return (
            <ScrollReveal key={item.title} delay={index * 0.04}>
              <HoverLift className="h-full">
                <Link href={`/industries/${item.slug}`} className="group block h-full rounded-[1.5rem] border border-line bg-white p-6 shadow-sm transition-shadow hover:shadow-soft">
                  <Icon className="h-7 w-7 text-brand-600" />
                  <h3 className="mt-5 text-xl font-black text-ink">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{item.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-700">
                    Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </HoverLift>
            </ScrollReveal>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
