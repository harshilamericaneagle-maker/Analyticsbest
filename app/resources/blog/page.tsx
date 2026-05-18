import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { resources } from "@/data/resources";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles on payment strategy, embedded payments, ACH, payout rails, hosted checkout, and payment security."
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        badge="Blog"
        title="Practical thinking for payment builders."
        description="Clear guidance for teams designing embedded payment programs, disbursement flows, and modern billing operations."
      />
      <section className="container-px mx-auto grid max-w-7xl gap-4 bg-soft py-20 lg:grid-cols-3">
        {resources.map((post) => (
          <Link
            key={post.slug}
            href={`/resources/blog/${post.slug}`}
            className="group surface-card p-6 transition hover:-translate-y-1 hover:border-violet/35 hover:shadow-[0_20px_50px_rgba(124,58,237,0.12)]"
          >
            <span className="rounded-full bg-violet/10 px-3 py-1 text-xs font-black text-violet">{post.category}</span>
            <h2 className="mt-5 text-2xl font-black text-[#190b35]">{post.title}</h2>
            <p className="mt-3 text-sm leading-6 text-muted-theme">{post.excerpt}</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-violet">
              Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </section>
      <ContactCTA />
    </>
  );
}
