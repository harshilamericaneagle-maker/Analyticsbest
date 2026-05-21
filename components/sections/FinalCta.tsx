import Link from "next/link";
import { twMerge } from "tailwind-merge";
import { bandDark, bandSectionBase } from "@/components/best/section-band";
import { site } from "@/data/site";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";

export function FinalCta() {
  return (
    <section className={`${bandSectionBase} ${bandDark} px-5 pb-24 pt-16 sm:pt-20`}>
      <div className="relative z-10 mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-violet/14 bg-white p-8 shadow-[0_20px_60px_rgba(124,58,237,0.12)] sm:p-12">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Ready for any scale</p>
        <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="max-w-3xl heading-section text-balance">Built for modern payment ecosystems.</h2>
            <p className="mt-4 max-w-2xl text-body">
              Scalable infrastructure for card programs, donation platforms, reporting systems, and digital payment
              experiences.
            </p>
          </div>
          <Link href="/contact#client-intake" className={twMerge(premiumButtonLayout, premiumButtonSizes.md)}>
            {site.contactLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
