"use client";

import { useState, useEffect, useMemo, use } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  ArrowLeft, Calendar, Clock, User, Share2, Linkedin, Mail, Link2, Check, ArrowRight,
  ShieldCheck, HelpCircle, FileText, Download, Sparkles, Quote, BookOpen, ChevronRight, Bookmark, Shield, TrendingUp, Cpu, Heart,
  CreditCard, DollarSign
} from "lucide-react";
import { motion } from "framer-motion";
import { initialArticles, Article, solutionsRotation } from "@/data/insights";
import { HeroSweepBackground } from "@/components/best/HeroSweepBackground";
import { twMerge } from "tailwind-merge";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { trackDownload } from "@/lib/analytics";

// Strategic Pillars Data
const STRATEGIC_PILLARS = [
  {
    icon: Shield,
    title: "Stronger Security",
    desc: "Protecting businesses and customers through PCI DSS compliance and tokenization."
  },
  {
    icon: TrendingUp,
    title: "Smarter Growth",
    desc: "Data-driven insights and AI transaction analytics that drive revenue results."
  },
  {
    icon: Cpu,
    title: "Seamless Operations",
    desc: "Cloud-native, integrated systems that automatically scale with your volume."
  },
  {
    icon: Heart,
    title: "Better Experiences",
    desc: "Instant payout and checkout flows that build customer trust and loyalty."
  }
];

