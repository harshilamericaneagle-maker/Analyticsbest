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
      <section className="bg-[#070b1d] py-24 text-white">
        <div className="container-px mx-auto grid max-w-7xl gap-5 lg:grid-cols-3">
          {posts.map(([slug, title, excerpt]) => (
            <Link key={slug} href={`/insights/${slug}`} className="rounded-[1.5rem] border border-white/12 bg-white/[0.05] p-7 shadow-soft transition hover:border-aqua/40">
              <p className="text-sm font-black uppercase tracking-[0.16em] text-aqua">Insight</p>
              <h2 className="mt-5 text-2xl font-black">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-white/58">{excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </BestPageShell>
  );
}
