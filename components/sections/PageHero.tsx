import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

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
    <section className="bg-[radial-gradient(circle_at_20%_20%,rgba(124,58,237,0.10),transparent_34%),linear-gradient(180deg,#ffffff,#fbf8ff)] text-[#190b35]">
      <div className="container-px mx-auto max-w-7xl py-20 sm:py-24">
        <div className="max-w-3xl">
          <Badge>{badge}</Badge>
          <h1 className="mt-6 text-balance text-4xl font-black leading-tight text-[#190b35] sm:text-6xl">{title}</h1>
          <p className="mt-6 text-pretty text-lg leading-8 text-[#3d3157]/[0.70]">{description}</p>
          {cta ? (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact">Talk to payments team</Button>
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
