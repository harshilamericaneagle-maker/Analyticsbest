import { Button } from "@/components/ui/Button";

export function ContactCTA() {
  return (
    <section className="container-px mx-auto max-w-7xl py-20 sm:py-24">
      <div className="overflow-hidden rounded-[2rem] bg-ink p-8 text-white shadow-glow sm:p-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-aqua">Ready to modernize payments?</p>
            <h2 className="mt-3 max-w-3xl text-balance text-3xl font-black sm:text-5xl">
              Schedule a demo and see how BEST can fit your payment roadmap.
            </h2>
          </div>
          <Button href="/contact" className="bg-white text-ink hover:bg-brand-50">
            Schedule a demo
          </Button>
        </div>
      </div>
    </section>
  );
}
