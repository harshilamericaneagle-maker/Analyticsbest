import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { solutions } from "@/data/solutions";

export function SolutionDetailPage({ slug }: { slug: string }) {
  const solution = solutions.find((item) => item.slug === slug);
  if (!solution) notFound();
  const Icon = solution.icon;

  return (
    <>
      <PageHero badge={solution.kicker} title={solution.title} description={solution.description} />
      <section className="container-px mx-auto grid max-w-7xl gap-8 bg-soft py-20 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="surface-card p-8">
          <Icon className="h-10 w-10 text-violet" />
          <h2 className="mt-6 text-3xl font-black text-[#190b35]">What you can configure</h2>
          <div className="mt-6 grid gap-4">
            {solution.features.map((feature) => (
              <div key={feature} className="flex gap-3 rounded-2xl bg-[#ebe6f6] p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-violet" />
                <p className="text-sm font-semibold text-[#190b35]">{feature}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="violet-panel p-8">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-violet-200">Business outcomes</p>
          <h2 className="mt-4 text-3xl font-black">Launch with a stronger operating model.</h2>
          <div className="mt-8 grid gap-4">
            {solution.outcomes.map((outcome) => (
              <div key={outcome} className="rounded-2xl border border-white/15 bg-white/10 p-5">
                <p className="font-bold">{outcome}</p>
                <p className="mt-2 text-sm leading-6 text-white/75">
                  Pair configurable product capabilities with the reporting and support practices needed to scale payment operations.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ProcessSteps />
      <ContactCTA />
    </>
  );
}
