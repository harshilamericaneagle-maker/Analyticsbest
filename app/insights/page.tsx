import type { Metadata } from "next";
import Link from "next/link";
import { BestPageShell } from "@/components/best/PageShell";

export const metadata: Metadata = {
  title: "Insights",
  description: "Insights for custom card programs, digital wallets, donation platforms, and payment technology."
};

const posts = [
  ["card-program-strategy", "Designing Card Programs for Brand Utility", "How payment cards can become engagement, incentive, and value-delivery systems."],
  ["wallet-experience", "What Digital Wallets Need to Feel Useful", "Practical UX and payment considerations for wallet-led experiences."],
  ["donation-conversion", "Donation Flows Built for Trust", "How design, reporting, and payment clarity influence donor confidence."]
];

export default function InsightsPage() {
  return (
    <BestPageShell eyebrow="Insights" title="Payment thinking for modern operators." description="A content-ready insights hub for BEST articles, thought leadership, and client education.">
      <section className="bg-soft py-24 text-[#190b35]">
        <div className="container-px mx-auto grid max-w-7xl gap-5 lg:grid-cols-3">
          {posts.map(([slug, title, excerpt]) => (
            <Link
              key={slug}
              href={`/insights/${slug}`}
              className="surface-card p-7 transition hover:-translate-y-1 hover:border-violet/35 hover:shadow-[0_20px_50px_rgba(124,58,237,0.12)]"
            >
              <p className="eyebrow-violet">Insight</p>
              <h2 className="mt-5 text-2xl font-black">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-muted-theme">{excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </BestPageShell>
  );
}
