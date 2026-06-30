"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  ArrowLeft, Calendar, Clock, User, Share2, Linkedin, Mail, Link2, Check, ArrowRight,
  ShieldCheck, HelpCircle
} from "lucide-react";
import { initialArticles, Article, solutionsRotation } from "@/data/insights";
import { site } from "@/data/site";
import { twMerge } from "tailwind-merge";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";

export default function InsightArticlePage({ params }: { params: { slug: string } }) {
  const [copied, setCopied] = useState(false);

  // Lookup article
  const article = useMemo(() => {
    if (typeof window === "undefined") {
      return initialArticles.find((a) => a.slug === params.slug) || null;
    }
    const saved = localStorage.getItem("best_insights_articles");
    let articlesList = initialArticles;
    if (saved) {
      try {
        articlesList = JSON.parse(saved);
      } catch (e) {
        articlesList = initialArticles;
      }
    }
    return articlesList.find((a) => a.slug === params.slug) || initialArticles.find((a) => a.slug === params.slug) || null;
  }, [params.slug]);

  // Related insights (show 2 other articles in same category or general)
  const relatedInsights = useMemo(() => {
    if (!article) return [];
    return initialArticles
      .filter((a) => a.slug !== article.slug)
      .slice(0, 2);
  }, [article]);

  // Related solutions (show 2 solutions)
  const relatedSolutions = useMemo(() => {
    return solutionsRotation.slice(0, 2);
  }, []);

  // Handle Copy Link
  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!article) {
    return (
      <section className="bg-soft min-h-[70vh] flex items-center justify-center py-24 text-center">
        <div className="container-px mx-auto max-w-md space-y-6">
          <HelpCircle className="h-12 w-12 text-violet mx-auto animate-bounce" />
          <h2 className="text-2xl font-black text-[#190b35]">Insight Not Found</h2>
          <p className="text-sm text-[#3d3157]/70">The article you are looking for does not exist or has been archived.</p>
          <Link href="/who-we-are/insights" className={twMerge(premiumButtonLayout, premiumButtonSizes.sm)}>
            <ArrowLeft className="h-4 w-4 mr-1.5" /> Back to Insights
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* ── ARTICLE HERO SECTION ── */}
      <section className="bg-gradient-to-b from-[#fcfaff] to-soft py-16 sm:py-20 border-b border-[#190b35]/[0.05]">
        <div className="container-px mx-auto max-w-4xl">
          <Link
            href="/who-we-are/insights"
            className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-violet hover:text-violet-600 mb-8"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Insights
          </Link>

          <div className="space-y-6">
            <span className="inline-flex rounded-full bg-violet/10 border border-violet/20 px-3.5 py-1 text-[10px] font-black uppercase tracking-wider text-violet">
              {article.category}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#190b35] leading-tight text-balance">
              {article.title}
            </h1>

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-6 pt-2 text-xs text-[#3d3157]/60 font-semibold border-b border-[#190b35]/[0.06] pb-6">
              <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4 text-violet/70" /> {article.date}</span>
              <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-violet/70" /> {article.readingTime}</span>
              <span className="flex items-center gap-1.5"><User className="h-4 w-4 text-violet/70" /> Written by {article.author}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── ARTICLE CONTENT ── */}
      <section className="bg-soft py-16 text-[#190b35]">
        <div className="container-px mx-auto max-w-4xl grid lg:grid-cols-[1fr_240px] gap-12">
          
          {/* Main Body */}
          <article className="space-y-8">
            {/* Hero Image */}
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[2rem] border border-violet/14 bg-white shadow-lg shadow-violet/5">
              <Image
                src={article.image}
                alt={article.title}
                fill
                className="object-cover"
                unoptimized
              />
            </div>

            {/* Article Text Content */}
            <div className="space-y-6 text-base leading-8 text-[#3d3157]/80 rounded-[2rem] border border-violet/10 bg-white p-8 shadow-sm sm:p-10">
              {article.content.split("\n\n").map((para, idx) => (
                <p key={idx} className="text-balance">
                  {para}
                </p>
              ))}
            </div>

            {/* Related Solutions section inside the content flow */}
            <div className="border-t border-[#190b35]/[0.08] pt-10 mt-10">
              <h3 className="text-xs font-black uppercase tracking-[0.18em] text-[#3d3157]/60 mb-6">Related Solutions</h3>
              <div className="grid gap-6 sm:grid-cols-2">
                {relatedSolutions.map((sol) => (
                  <div
                    key={sol.title}
                    className="flex flex-col justify-between p-6 rounded-2xl border border-violet/12 bg-white/60 shadow-[0_8px_30px_rgba(124,58,237,0.01)] hover:border-violet/24 transition-all"
                  >
                    <div>
                      <h4 className="text-sm font-black text-[#190b35]">{sol.title}</h4>
                      <p className="text-xs leading-5 text-[#3d3157]/70 mt-2">{sol.description}</p>
                    </div>
                    <Link
                      href={sol.link}
                      className="inline-flex items-center gap-1 text-xs font-black text-violet hover:text-violet-600 mt-4 self-start"
                    >
                      View Solution <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* Sidebar / Social Share */}
          <aside className="space-y-8 lg:sticky lg:top-32 h-fit">
            {/* Share Panel */}
            <div className="rounded-[1.5rem] border border-violet/12 bg-white p-6 shadow-sm">
              <h4 className="text-xs font-black uppercase tracking-[0.14em] text-[#190b35] border-b border-[#190b35]/[0.06] pb-3 flex items-center gap-2">
                <Share2 className="h-4 w-4 text-violet" /> Share Article
              </h4>
              <div className="mt-4 flex flex-col gap-3">
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${typeof window !== "undefined" ? encodeURIComponent(window.location.href) : ""}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-bold text-[#3d3157]/80 hover:bg-violet/5 hover:text-violet transition-colors"
                >
                  <Linkedin className="h-4 w-4 text-blue-600" /> LinkedIn
                </a>
                <a
                  href={`mailto:?subject=${encodeURIComponent(article.title)}&body=${typeof window !== "undefined" ? encodeURIComponent(window.location.href) : ""}`}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-bold text-[#3d3157]/80 hover:bg-violet/5 hover:text-violet transition-colors"
                >
                  <Mail className="h-4 w-4 text-violet" /> Email Article
                </a>
                <button
                  onClick={handleCopyLink}
                  className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-xs font-bold text-[#3d3157]/80 hover:bg-violet/5 hover:text-violet transition-colors text-left"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-500" /> Link Copied!
                    </>
                  ) : (
                    <>
                      <Link2 className="h-4 w-4 text-slate-500" /> Copy Link
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Related Insights list */}
            {relatedInsights.length > 0 && (
              <div className="rounded-[1.5rem] border border-violet/12 bg-white p-6 shadow-sm">
                <h4 className="text-xs font-black uppercase tracking-[0.14em] text-[#190b35] border-b border-[#190b35]/[0.06] pb-3">
                  Related Insights
                </h4>
                <div className="mt-4 space-y-4">
                  {relatedInsights.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/who-we-are/insights/${rel.slug}`}
                      className="group block space-y-1.5"
                    >
                      <span className="text-[9px] font-black uppercase text-violet">{rel.category}</span>
                      <h5 className="text-xs font-black leading-snug text-[#190b35] group-hover:text-violet transition-colors line-clamp-2">
                        {rel.title}
                      </h5>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>

        </div>
      </section>

      {/* ── BOTTOM CONTACT CTA ── */}
      <section className="bg-white py-20 text-[#190b35] text-center border-t border-[#190b35]/5">
        <div className="container-px mx-auto max-w-4xl">
          <h2 className="heading-section">Ready to Build Your Next Payment Solution?</h2>
          <p className="mt-4 text-body max-w-2xl mx-auto">
            Contact us today and experience the value that proven industry expertise and compliance leadership bring to your program.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link href="/contact" className={twMerge(premiumButtonLayout, premiumButtonSizes.sm)}>
              Contact Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
