import type { Metadata } from "next";
import { BestPageShell } from "@/components/best/PageShell";

export const metadata: Metadata = {
  title: "News",
  description: "Company news and press updates from BEST Financial Technologies."
};

export default function NewsPage() {
  return (
    <BestPageShell eyebrow="News" title="Company updates and press-ready announcements." description="A simple news listing for launches, updates, partnerships, and press notes.">
      <section className="bg-[#070b1d] py-24 text-white">
        <div className="container-px mx-auto grid max-w-5xl gap-5">
          {["Platform direction announced", "New product visual system", "Payment ecosystem roadmap"].map((item) => (
            <div key={item} className="rounded-[1.5rem] border border-white/12 bg-white/[0.05] p-7">
              <p className="text-sm font-black uppercase tracking-[0.16em] text-aqua">Company update</p>
              <h2 className="mt-4 text-2xl font-black">{item}</h2>
              <p className="mt-3 text-sm leading-7 text-white/58">Client-provided press content can be dropped into this structure.</p>
            </div>
          ))}
        </div>
      </section>
    </BestPageShell>
  );
}
