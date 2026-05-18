import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { PageHero } from "@/components/sections/PageHero";
import { resources } from "@/data/resources";

export function generateStaticParams() {
  return resources.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = resources.find((item) => item.slug === params.slug);
  return {
    title: post?.title ?? "Resource",
    description: post?.excerpt
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = resources.find((item) => item.slug === params.slug);
  if (!post) notFound();

  return (
    <>
      <PageHero badge={post.category} title={post.title} description={post.excerpt} cta={false} />
      <article className="container-px mx-auto max-w-3xl bg-soft py-20">
        <p className="text-sm font-bold text-muted-theme">{post.readTime}</p>
        <div className="mt-8 space-y-6 rounded-[2rem] border border-violet/14 bg-white p-8 text-lg leading-8 text-muted-theme sm:p-10">
          <p>
            Payment infrastructure decisions shape product adoption, operational cost, and customer trust. The strongest
            programs start by defining the customer moment, the internal team that owns exceptions, and the business model
            the payment flow needs to support.
          </p>
          <p>
            Teams should evaluate each payment rail by speed, cost, customer preference, risk profile, and reconciliation
            complexity. A blended strategy often performs better than forcing every use case through one rail.
          </p>
          <p>
            BEST helps organizations connect these decisions into a practical roadmap: launch the first high-impact
            workflow, measure operational signals, and expand into adjacent products when the foundation is stable.
          </p>
        </div>
      </article>
      <ContactCTA />
    </>
  );
}
