import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { solutions } from "@/data/solutions";

export const metadata: Metadata = {
  title: "Payment Solutions | Embedded Payments, Card Issuing & ACH",
  description: "Explore embedded payments, ACH, card issuing, payment facilitation, card processing, text-to-pay, hosted payment pages, and bill printing.",
  alternates: {
    canonical: "https://bestfinancialtechnologies.com/solutions"
  },
  openGraph: {
    title: "Payment Solutions | BEST Financial Technologies",
    description: "Explore embedded payments, ACH, card issuing, payment facilitation, card processing, text-to-pay, hosted payment pages, and bill printing.",
    url: "https://bestfinancialtechnologies.com/solutions"
  }
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        badge="Solutions"
        title="Payment products that work together as one platform."
        description="Choose focused capabilities or connect the full ecosystem across acceptance, payouts, issuing, statement delivery, and merchant operations."
      />
      <section className="container-px mx-auto grid max-w-7xl gap-4 bg-soft py-20 sm:grid-cols-2 lg:grid-cols-3">
        {solutions.map((solution) => {
          const Icon = solution.icon;
          return (
            <Link
              key={solution.slug}
              href={`/solutions/${solution.slug}`}
              className="group surface-card p-6 transition hover:-translate-y-1 hover:border-violet/35 hover:shadow-[0_20px_50px_rgba(124,58,237,0.12)]"
            >
              <Icon className="h-7 w-7 text-violet" />
              <p className="mt-5 text-sm font-black uppercase tracking-[0.12em] text-muted-theme">{solution.kicker}</p>
              <h2 className="mt-2 text-2xl font-black text-[#190b35]">{solution.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted-theme">{solution.description}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-violet">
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
