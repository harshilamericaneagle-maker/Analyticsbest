import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HoverLift } from "@/components/animations/HoverLift";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { resources } from "@/data/resources";

export function ResourcesPreview() {
  return (
    <SectionWrapper className="bg-soft">
      <ScrollReveal>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow-violet">Resources</p>
            <h2 className="mt-3 text-3xl font-black text-[#190b35] sm:text-5xl">Insights for payment leaders.</h2>
          </div>
          <Link href="/resources/blog" className="inline-flex items-center gap-2 text-sm font-black text-violet">
            Read the blog <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </ScrollReveal>
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {resources.slice(0, 3).map((post, index) => (
          <ScrollReveal key={post.slug} delay={index * 0.04}>
            <HoverLift className="h-full">
              <Link
                href={`/resources/blog/${post.slug}`}
                className="block h-full surface-card p-6 transition hover:-translate-y-1 hover:border-violet/35 hover:shadow-[0_20px_50px_rgba(124,58,237,0.12)]"
              >
                <span className="rounded-full bg-violet/10 px-3 py-1 text-xs font-black text-violet">{post.category}</span>
                <h3 className="mt-5 text-xl font-black text-[#190b35]">{post.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-theme">{post.excerpt}</p>
                <p className="mt-5 text-sm font-bold text-muted-theme">{post.readTime}</p>
              </Link>
            </HoverLift>
          </ScrollReveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
