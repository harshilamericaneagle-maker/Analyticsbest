import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { solutions } from "@/data/solutions";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Explore embedded payments, ACH, card processing, PayFac, issuing, Text2Pay, hosted pages, and bill mailing."
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        badge="Solutions"
        title="Payment products that work together as one platform."
        description="Choose focused capabilities or connect the full ecosystem across acceptance, payouts, issuing, statement delivery, and merchant operations."
      />
      <section className="container-px mx-auto grid max-w-7xl gap-4 py-20 sm:grid-cols-2 lg:grid-cols-3">
        {solutions.map((solution) => {
          const Icon = solution.icon;
          return (
            <Link key={solution.slug} href={`/solutions/${solution.slug}`} className="group rounded-[1.5rem] border border-line bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
              <Icon className="h-7 w-7 text-brand-600" />
              <p className="mt-5 text-sm font-bold uppercase tracking-[0.12em] text-muted">{solution.kicker}</p>
              <h2 className="mt-2 text-2xl font-black text-ink">{solution.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{solution.description}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-700">
                Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          );
        })}
      </section>
      <ContactCTA />
    </>
  );
}