export default function InsightArticlePage({ params }: { params: Promise<{ slug: string }> | { slug: string } }) {
  const [copied, setCopied] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const resolvedParams = typeof (params as any)?.then === "function" ? use(params as Promise<{ slug: string }>) : (params as { slug: string });
  const slug = resolvedParams.slug;
  const currentUrl = typeof window !== "undefined" ? window.location.href : "";

  // Reading progress bar calculation
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, currentProgress)));
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lookup article
  const article = useMemo(() => {
    if (typeof window === "undefined") {
      return initialArticles.find((a) => a.slug === slug) || null;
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
    return articlesList.find((a) => a.slug === slug) || initialArticles.find((a) => a.slug === slug) || null;
  }, [slug]);

  // Related insights
  const relatedInsights = useMemo(() => {
    if (!article) return [];
    return initialArticles
      .filter((a) => a.slug !== article.slug)
      .slice(0, 2);
  }, [article]);

  // Related solutions
  const relatedSolutions = useMemo(() => {
    return solutionsRotation.slice(0, 2);
  }, []);

  // Compute pillars for this article
  const displayPillars = useMemo(() => {
    if (article?.pillars && article.pillars.length > 0) {
      const icons = [CreditCard, ShieldCheck, DollarSign, TrendingUp];
      return article.pillars.map((p, idx) => ({
        icon: icons[idx % icons.length],
        title: p.title,
        desc: p.desc
      }));
    }
    return STRATEGIC_PILLARS;
  }, [article]);

  const displayQuote = article?.quote || "Security is no longer just an IT initiative—it's a business imperative that directly impacts customer trust and long-term growth.";

  // Handle Copy Link
  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Extract headings for Table of Contents
  const sections = useMemo(() => {
    if (!article) return [];
    const blocks = article.content.split("\n\n");
    const extracted: { id: string; title: string }[] = [];
    blocks.forEach((block) => {
      const trimmed = block.trim();
      if (trimmed.length > 0 && trimmed.length < 80 && !trimmed.endsWith(".") && !trimmed.startsWith("•")) {
        const id = trimmed.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        extracted.push({ id, title: trimmed });
      }
    });
    return extracted;
  }, [article]);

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
      {/* ── READING PROGRESS BAR ── */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-violet via-purple-500 to-aqua z-[500] transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* ── HERO BANNER (ULTRA-PREMIUM DARK THEME) ── */}
      <section className="relative overflow-hidden bg-[#0c1230] pt-28 pb-20 text-white">
        <HeroSweepBackground gridOpacity={30} sweepOpacity={40} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(124,58,237,0.35),transparent_40%),radial-gradient(circle_at_82%_75%,rgba(34,242,255,0.2),transparent_45%)]" />

        <div className="container-px relative z-10 mx-auto max-w-5xl">
          {/* Top Bar Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 border-b border-white/10 pb-6">
            <Link
              href="/who-we-are/insights"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold text-white/90 backdrop-blur-md hover:bg-white/10 hover:text-white transition-all"
            >
              <ArrowLeft className="h-4 w-4 text-aqua" /> Back to Insights
            </Link>

            <div className="flex items-center gap-3">
              {article.pdfUrl && (
                <a
                  href={article.pdfUrl}
                  download
                  onClick={() => trackDownload(article.title, article.pdfUrl)}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet to-purple-600 px-4 py-1.5 text-xs font-bold text-white shadow-lg shadow-violet/25 hover:brightness-110 active:scale-95 transition-all"
                >
                  <Download className="h-3.5 w-3.5" /> Download PDF Article
                </a>
              )}
              <button
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-bold text-white/80 hover:bg-white/10 transition-colors"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Link2 className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Share"}
              </button>
            </div>
          </div>

          {/* Badges & Meta */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-aqua/30 bg-aqua/10 px-3.5 py-1 text-[11px] font-black uppercase tracking-widest text-aqua backdrop-blur-md">
                <Sparkles className="h-3 w-3" /> {article.category}
              </span>
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-white/70">
                Executive Publication
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-[1.15] tracking-tight text-white text-balance">
              {article.title}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-white/75 max-w-3xl">
              {article.excerpt}
            </p>

            {/* Author & Meta bar */}
            <div className="flex flex-wrap items-center justify-between gap-6 pt-4 border-t border-white/10 text-xs text-white/70 font-semibold">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet to-aqua font-black text-white text-sm shadow">
                  BEST
                </div>
                <div>
                  <p className="font-bold text-white">{article.author}</p>
                  <p className="text-[10px] text-white/50">BEST Financial Technologies</p>
                </div>
              </div>

              <div className="flex items-center gap-6 text-white/60">
                <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4 text-aqua" /> {article.date}</span>
                <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-aqua" /> {article.readingTime}</span>
                <span className="flex items-center gap-1.5"><BookOpen className="h-4 w-4 text-aqua" /> Published Edition</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MAIN CONTENT AREA ── */}
      <section className="bg-[#f8f6fc] py-16 text-[#190b35]">
        <div className="container-px mx-auto max-w-6xl">

          {/* HERO POSTER IMAGE CONTAINER */}
          <div className="relative -mt-24 mb-16 overflow-hidden rounded-[2.5rem] border border-violet/20 bg-white p-3 shadow-2xl shadow-violet/10">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[2rem] bg-[#060a1c]">
              <Image
                src={article.image}
                alt={article.title}
                fill
                className="object-contain"
                unoptimized
                priority
              />
            </div>
          </div>

          {/* 4 STRATEGIC PILLARS GRID */}
          <div className="mb-16">
            <div className="text-center mb-8">
              <span className="rounded-full bg-violet/10 border border-violet/20 px-3.5 py-1 text-[10px] font-black uppercase tracking-wider text-violet">
                Key Strategic Focus
              </span>
              <h3 className="mt-2 text-2xl font-black text-[#190b35]">Core Value Pillars</h3>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {displayPillars.map((pillar) => {
                const IconComponent = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="group rounded-3xl border border-violet/12 bg-white p-6 shadow-sm hover:border-violet/30 hover:shadow-xl transition-all duration-300"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet/10 text-violet group-hover:bg-violet group-hover:text-white transition-colors duration-300 mb-4">
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <h4 className="text-base font-black text-[#190b35] mb-2">{pillar.title}</h4>
                    <p className="text-xs leading-relaxed text-[#3d3157]/70">{pillar.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* EXECUTIVE QUOTE CALLOUT */}
          <div className="mb-16">
            <div className="relative overflow-hidden rounded-[2.5rem] border border-violet/20 bg-gradient-to-r from-[#190b35] via-[#24134b] to-[#190b35] p-8 sm:p-12 text-white shadow-xl">
              <div className="absolute top-4 right-6 text-white/10">
                <Quote className="h-28 w-28" />
              </div>
              <div className="relative z-10 space-y-4 max-w-3xl">
                <span className="inline-flex rounded-full bg-aqua/10 border border-aqua/30 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-aqua">
                  Executive Perspective
                </span>
                <blockquote className="text-xl sm:text-2xl font-black leading-relaxed text-white">
                  &ldquo;{displayQuote}&rdquo;
                </blockquote>
                <p className="text-xs font-bold text-white/60 uppercase tracking-widest pt-2">
                  BEST Financial Technologies Leadership
                </p>
              </div>
            </div>
          </div>

          {/* TWO COLUMN GRID: ARTICLE CONTENT + SIDEBAR */}
          <div className="grid lg:grid-cols-[1fr_280px] gap-12 items-start">
            
            {/* ARTICLE BODY CONTENT */}
            <article className="space-y-8 min-w-0">
              <div className="rounded-[2.5rem] border border-violet/12 bg-white p-8 sm:p-12 shadow-sm space-y-8">
                {article.content.split("\n\n").map((para, idx) => {
                  const trimmed = para.trim();
                  // Check if Heading
                  if (trimmed.length > 0 && trimmed.length < 80 && !trimmed.endsWith(".") && !trimmed.startsWith("•")) {
                    const headingId = trimmed.toLowerCase().replace(/[^a-z0-9]+/g, "-");
                    return (
                      <div key={idx} id={headingId} className="pt-8 border-t border-violet/10 first:border-0 first:pt-0 scroll-mt-28">
                        <div className="inline-flex items-center gap-2 mb-2">
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-violet/10 text-violet text-[11px] font-black">
                            {idx + 1}
                          </span>
                          <span className="text-[10px] font-black uppercase tracking-widest text-violet/70">Section Header</span>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-black text-[#190b35] leading-snug">
                          {trimmed}
                        </h2>
                      </div>
                    );
                  }

                  // Check if Bulleted Block
                  if (trimmed.includes("•")) {
                    const bullets = trimmed.split("\n").filter((b) => b.trim().length > 0);
                    return (
                      <div key={idx} className="my-6 rounded-2xl border border-violet/14 bg-violet/[0.02] p-6">
                        <h4 className="text-xs font-black uppercase tracking-wider text-violet mb-4 flex items-center gap-2">
                          <Sparkles className="h-4 w-4" /> Core Takeaways & Recommendations
                        </h4>
                        <ul className="space-y-3.5">
                          {bullets.map((b, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-3 text-sm sm:text-base leading-7 text-[#190b35] font-semibold">
                              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet text-white mt-1 shadow-sm">
                                <Check className="h-3 w-3 stroke-[3]" />
                              </span>
                              <span>{b.replace(/^•\s*/, "")}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  }

                  return (
                    <p key={idx} className="text-base sm:text-lg leading-8 text-[#3d3157]/85 text-balance">
                      {para}
                    </p>
                  );
                })}

                {/* PDF DOWNLOAD BOX AT BOTTOM OF ARTICLE */}
                {article.pdfUrl && (
                  <div className="mt-12 rounded-3xl border border-violet/20 bg-gradient-to-br from-violet/5 via-purple-500/5 to-aqua/5 p-8 text-center space-y-4">
                    <FileText className="h-10 w-10 text-violet mx-auto" />
                    <h4 className="text-xl font-black text-[#190b35]">Need the Full Official Executive PDF?</h4>
                    <p className="text-xs text-[#3d3157]/70 max-w-md mx-auto">
                      Download the complete whitepaper format of this Executive Insight for offline reading and leadership sharing.
                    </p>
                    <a
                      href={article.pdfUrl}
                      download
                      onClick={() => trackDownload(article.title, article.pdfUrl)}
                      className="inline-flex items-center gap-2 rounded-full bg-violet px-6 py-3 text-xs font-black uppercase tracking-wider text-white shadow-lg hover:bg-violet-600 active:scale-95 transition-all"
                    >
                      <Download className="h-4 w-4" /> Download Official PDF Report
                    </a>
                  </div>
                )}
              </div>

              {/* RELATED SOLUTIONS INLINE */}
              <div className="rounded-[2.5rem] border border-violet/12 bg-white p-8 sm:p-10 shadow-sm space-y-6">
                <h3 className="text-xs font-black uppercase tracking-[0.18em] text-[#3d3157]/60">Explore BEST Solutions</h3>
                <div className="grid gap-6 sm:grid-cols-2">
                  {relatedSolutions.map((sol) => (
                    <div
                      key={sol.title}
                      className="group flex flex-col justify-between p-6 rounded-2xl border border-violet/12 bg-[#fdfbfe] hover:border-violet/30 hover:shadow-md transition-all"
                    >
                      <div>
                        <h4 className="text-base font-black text-[#190b35] group-hover:text-violet transition-colors">{sol.title}</h4>
                        <p className="text-xs leading-5 text-[#3d3157]/70 mt-2">{sol.description}</p>
                      </div>
                      <Link
                        href={sol.link}
                        className="inline-flex items-center gap-1.5 text-xs font-black text-violet hover:text-violet-600 mt-4 self-start"
                      >
                        View Solution <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </article>

            {/* STICKY SIDEBAR */}
            <aside className="space-y-6 lg:sticky lg:top-28 h-fit">
              
              {/* TABLE OF CONTENTS */}
              {sections.length > 0 && (
                <div className="rounded-3xl border border-violet/12 bg-white p-6 shadow-sm space-y-4">
                  <h4 className="text-xs font-black uppercase tracking-wider text-[#190b35] border-b border-[#190b35]/[0.06] pb-3 flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-violet" /> Table of Contents
                  </h4>
                  <nav className="space-y-2">
                    {sections.map((sec) => (
                      <a
                        key={sec.id}
                        href={`#${sec.id}`}
                        className="block text-xs font-bold text-[#3d3157]/75 hover:text-violet hover:pl-1 transition-all truncate"
                      >
                        • {sec.title}
                      </a>
                    ))}
                  </nav>
                </div>
              )}

              {/* SHARE PANEL */}
              <div className="rounded-3xl border border-violet/12 bg-white p-6 shadow-sm space-y-4">
                <h4 className="text-xs font-black uppercase tracking-wider text-[#190b35] border-b border-[#190b35]/[0.06] pb-3 flex items-center gap-2">
                  <Share2 className="h-4 w-4 text-violet" /> Share Article
                </h4>
                <div className="flex flex-col gap-2.5">
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold text-[#3d3157]/80 hover:bg-violet/5 hover:text-violet transition-colors"
                  >
                    <Linkedin className="h-4 w-4 text-blue-600" /> LinkedIn
                  </a>
                  <a
                    href={`mailto:?subject=${encodeURIComponent(article.title)}&body=${encodeURIComponent(currentUrl)}`}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold text-[#3d3157]/80 hover:bg-violet/5 hover:text-violet transition-colors"
                  >
                    <Mail className="h-4 w-4 text-violet" /> Email Article
                  </a>
                  <button
                    onClick={handleCopyLink}
                    className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-xs font-bold text-[#3d3157]/80 hover:bg-violet/5 hover:text-violet transition-colors text-left"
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

              {/* RELATED INSIGHTS LIST */}
              {relatedInsights.length > 0 && (
                <div className="rounded-3xl border border-violet/12 bg-white p-6 shadow-sm space-y-4">
                  <h4 className="text-xs font-black uppercase tracking-wider text-[#190b35] border-b border-[#190b35]/[0.06] pb-3">
                    More Perspectives
                  </h4>
                  <div className="space-y-4">
                    {relatedInsights.map((rel) => (
                      <Link
                        key={rel.slug}
                        href={`/who-we-are/insights/${rel.slug}`}
                        className="group block space-y-1"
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

        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section className="bg-white py-20 text-[#190b35] text-center border-t border-[#190b35]/5">
        <div className="container-px mx-auto max-w-4xl space-y-6">
          <h2 className="heading-section">Ready to Power Your Payment Strategy?</h2>
          <p className="text-body max-w-2xl mx-auto">
            Discuss your custom card program, digital wallet, or regulatory gateway with our executive team.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/contact" className={twMerge(premiumButtonLayout, premiumButtonSizes.md)}>
              Contact Executive Team <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
