import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HoverLift } from "@/components/animations/HoverLift";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { industries } from "@/data/industries";

export function IndustriesSection() {
  return (
    <SectionWrapper className="bg-soft">
      <ScrollReveal>
        <p className="eyebrow-violet">Industries</p>
        <h2 className="mt-3 max-w-3xl text-balance text-3xl font-black text-[#190b35] sm:text-5xl">
          Payment workflows for regulated, high-volume, and relationship-driven markets.
        </h2>
      </ScrollReveal>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((item, index) => {
          const Icon = item.icon;
          return (
            <ScrollReveal key={item.title} delay={index * 0.04}>
              <HoverLift className="h-full">
                <Link
                  href={`/industries/${item.slug}`}
                  className="group block h-full surface-card p-6 transition hover:-translate-y-1 hover:border-violet/35 hover:shadow-[0_20px_50px_rgba(124,58,237,0.12)]"
                >
                  <Icon className="h-7 w-7 text-violet" />
                  <h3 className="mt-5 text-xl font-black text-[#190b35]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-theme">{item.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-violet">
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
