"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroEntrance } from "@/components/animations/HeroEntrance";
import { FintechAmbientBg } from "@/components/ui/FintechAmbientBg";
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
      <section className="hero-surface relative overflow-hidden pb-28 text-[#190b35] sm:pb-32">
        <FintechAmbientBg variant="subtle" />
        <div className="container-px nav-clearance relative z-10 mx-auto max-w-7xl">
          <HeroEntrance>
            <h1 className="max-w-4xl heading-hero text-balance">{title}</h1>
            <p className="mt-6 max-w-3xl text-body leading-relaxed">{description}</p>
            <Link href="/contact" className={twMerge(premiumButtonLayout, premiumButtonSizes.sm, "mt-10")}>
              {site.contactLabel} <ArrowRight className="btn-arrow h-4 w-4" />
            </Link>
          </HeroEntrance>
        </div>
      </section>
      <div className="page-surface">{children}</div>
    </>
  );
}
