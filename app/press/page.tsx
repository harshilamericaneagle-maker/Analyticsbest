import type { Metadata } from "next";
import { BestPageShell } from "@/components/best/PageShell";

export const metadata: Metadata = {
  title: "Press",
  description: "Press updates and announcements from BEST Financial Technologies."
};

export default function PressPage() {
  return (
    <BestPageShell
      eyebrow="Press"
      title="Company updates and press-ready announcements."
      description="A simple press listing for launches, updates, partnerships, and media notes."
    >
      <section className="bg-soft py-24 text-[#190b35]">
        <div className="container-px mx-auto grid max-w-5xl gap-5">
          {["Platform direction announced", "New product visual system", "Payment ecosystem roadmap"].map((item) => (
            <div key={item} className="surface-card p-7">
              <p className="eyebrow-violet">Press update</p>
              <h2 className="mt-4 text-2xl font-black">{item}</h2>
              <p className="mt-3 text-sm leading-7 text-muted-theme">Client-provided press content can be dropped into this structure.</p>
            </div>
          ))}
        </div>
      </section>
    </BestPageShell>
  );
}
