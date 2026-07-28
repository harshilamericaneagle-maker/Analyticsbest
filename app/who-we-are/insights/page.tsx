"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Search, Video, ShieldAlert, ShieldCheck, ArrowRight, ChevronRight, Plus, Edit, Trash2, 
  Settings, Send, Check, RotateCw, Calendar, Clock, User, Share2, ExternalLink, X,
  Play, FileText, Presentation
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { HeroEntrance } from "@/components/animations/HeroEntrance";
import { HeroSweepBackground } from "@/components/best/HeroSweepBackground";
import { initialArticles, initialVideos, complianceSpotlight, solutionsRotation, Article, Video as VideoType, featuredResources, Resource } from "@/data/insights";
import { site } from "@/data/site";
import { twMerge } from "tailwind-merge";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";

const CATEGORIES = [
  "All",
  "Executive Insights",
  "Innovation",
  "Payments Strategy",
  "Digital Transformation",
  "Data Analytics",
  "Security",
  "Industry News",
  "Payments",
  "Card Programs",
  "Compliance",
  "Sports Betting",
  "POS Solutions",
  "E-Wallets",
  "Company Updates",
  "Videos"
];

function ComingSoonBanner({
  className,
  size = "md"
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  return (
    <div
      className={twMerge(
        "relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0c1230]",
        className
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(124,58,237,0.35),transparent_42%),radial-gradient(circle_at_82%_70%,rgba(34,242,255,0.22),transparent_46%)]" />
      <div className="absolute inset-0 opacity-[0.12] bg-[linear-gradient(135deg,transparent_40%,rgba(255,255,255,0.35)_50%,transparent_60%)]" />
      <div className="relative z-10 flex flex-col items-center gap-2 px-4 text-center">
        <span
          className={twMerge(
            "rounded-full border border-white/20 bg-white/10 px-3.5 py-1 font-black uppercase tracking-[0.18em] text-white backdrop-blur-sm",
            size === "lg" ? "text-xs" : "text-[10px]"
          )}
        >
          Coming Soon
        </span>
        <p
          className={twMerge(
            "font-semibold text-white/65",
            size === "lg" ? "text-sm" : "text-[11px]"
          )}
        >
          Publishing shortly
        </p>
      </div>
    </div>
  );
}

export default function InsightsPage() {
  const [articles, setArticles] = useState<Article[]>(initialArticles);
  const [videos, setVideos] = useState<VideoType[]>(initialVideos);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(6);
  const [solutionIndex, setSolutionIndex] = useState(0);
  
  // CMS state
  const [isCmsOpen, setIsCmsOpen] = useState(false);
  const [cmsTab, setCmsTab] = useState<"list" | "form" | "seo">("list");
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  
  // Newsletter Form State
  const [newsletterName, setNewsletterName] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterCompany, setNewsletterCompany] = useState("");
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);
  const [newsletterLoading, setNewsletterLoading] = useState(false);

  // Form Fields State
  const [formTitle, setFormTitle] = useState("");
  const [formSlug, setFormSlug] = useState("");
  const [formCategory, setFormCategory] = useState("Industry News");
  const [formExcerpt, setFormExcerpt] = useState("");
  const [formContent, setFormContent] = useState("");
  const [formDate, setFormDate] = useState("");
  const [formReadingTime, setFormReadingTime] = useState("");
  const [formImage, setFormImage] = useState("");
  const [formAuthor, setFormAuthor] = useState("harshil.americaneagle@gmail.com");
  const [formFeatured, setFormFeatured] = useState(false);

  // SEO Settings State
  const [seoTitle, setSeoTitle] = useState("Insights | BEST Financial Technologies");
  const [seoDesc, setSeoDesc] = useState("Explore industry perspectives, payment innovation, compliance updates, and educational resources from BEST.");
  const [seoSuccess, setSeoSuccess] = useState(false);

  // Video Lightbox Modal State
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null);

  // Update HTML document title for SEO demonstration dynamically
  useEffect(() => {
    document.title = seoTitle;
  }, [seoTitle]);

  // Solution rotation interval
  useEffect(() => {
    const timer = setInterval(() => {
      setSolutionIndex((prev) => (prev + 1) % solutionsRotation.length);
    }, 9000);
    return () => clearInterval(timer);
  }, []);

  const featuredSolution = solutionsRotation[solutionIndex];

  // Handle article delete
  const handleDelete = (slug: string) => {
    setArticles((prev) => prev.filter((a) => a.slug !== slug));
  };

  // Handle edit prep
  const handleStartEdit = (article: Article) => {
    setEditingArticle(article);
    setFormTitle(article.title);
    setFormSlug(article.slug);
    setFormCategory(article.category);
    setFormExcerpt(article.excerpt);
    setFormContent(article.content);
    setFormDate(article.date);
    setFormReadingTime(article.readingTime);
    setFormImage(article.image);
    setFormAuthor(article.author);
    setFormFeatured(!!article.featured);
    setCmsTab("form");
  };

  // Reset form
  const resetForm = () => {
    setEditingArticle(null);
    setFormTitle("");
    setFormSlug("");
    setFormCategory("Industry News");
    setFormExcerpt("");
    setFormContent("");
    setFormDate("");
    setFormReadingTime("");
    setFormImage("");
    setFormAuthor("harshil.americaneagle@gmail.com");
    setFormFeatured(false);
  };

  // Auto-generate slug from title
  const handleTitleChange = (val: string) => {
    setFormTitle(val);
    if (!editingArticle) {
      setFormSlug(
        val
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, "")
          .replace(/\s+/g, "-")
      );
    }
  };

  // Handle form submit (Create/Update)
  const handleSaveArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle || !formSlug) return;

    const newArticle: Article = {
      slug: formSlug,
      category: formCategory,
      title: formTitle,
      excerpt: formExcerpt,
      content: formContent,
      date: formDate || new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      readingTime: formReadingTime || "5 min read",
      image: formImage || "/images/best/about-card.jpeg",
      author: formAuthor || "harshil.americaneagle@gmail.com",
      featured: formFeatured
    };

    setArticles((prev) => {
      // If editing, replace
      if (editingArticle) {
        // If featured, make sure to un-feature others
        let updated = prev.map((a) => (a.slug === editingArticle.slug ? newArticle : a));
        if (formFeatured) {
          updated = updated.map((a) => (a.slug !== newArticle.slug ? { ...a, featured: false } : a));
        }
        return updated;
      } else {
        // Create new
        let updated = [newArticle, ...prev];
        if (formFeatured) {
          updated = updated.map((a) => (a.slug !== newArticle.slug ? { ...a, featured: false } : a));
        }
        return updated;
      }
    });

    resetForm();
    setCmsTab("list");
  };

  // Handle Newsletter Submit
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterLoading(true);
    setTimeout(() => {
      setNewsletterLoading(false);
      setNewsletterSuccess(true);
      setNewsletterName("");
      setNewsletterEmail("");
      setNewsletterCompany("");
    }, 1200);
  };

  // Filtered articles logic
  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const categoryMatch = selectedCategory === "All" || article.category === selectedCategory;
      const searchMatch = 
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.category.toLowerCase().includes(searchQuery.toLowerCase());
      return categoryMatch && searchMatch;
    });
  }, [articles, selectedCategory, searchQuery]);

  // Featured article finder (only if explicitly set as featured)
  const featuredArticle = useMemo(() => {
    return articles.find((a) => a.featured) || null;
  }, [articles]);

  // Latest articles (includes all articles in list order under Latest Perspectives)
  const latestArticles = useMemo(() => {
    if (!featuredArticle) return filteredArticles;
    return filteredArticles.filter((a) => a.slug !== featuredArticle.slug);
  }, [filteredArticles, featuredArticle]);

  return (
    <>
      {/* ── HERO BANNER ── */}
      <section className="hero-surface relative overflow-hidden pb-16 text-[#190b35] sm:pb-20 lg:pb-24">
        <HeroSweepBackground gridOpacity={24} sweepOpacity={30} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(155,92,255,0.14),transparent_35%),radial-gradient(circle_at_82%_18%,rgba(34,242,255,0.18),transparent_38%),linear-gradient(105deg,#fcfaff_0%,#f5f0ff_45%,#e8dfff_100%)]" />

        <div className="container-px nav-clearance relative z-10 mx-auto max-w-7xl">
          <HeroEntrance className="text-center">
            <h1 className="heading-hero text-balance text-[#190b35]">
              Insights
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-body leading-relaxed text-[#3d3157]/[0.85]">
              Explore industry perspectives, payment innovation, compliance updates, product announcements, and educational resources from Best Financial Technologies.
            </p>

            {/* Interactive Search Bar */}
            <div className="mx-auto mt-10 max-w-lg relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#3d3157]/45" />
              <input
                type="text"
                placeholder="Search articles, news, or categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-14 pl-12 pr-4 rounded-full border border-violet/16 bg-white shadow-lg shadow-violet/5 outline-none transition-all duration-300 focus:border-violet focus:shadow-violet/12 text-[#190b35] text-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-black text-violet/60 hover:text-violet"
                >
                  Clear
                </button>
              )}
            </div>
          </HeroEntrance>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="bg-soft py-16 text-[#190b35]">
        <div className="container-px mx-auto max-w-7xl">

          {/* ── FEATURED INSIGHT ── */}
          {featuredArticle && !searchQuery && selectedCategory === "All" && (
            <div className="mb-16">
              <h3 className="text-xs font-black uppercase tracking-[0.18em] text-[#3d3157]/60 mb-6">Featured Insight</h3>
              <Link href={`/who-we-are/insights/${featuredArticle.slug}`} className="block group">
                <div className="relative overflow-hidden rounded-[2.5rem] border border-violet/14 bg-white shadow-xl shadow-violet/4 grid lg:grid-cols-2 gap-8 p-6 sm:p-8 transition-all duration-300 hover:border-violet/30 hover:shadow-2xl">
                  {/* Image / Banner */}
                  <div className="relative aspect-[16/9] w-full my-auto overflow-hidden rounded-2xl border border-violet/10 shadow-md bg-slate-900">
                    {featuredArticle.image && (featuredArticle.pdfUrl || featuredArticle.image.includes("/images/best/")) ? (
                      <Image src={featuredArticle.image} alt={featuredArticle.title} fill unoptimized priority className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <ComingSoonBanner size="lg" />
                    )}
                    <div className="absolute left-4 top-4 rounded-full bg-violet px-3.5 py-1 text-[10px] font-black uppercase tracking-wider text-white z-10 shadow-md">
                      {featuredArticle.category}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-col justify-between py-2">
                    <div className="space-y-4">
                      <div className="flex items-center gap-4 text-xs text-[#3d3157]/60 font-semibold">
                        <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {featuredArticle.date}</span>
                        <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {featuredArticle.readingTime}</span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-black text-[#190b35] leading-snug group-hover:text-violet transition-colors">
                        {featuredArticle.title}
                      </h2>
                      <p className="text-sm leading-7 text-[#3d3157]/70 text-balance">
                        {featuredArticle.excerpt}
                      </p>
                    </div>

                    <div className="mt-8">
                      {featuredArticle.pdfUrl || (featuredArticle.image && featuredArticle.image.includes("/images/best/")) ? (
                        <span className="inline-flex items-center gap-2 rounded-full bg-violet px-5 py-2.5 text-xs font-black uppercase tracking-wider text-white shadow hover:bg-violet-600 transition">
                          Read Article <ArrowRight className="h-4 w-4" />
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-2 rounded-full border border-violet/20 bg-violet/8 px-4 py-2 text-xs font-black uppercase tracking-wider text-violet">
                          Coming Soon
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          )}

          {/* ── CATEGORY FILTERS ── */}
          <div className="border-b border-[#190b35]/[0.08] pb-4 mb-10 overflow-x-auto flex gap-2 scrollbar-none">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setVisibleCount(6); // reset pagination
                  }}
                  className={twMerge(
                    "px-5 py-2.5 rounded-full text-xs font-bold transition-all whitespace-nowrap outline-none",
                    isActive
                      ? "bg-violet text-white shadow-md shadow-violet/10"
                      : "bg-[#190b35]/[0.04] text-[#3d3157]/75 hover:bg-[#190b35]/[0.08] hover:text-[#190b35]"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* ── LATEST INSIGHTS GRID ── */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xs font-black uppercase tracking-[0.18em] text-[#3d3157]/60">
                {selectedCategory === "All" ? "Latest Perspectives" : `${selectedCategory} Articles`}
              </h3>
              <p className="text-xs text-[#3d3157]/50 font-bold">
                Showing {Math.min(latestArticles.length, visibleCount)} of {latestArticles.length} entries
              </p>
            </div>

            {latestArticles.length === 0 ? (
              <div className="text-center py-16 rounded-[2.5rem] border border-dashed border-violet/14 bg-white/40">
                <ShieldAlert className="h-10 w-10 text-violet/40 mx-auto mb-4" />
                <h4 className="text-lg font-black text-[#190b35]">No articles found</h4>
                <p className="text-xs text-[#3d3157]/75 mt-1">Try resetting your search query or choosing another category.</p>
              </div>
            ) : (
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {latestArticles.slice(0, visibleCount).map((article) => {
                  const isPublished = !!article.pdfUrl || (article.image && article.image.includes("/images/best/"));
                  const CardWrapper = isPublished ? Link : "div";
                  const wrapperProps = isPublished ? { href: `/who-we-are/insights/${article.slug}` } : {};

                  return (
                    <CardWrapper
                      key={article.slug}
                      {...(wrapperProps as any)}
                      className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-violet/12 bg-white p-5 shadow-[0_8px_30px_rgba(124,58,237,0.01)] transition-all duration-300 hover:border-violet/24 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(124,58,237,0.04)]"
                    >
                      <div>
                        {/* Image / Coming Soon banner */}
                        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl border border-violet/8 bg-slate-900">
                          {isPublished ? (
                            <Image src={article.image} alt={article.title} fill unoptimized className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                          ) : (
                            <ComingSoonBanner size="sm" />
                          )}
                          <div className="absolute left-3 top-3 rounded-full bg-violet/90 backdrop-blur-md px-3 py-0.5 text-[9px] font-black uppercase tracking-wider text-white z-10">
                            {article.category}
                          </div>
                        </div>

                        {/* Info & Meta */}
                        <div className="mt-5 space-y-3">
                          <div className="flex items-center gap-3 text-[10px] text-[#3d3157]/50 font-bold">
                            <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {article.date}</span>
                            <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {article.readingTime}</span>
                          </div>
                          <h4 className="text-base font-black text-[#190b35] leading-snug group-hover:text-violet transition-colors">
                            {article.title}
                          </h4>
                          <p className="text-xs leading-5 text-[#3d3157]/70 line-clamp-3">
                            {article.excerpt}
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[#190b35]/[0.05] flex justify-end">
                        {isPublished ? (
                          <span className="inline-flex items-center gap-1 text-xs font-black uppercase tracking-wider text-violet group-hover:translate-x-1 transition-transform">
                            Read Article <ArrowRight className="h-3 w-3" />
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-black uppercase tracking-wider text-violet/70">
                            Coming Soon
                          </span>
                        )}
                      </div>
                    </CardWrapper>
                  );
                })}
              </div>
            )}

            {/* Pagination / Load More */}
            {latestArticles.length > visibleCount && (
              <div className="mt-12 text-center">
                <button
                  onClick={() => setVisibleCount((prev) => prev + 3)}
                  className="inline-flex items-center gap-2 rounded-full border border-violet/20 bg-white px-6 h-12 text-xs font-black text-[#190b35] hover:bg-violet/5 active:scale-95 transition-all shadow"
                >
                  <RotateCw className="h-4 w-4" /> Load More Articles
                </button>
              </div>
            )}
          </div>

          {/* ── FEATURED SOLUTION PROMOTION CARD ── */}
          {featuredSolution && (
            <div className="mt-20">
              <div className="relative overflow-hidden rounded-[2.5rem] border border-violet/14 bg-[#0c1230] p-8 sm:p-12 text-white shadow-xl shadow-black/10">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(34,242,255,0.18),transparent_30%),radial-gradient(circle_at_84%_18%,rgba(155,92,255,0.18),transparent_36%)]" />
                <div className="relative grid md:grid-cols-[1fr_auto] gap-8 items-center">
                  <div className="space-y-3">
                    <span className="inline-flex rounded-full bg-aqua/10 border border-aqua/20 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-aqua">
                      Featured Solution
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-white">{featuredSolution.title}</h3>
                    <p className="text-sm leading-6 text-white/70 max-w-2xl">{featuredSolution.description}</p>
                  </div>
                  <Link
                    href={featuredSolution.link}
                    className="inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-violet to-aqua px-6 text-xs font-black uppercase tracking-wider text-white shadow-lg hover:brightness-110 active:scale-95 transition-all"
                  >
                    Let&apos;s Explore <ArrowRight className="h-4 w-4 ml-1.5" />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* ── FEATURED RESOURCES ── */}
          <div className="mt-20">
            <div className="mb-8">
              <span className="rounded-full bg-violet/8 border border-violet/16 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-violet">
                Featured Resources
              </span>
              <h3 className="mt-2.5 text-2xl font-black text-[#190b35]">Corporate Decks & Pitch Materials</h3>
              <p className="text-xs text-[#3d3157]/60 mt-1">Download original slides, executive PDFs, or view the presentation video online.</p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2">
              {featuredResources.map((res) => (
                <div
                  key={res.id}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-violet/12 bg-white p-6 shadow-[0_8px_30px_rgba(124,58,237,0.01)] transition-all duration-300 hover:border-violet/24 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(124,58,237,0.04)]"
                >
                  <div>
                    {/* Thumbnail representation */}
                    <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl border border-violet/8 bg-[#f4f0ff]">
                      <Image
                        src={res.thumbnail}
                        alt={res.title}
                        fill
                        unoptimized
                        className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                      <div 
                        onClick={() => setActiveVideoUrl(res.videoUrl)}
                        className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center cursor-pointer"
                      >
                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-violet/90 text-white shadow-lg backdrop-blur-sm transform scale-90 group-hover:scale-100 transition-transform duration-300 hover:bg-violet hover:scale-110">
                          <Play className="h-6 w-6 fill-white text-white ml-0.5" />
                        </span>
                      </div>
                      <span className="absolute top-3 right-3 rounded-full bg-black/60 backdrop-blur-md px-3 py-0.5 text-[9px] font-black uppercase tracking-wider text-white z-10 pointer-events-none">
                        Slide Deck
                      </span>
                    </div>

                    {/* Content */}
                    <div className="mt-5 space-y-2">
                      <h4 className="text-base font-black text-[#190b35] leading-snug group-hover:text-violet transition-colors">
                        {res.title}
                      </h4>
                      {res.subtitle && (
                        <p className="text-xs font-bold text-violet uppercase tracking-wider">
                          {res.subtitle}
                        </p>
                      )}
                      <p className="text-xs leading-5 text-[#3d3157]/70">
                        {res.description}
                      </p>
                    </div>
                  </div>

                  {/* Actions / Downloads */}
                  <div className="mt-6 pt-4 border-t border-[#190b35]/[0.05] grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setActiveVideoUrl(res.videoUrl)}
                      className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-violet/5 hover:bg-violet/10 text-violet text-[10px] font-black uppercase tracking-wider transition-all"
                    >
                      <Play className="h-3 w-3 fill-violet text-violet" /> Watch Online
                    </button>
                    <a
                      href={res.pdfUrl}
                      download
                      className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-violet/5 hover:bg-violet/10 text-violet text-[10px] font-black uppercase tracking-wider transition-all"
                    >
                      <FileText className="h-3 w-3" /> PDF Format
                    </a>
                    <a
                      href={res.pptxUrl}
                      download
                      className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-violet/5 hover:bg-violet/10 text-violet text-[10px] font-black uppercase tracking-wider transition-all"
                    >
                      <Presentation className="h-3 w-3" /> PPTX Format
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── VIDEO LIBRARY ── */}
          <div className="mt-20">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="rounded-full bg-violet/8 border border-violet/16 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-violet">
                  Video Library
                </span>
                <h3 className="mt-2.5 text-2xl font-black text-[#190b35]">Latest Video Insights</h3>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {videos.map((vid) => (
                <div
                  key={vid.id}
                  onClick={() => setActiveVideoUrl(vid.videoUrl)}
                  className="group rounded-2xl border border-violet/12 bg-white/60 p-4 shadow-[0_8px_30px_rgb(124,58,237,0.01)] backdrop-blur-sm transition-all duration-300 hover:border-violet/24 hover:-translate-y-0.5 hover:bg-white cursor-pointer"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-violet/8 bg-[#190b35]/10">
                    <Image
                      src={vid.thumbnail}
                      alt={vid.title}
                      fill
                      unoptimized
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-violet/90 text-white shadow-lg backdrop-blur-sm transform scale-90 group-hover:scale-100 transition-transform duration-300">
                        <Video className="h-5 w-5 fill-white text-white" />
                      </span>
                    </div>
                    <span className="absolute bottom-2 right-2 rounded bg-black/75 px-1.5 py-0.5 text-[10px] font-black text-white z-10">
                      {vid.duration}
                    </span>
                  </div>

                  <div className="mt-4 space-y-1.5">
                    <h4 className="text-sm font-black text-[#190b35] line-clamp-1 group-hover:text-violet transition-colors">
                      {vid.title}
                    </h4>
                    <p className="text-xs leading-5 text-[#3d3157]/70 line-clamp-2">
                      {vid.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── NEWSLETTER SIGNUP ── */}
          <div className="mt-20 border-t border-[#190b35]/[0.08] pt-16">
            <div className="relative overflow-hidden rounded-[2.5rem] border border-violet/14 bg-white p-8 sm:p-12 shadow-xl shadow-violet/4 text-center max-w-4xl mx-auto">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(124,58,237,0.04),transparent_35%),radial-gradient(circle_at_82%_18%,rgba(34,242,255,0.06),transparent_38%)]" />
              <div className="relative max-w-2xl mx-auto space-y-4">
                <span className="inline-flex rounded-full bg-violet/8 border border-violet/16 px-3.5 py-1 text-[10px] font-black uppercase tracking-wider text-violet">
                  Newsletter
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-[#190b35]">Stay Ahead of Payment Innovation</h3>
                <p className="text-sm text-[#3d3157]/75">
                  Subscribe to receive monthly perspectives on compliant card programs, digital wallets, and regulatory payment updates.
                </p>

                {newsletterSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#10b981]/10 border border-[#10b981]/20 px-6 py-3 text-xs font-black text-[#10b981] mt-6"
                  >
                    <Check className="h-4 w-4" /> Subscription Successful! Welcome to BEST Insights.
                  </motion.div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="mt-8 grid gap-4 sm:grid-cols-3">
                    <input
                      type="text"
                      placeholder="Name"
                      value={newsletterName}
                      onChange={(e) => setNewsletterName(e.target.value)}
                      className="h-12 px-4 rounded-full border border-violet/16 bg-white outline-none focus:border-violet text-sm"
                      required
                    />
                    <input
                      type="email"
                      placeholder="Email Address"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      className="h-12 px-4 rounded-full border border-violet/16 bg-white outline-none focus:border-violet text-sm"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Company (optional)"
                      value={newsletterCompany}
                      onChange={(e) => setNewsletterCompany(e.target.value)}
                      className="h-12 px-4 rounded-full border border-violet/16 bg-white outline-none focus:border-violet text-sm"
                    />
                    <button
                      type="submit"
                      disabled={newsletterLoading}
                      className="sm:col-span-3 mt-2 h-12 w-full rounded-full bg-violet font-bold text-white shadow hover:bg-violet-600 active:scale-98 transition flex items-center justify-center gap-2"
                    >
                      {newsletterLoading ? "Subscribing..." : "Stay Updated"}
                      <Send className="h-4 w-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* ── CONTACT CTA ── */}
          <div className="mt-20 border-t border-[#190b35]/[0.08] pt-16 text-center max-w-4xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-black text-[#190b35]">Ready to Build Your Next Payment Solution?</h3>
            <p className="mt-4 text-sm text-[#3d3157]/75">
              Discuss your custom card program, digital wallet, or regulatory gateway with our executive team.
            </p>
            <div className="mt-8 flex justify-center">
              <Link href="/contact" className={twMerge(premiumButtonLayout, premiumButtonSizes.md)}>
                Contact Us <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ── CMS INTERACTIVE DASHBOARD MODAL/DRAWER ── */}
      <AnimatePresence>
        {isCmsOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[400] flex items-center justify-end bg-black/50 backdrop-blur-sm"
          >
            <div className="absolute inset-0" onClick={() => setIsCmsOpen(false)} />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="relative h-full w-full max-w-2xl bg-slate-900 text-white shadow-2xl flex flex-col justify-between overflow-hidden"
            >
              {/* Header */}
              <div className="border-b border-white/10 p-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-aqua animate-spin-slow" />
                  <div>
                    <h3 className="text-lg font-black">BEST CMS Dashboard</h3>
                    <p className="text-[10px] text-white/50">Edit content state dynamically for demonstration</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsCmsOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/70 hover:bg-white/5 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Tabs navigation */}
              <div className="border-b border-white/10 px-6 py-2 bg-slate-950 flex gap-4">
                <button
                  onClick={() => setCmsTab("list")}
                  className={twMerge(
                    "text-xs font-bold py-2 border-b-2 transition-colors",
                    cmsTab === "list" ? "border-aqua text-aqua" : "border-transparent text-white/60 hover:text-white"
                  )}
                >
                  Manage Articles ({articles.length})
                </button>
                <button
                  onClick={() => {
                    resetForm();
                    setCmsTab("form");
                  }}
                  className={twMerge(
                    "text-xs font-bold py-2 border-b-2 transition-colors",
                    cmsTab === "form" ? "border-aqua text-aqua" : "border-transparent text-white/60 hover:text-white"
                  )}
                >
                  {editingArticle ? "Edit Article" : "Create Article"}
                </button>
                <button
                  onClick={() => setCmsTab("seo")}
                  className={twMerge(
                    "text-xs font-bold py-2 border-b-2 transition-colors",
                    cmsTab === "seo" ? "border-aqua text-aqua" : "border-transparent text-white/60 hover:text-white"
                  )}
                >
                  SEO Metadata
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">

                {/* TAB 1: LIST ARTICLES */}
                {cmsTab === "list" && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-black uppercase text-aqua">Articles Database</h4>
                    <div className="space-y-3">
                      {articles.map((art) => (
                        <div
                          key={art.slug}
                          className="flex items-center justify-between p-4 rounded-xl border border-white/5 bg-white/[0.03]"
                        >
                          <div className="min-w-0 pr-4">
                            <div className="flex items-center gap-2">
                              <span className="text-[9px] font-black uppercase bg-violet/20 border border-violet/30 px-2 py-0.5 rounded text-violet-300">
                                {art.category}
                              </span>
                              {art.featured && (
                                <span className="text-[9px] font-black uppercase bg-amber-500/20 border border-amber-500/30 px-2 py-0.5 rounded text-amber-300">
                                  Featured
                                </span>
                              )}
                            </div>
                            <p className="mt-1.5 text-sm font-black truncate">{art.title}</p>
                            <p className="text-[10px] text-white/40 mt-0.5">Author: {art.author} | {art.date}</p>
                          </div>
                          <div className="flex gap-2 shrink-0">
                            <button
                              onClick={() => handleStartEdit(art)}
                              className="p-2 rounded bg-blue-500/20 hover:bg-blue-500/40 text-blue-300 transition"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(art.slug)}
                              className="p-2 rounded bg-red-500/20 hover:bg-red-500/40 text-red-300 transition"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 2: ARTICLE FORM (CREATE/EDIT) */}
                {cmsTab === "form" && (
                  <form onSubmit={handleSaveArticle} className="space-y-4">
                    <h4 className="text-sm font-black uppercase text-aqua">
                      {editingArticle ? "Modify Existing Insight" : "Publish New Article"}
                    </h4>
                    
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5 sm:col-span-2">
                        <label className="text-xs font-bold text-white/70">Article Title</label>
                        <input
                          type="text"
                          required
                          value={formTitle}
                          onChange={(e) => handleTitleChange(e.target.value)}
                          placeholder="e.g. Navigating PCI Compliance"
                          className="w-full h-11 px-3 rounded bg-slate-800 border border-white/10 text-white outline-none focus:border-aqua text-sm"
                        />
                      </div>

                      <div className="space-y-1.5 sm:col-span-2">
                        <label className="text-xs font-bold text-white/70">Clean URL Slug</label>
                        <input
                          type="text"
                          required
                          value={formSlug}
                          onChange={(e) => setFormSlug(e.target.value)}
                          placeholder="e.g. navigating-pci-compliance"
                          className="w-full h-11 px-3 rounded bg-slate-800 border border-white/10 text-white outline-none focus:border-aqua text-sm"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-white/70">Category</label>
                        <select
                          value={formCategory}
                          onChange={(e) => setFormCategory(e.target.value)}
                          className="w-full h-11 px-3 rounded bg-slate-800 border border-white/10 text-white outline-none focus:border-aqua text-sm"
                        >
                          {CATEGORIES.filter((c) => c !== "All").map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-white/70">Author</label>
                        <input
                          type="text"
                          value={formAuthor}
                          onChange={(e) => setFormAuthor(e.target.value)}
                          className="w-full h-11 px-3 rounded bg-slate-800 border border-white/10 text-white outline-none focus:border-aqua text-sm"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-white/70">Publish Date (Optional)</label>
                        <input
                          type="text"
                          value={formDate}
                          onChange={(e) => setFormDate(e.target.value)}
                          placeholder="e.g. June 29, 2026"
                          className="w-full h-11 px-3 rounded bg-slate-800 border border-white/10 text-white outline-none focus:border-aqua text-sm"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-white/70">Reading Time</label>
                        <input
                          type="text"
                          value={formReadingTime}
                          onChange={(e) => setFormReadingTime(e.target.value)}
                          placeholder="e.g. 5 min read"
                          className="w-full h-11 px-3 rounded bg-slate-800 border border-white/10 text-white outline-none focus:border-aqua text-sm"
                        />
                      </div>

                      <div className="space-y-1.5 sm:col-span-2">
                        <label className="text-xs font-bold text-white/70">Featured Image URL (Optional)</label>
                        <input
                          type="text"
                          value={formImage}
                          onChange={(e) => setFormImage(e.target.value)}
                          placeholder="e.g. /images/best/about-card.jpeg"
                          className="w-full h-11 px-3 rounded bg-slate-800 border border-white/10 text-white outline-none focus:border-aqua text-sm"
                        />
                      </div>

                      <div className="space-y-1.5 sm:col-span-2">
                        <label className="text-xs font-bold text-white/70">Short Excerpt</label>
                        <textarea
                          required
                          value={formExcerpt}
                          onChange={(e) => setFormExcerpt(e.target.value)}
                          rows={2}
                          className="w-full p-3 rounded bg-slate-800 border border-white/10 text-white outline-none focus:border-aqua text-sm"
                        />
                      </div>

                      <div className="space-y-1.5 sm:col-span-2">
                        <label className="text-xs font-bold text-white/70">Article Body Content (Markdown/HTML Support)</label>
                        <textarea
                          required
                          value={formContent}
                          onChange={(e) => setFormContent(e.target.value)}
                          rows={8}
                          className="w-full p-3 rounded bg-slate-800 border border-white/10 text-white outline-none focus:border-aqua text-sm"
                        />
                      </div>

                      <div className="flex items-center gap-3 sm:col-span-2 py-2">
                        <input
                          type="checkbox"
                          id="formFeatured"
                          checked={formFeatured}
                          onChange={(e) => setFormFeatured(e.target.checked)}
                          className="h-5 w-5 rounded bg-slate-800 accent-aqua"
                        />
                        <label htmlFor="formFeatured" className="text-xs font-bold text-white/80 cursor-pointer select-none">
                          Feature this article at the top of the Insights page
                        </label>
                      </div>
                    </div>

                    <div className="pt-4 flex gap-3">
                      <button
                        type="submit"
                        className="flex-1 h-12 rounded bg-gradient-to-r from-violet to-aqua font-bold text-white shadow hover:brightness-110 active:scale-98 transition flex items-center justify-center gap-2"
                      >
                        <Check className="h-4 w-4" /> Save Article
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          resetForm();
                          setCmsTab("list");
                        }}
                        className="px-6 h-12 rounded border border-white/10 hover:bg-white/5 text-white/70 transition"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                {/* TAB 3: SEO METADATA SETTINGS */}
                {cmsTab === "seo" && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-black uppercase text-aqua">SEO Configuration</h4>
                    <p className="text-xs text-white/60">Configure the meta tags and page titles dynamically for web crawlers.</p>

                    {seoSuccess && (
                      <div className="p-3 rounded bg-[#10b981]/10 border border-[#10b981]/20 text-xs font-bold text-[#10b981] flex items-center gap-1.5">
                        <Check className="h-4 w-4" /> SEO settings updated successfully!
                      </div>
                    )}

                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-white/70">HTML Page Title Tag</label>
                        <input
                          type="text"
                          value={seoTitle}
                          onChange={(e) => setSeoTitle(e.target.value)}
                          className="w-full h-11 px-3 rounded bg-slate-800 border border-white/10 text-white outline-none focus:border-aqua text-sm"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-white/70">Meta Description</label>
                        <textarea
                          value={seoDesc}
                          onChange={(e) => setSeoDesc(e.target.value)}
                          rows={4}
                          className="w-full p-3 rounded bg-slate-800 border border-white/10 text-white outline-none focus:border-aqua text-sm"
                        />
                      </div>
                      <button
                        onClick={() => {
                          setSeoSuccess(true);
                          setTimeout(() => setSeoSuccess(false), 2000);
                        }}
                        className="h-11 w-full rounded bg-aqua font-bold text-slate-900 hover:brightness-110 active:scale-98 transition flex items-center justify-center gap-2"
                      >
                        Save SEO Settings
                      </button>
                    </div>
                  </div>
                )}

              </div>

              {/* Footer */}
              <div className="border-t border-white/10 p-6 bg-slate-950 text-center">
                <p className="text-[10px] text-white/40">BEST Financial Technologies CMS (Interactive Demo Panel)</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video Lightbox Modal */}
      <AnimatePresence>
        {activeVideoUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[500] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            {/* Backdrop Click Close */}
            <div className="absolute inset-0" onClick={() => setActiveVideoUrl(null)} />
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-4xl aspect-video rounded-3xl overflow-hidden bg-black border border-white/10 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveVideoUrl(null)}
                className="absolute right-4 top-4 z-[510] flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white border border-white/10 hover:bg-black/80 hover:scale-105 active:scale-95 transition-all"
                aria-label="Close video"
              >
                <X className="h-5 w-5" />
              </button>
              
              {activeVideoUrl.endsWith(".mp4") ? (
                <video
                  src={activeVideoUrl}
                  controls
                  autoPlay
                  className="w-full h-full object-contain"
                />
              ) : (
                <iframe
                  src={`${activeVideoUrl}?autoplay=1`}
                  title="Video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
