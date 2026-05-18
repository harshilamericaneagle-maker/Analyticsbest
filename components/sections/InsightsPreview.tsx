import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

const cards = [
  ["Card programs", "How custom card ecosystems can become brand, loyalty, and distribution channels."],
  ["Wallet strategy", "What modern wallet experiences need to feel useful instead of ornamental."],
  ["Donation platforms", "Designing giving flows around speed, trust, reporting, and donor confidence."]
] as const;

export function InsightsPreview() {
  return (
    <section id="insights" className="relative overflow-hidden bg-[#ebe6f6] py-24 text-[#190b35] sm:py-28">
      <div className="container-px mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <ScrollReveal>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Insights</p>
            <h2 className="mt-4 text-4xl font-black sm:text-5xl">Thinking for payment operators.</h2>
          </ScrollReveal>
          <Link href="/insights" className="inline-flex items-center gap-2 font-black text-violet">
            View insights <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {cards.map(([title, copy]) => (
            <Link
              key={title}
              href="/insights"
              className="rounded-[1.5rem] border border-violet/14 bg-white p-7 shadow-none transition hover:-translate-y-1 hover:border-violet/40"
            >
              <Sparkles className="h-7 w-7 text-violet" />
              <h3 className="mt-5 text-2xl font-black">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#3d3157]/[0.68]">{copy}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
