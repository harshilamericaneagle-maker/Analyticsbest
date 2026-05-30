import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";

export function ContactCTA() {
  return (
    <section className="container-px mx-auto max-w-7xl bg-soft py-20 sm:py-24">
      <div className="violet-panel overflow-hidden p-8 sm:p-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="heading-section text-balance">
              Let&apos;s Connect and see how BEST can fit your payment roadmap.
            </h2>
          </div>
          <Button href="/contact">{site.contactLabel}</Button>
        </div>
      </div>
    </section>
  );
}
