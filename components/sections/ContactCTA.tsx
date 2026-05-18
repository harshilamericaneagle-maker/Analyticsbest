import { Button } from "@/components/ui/Button";

export function ContactCTA() {
  return (
    <section className="container-px mx-auto max-w-7xl bg-soft py-20 sm:py-24">
      <div className="violet-panel overflow-hidden p-8 sm:p-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-violet-200">Ready to modernize payments?</p>
            <h2 className="mt-3 max-w-3xl text-balance text-3xl font-black sm:text-5xl">
              Schedule a demo and see how BEST can fit your payment roadmap.
            </h2>
          </div>
          <Button href="/contact" className="bg-white text-[#190b35] hover:bg-[#f4efff]">
            Schedule a demo
          </Button>
        </div>
      </div>
    </section>
  );
}
