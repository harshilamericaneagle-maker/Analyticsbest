import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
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
    <section className="hero-surface text-[#190b35]">
      <div className="container-px nav-clearance mx-auto max-w-7xl pb-20 sm:pb-24">
        <div className="max-w-3xl">
          <Badge>{badge}</Badge>
          <h1 className="mt-6 heading-hero text-balance text-[#190b35]">{title}</h1>
          <p className="mt-6 text-pretty text-body">{description}</p>
          {cta ? (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact">{site.contactLabel}</Button>
              <Button href="/resources" variant="secondary">
                View resources
              </Button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
