import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { site } from "@/data/site";
import { twMerge } from "tailwind-merge";

export function BestPageShell({
  eyebrow,
  title,
  description,
  children
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <>
      <section className="hero-surface relative overflow-hidden pb-24 text-[#190b35]">
        <div className="container-px nav-clearance relative mx-auto max-w-7xl">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">{eyebrow}</p>
          <h1 className="mt-5 max-w-4xl heading-hero text-balance">{title}</h1>
          <p className="mt-6 max-w-3xl text-body">{description}</p>
          <Link href="/contact" className={twMerge(premiumButtonLayout, premiumButtonSizes.sm, "mt-8")}>
            {site.contactLabel} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
      <div className="page-surface">{children}</div>
    </>
  );
}
