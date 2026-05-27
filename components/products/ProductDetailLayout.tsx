import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BestPageShell } from "@/components/best/PageShell";
import { ProductMockup } from "@/components/ui/ProductMockup";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { site } from "@/data/site";
import { twMerge } from "tailwind-merge";

type Step = { title: string; copy: string };

type ProductDetailLayoutProps = {
  title: string;
  subtitle?: string;
  description: string;
  variant: "cards" | "donations" | "wallet" | "reporting";
  imageSrc?: string;
  highlights: string[];
  steps?: Step[];
  footerNote?: string;
  topics?: string[];
  isDraft?: boolean;
  draftTitle?: string;
  draftMessage?: string;
};

export function ProductDetailLayout({
  title,
  subtitle,
  description,
  variant,
  imageSrc,
  highlights,
  steps,
  footerNote,
  topics,
  isDraft = false,
  draftTitle,
  draftMessage
}: ProductDetailLayoutProps) {
  return (
    <>
      <BestPageShell eyebrow={isDraft ? "Product Draft Framework" : "Product"} title={title} description={subtitle ?? description} />
      {isDraft && (
        <section className="bg-soft border-y border-violet/14 py-4">
          <div className="container-px mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet/10 text-violet">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </span>
              <div>
                <p className="text-sm font-bold text-[#190b35]">{draftTitle ?? "Wording Draft & Framework"}</p>
                <p className="text-xs text-[#3d3157]/70">{draftMessage ?? "This page is marked as a placeholder awaiting final copy from Bob."}</p>
              </div>
            </div>
            <span className="rounded-full border border-violet/32 bg-white px-3.5 py-1 text-xs font-black uppercase tracking-wider text-violet">
              Draft Awaiting Review
            </span>
          </div>
        </section>
      )}
      {steps && steps.length > 0 ? (
        <section className="bg-soft py-16 text-[#190b35] sm:py-20">
          <div className="container-px mx-auto max-w-7xl">
            <p className="max-w-2xl text-body">{description}</p>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {steps.map((step, index) => (
                <div
                  key={step.title}
                  className="rounded-[1.5rem] border border-violet/14 bg-white p-6 shadow-[0_12px_40px_rgba(124,58,237,0.08)] transition hover:-translate-y-1 hover:border-violet/28"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-violet/10 text-sm font-black text-violet">
                    {index + 1}
                  </span>
                  <h3 className="mt-4 text-xl font-black">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#3d3157]/75">{step.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <section className="bg-soft py-16 text-[#190b35] sm:py-20">
        <div className="container-px mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <ProductMockup variant={variant} imageSrc={imageSrc} />
          <div>
            {!steps && <p className="text-body">{description}</p>}
            <p className="mt-6 text-sm font-black uppercase tracking-[0.18em] text-violet">Program capabilities</p>
            <ul className="mt-6 grid gap-4">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="rounded-2xl border border-violet/14 bg-soft px-5 py-4 text-sm font-semibold leading-7 text-[#3d3157]/[0.78]"
                >
                  {item}
                </li>
              ))}
            </ul>
            {topics && topics.length > 0 ? (
              <div className="mt-6 flex flex-wrap gap-2">
                {topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full border border-violet/14 bg-white px-3 py-1.5 text-xs font-bold text-violet"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            ) : null}
            {footerNote ? <p className="mt-6 text-sm font-semibold text-violet/80">{footerNote}</p> : null}
            <Link href="/contact" className={twMerge(premiumButtonLayout, premiumButtonSizes.sm, "mt-8")}>
              {site.contactLabel} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
