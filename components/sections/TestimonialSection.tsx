import { Quote } from "lucide-react";

export function TestimonialSection() {
  return (
    <section className="container-px mx-auto max-w-7xl bg-soft py-20 sm:py-24">
      <div className="surface-card border-violet/20 bg-white p-8 sm:p-12">
        <Quote className="h-10 w-10 text-violet" />
        <p className="mt-6 max-w-4xl text-balance text-2xl font-black leading-snug text-[#190b35] sm:text-4xl">
          “BEST helps product and finance teams turn fragmented payment ideas into one clear program roadmap.”
        </p>
        <p className="mt-6 text-sm font-bold text-muted-theme">VP of Platform Operations, national vertical software provider</p>
      </div>
    </section>
  );
}
