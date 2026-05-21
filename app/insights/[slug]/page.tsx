import type { Metadata } from "next";
import { BestPageShell } from "@/components/best/PageShell";

export const metadata: Metadata = {
  title: "Insight",
  description: "BEST Financial Technologies insight article."
};

export default function InsightArticlePage({ params }: { params: { slug: string } }) {
  const title = params.slug
    .split("-")
    .map((word) => word[0]?.toUpperCase() + word.slice(1))
    .join(" ");

  return (
    <BestPageShell eyebrow="Insight" title={title} description="Article content can be managed through simple files now and moved into a CMS later if the client wants editorial control.">
      <article className="bg-soft py-24 text-[#190b35]">
        <div className="container-px mx-auto max-w-3xl space-y-6 rounded-[2rem] border border-violet/14 bg-white p-8 text-lg leading-8 text-muted-theme shadow-none sm:p-10">
          <p>
            This template is structured for SEO-ready payment technology content with a clear title, summary, and readable
            article body.
          </p>
          <p>
            Insights can be published from structured content files or a CMS as BEST expands its payment technology
            editorial program.
          </p>
        </div>
      </article>
    </BestPageShell>
  );
}
