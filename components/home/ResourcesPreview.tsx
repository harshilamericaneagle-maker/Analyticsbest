import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HoverLift } from "@/components/animations/HoverLift";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { resources } from "@/data/resources";

export function ResourcesPreview() {
  return (
    <SectionWrapper>
      <ScrollReveal>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-600">Resources</p>
            <h2 className="mt-3 text-3xl font-black text-ink sm:text-5xl">Insights for payment leaders.</h2>
          </div>
          <Link href="/resources/blog" className="inline-flex items-center gap-2 text-sm font-bold text-brand-700">
            Read the blog <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </ScrollReveal>
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {resources.slice(0, 3).map((post, index) => (
          <ScrollReveal key={post.slug} delay={index * 0.04}>
            <HoverLift className="h-full">
              <Link href={`/resources/blog/${post.slug}`} className="block h-full rounded-[1.5rem] border border-line bg-white p-6 shadow-sm transition-shadow hover:shadow-soft">
                <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">{post.category}</span>
                <h3 className="mt-5 text-xl font-black text-ink">{post.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{post.excerpt}</p>
                <p className="mt-5 text-sm font-bold text-muted">{post.readTime}</p>
              </Link>
            </HoverLift>
          </ScrollReveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
