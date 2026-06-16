"use client";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { HeroEntrance } from "@/components/animations/HeroEntrance";
import { FintechAmbientBg } from "@/components/ui/FintechAmbientBg";
import { site } from "@/data/site";

export function PageHero({
  badge,
  title,
  description,
  cta = true
}: {
  badge: string;
  title: string;
  description: string;
  cta?: boolean;
}) {
  return (
    <section className="hero-surface relative overflow-hidden text-[#190b35]">
      <FintechAmbientBg variant="subtle" />
      <div className="container-px nav-clearance relative z-10 mx-auto max-w-7xl pb-24 sm:pb-28">
        <HeroEntrance className="max-w-3xl">
          <Badge>{badge}</Badge>
          <h1 className="mt-6 heading-hero text-balance text-[#190b35]">{title}</h1>
          <p className="mt-6 max-w-2xl text-pretty text-body leading-relaxed">{description}</p>
          {cta ? (
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:gap-3">
              <Button href="/contact">{site.contactLabel}</Button>
              <Button href="/resources" variant="secondary">
                View resources
              </Button>
            </div>
          ) : null}
        </HeroEntrance>
      </div>
    </section>
  );
}
