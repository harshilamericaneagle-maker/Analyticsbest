"use client";

import { motion } from "framer-motion";
import { Mail, CalendarClock } from "lucide-react";
import { HeroEntrance } from "@/components/animations/HeroEntrance";
import { site } from "@/data/site";
import { SURVEY_EMBED_URL } from "@/components/chat/BestChatbot";
import { HeroSweepBackground } from "@/components/best/HeroSweepBackground";

export default function ContactPage() {
  return (
    <>
      <section className="hero-surface relative overflow-hidden pb-16 text-[#190b35] sm:pb-20 lg:pb-24">
        <HeroSweepBackground gridOpacity={24} sweepOpacity={30} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(155,92,255,0.14),transparent_35%),radial-gradient(circle_at_82%_18%,rgba(34,242,255,0.18),transparent_38%),linear-gradient(105deg,#fcfaff_0%,#f5f0ff_45%,#e8dfff_100%)]" />

        <div className="container-px nav-clearance relative z-10 mx-auto max-w-5xl">
          {/* Main Copy & Headers */}
          <HeroEntrance className="text-center">
            <span className="inline-flex rounded-full border border-violet/20 bg-white/70 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-violet shadow-[0_0_34px_rgba(124,58,237,0.12)] backdrop-blur">
              Let’s Connect
            </span>
            <h1 className="mt-6 heading-hero text-balance text-[#190b35]">
              Discuss Your Payment Ecosystem
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-body leading-relaxed text-[#3d3157]/[0.85]">
              Connect with BEST Financial Technologies to explore card programs, donation platforms, DUB Hub E-Wallet, POS reporting, or compliance-focused payment infrastructure.
            </p>
          </HeroEntrance>

          {/* Centerpiece: Premium Card / Container Around Iframe */}
          {SURVEY_EMBED_URL ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative mt-12 overflow-hidden rounded-[2.5rem] border border-violet/16 bg-white p-6 shadow-[0_28px_80px_rgba(124,58,237,0.14)] backdrop-blur-xl sm:p-10"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#190b35]/[0.06] pb-5 mb-6 gap-4">
                <div>
                  <span className="rounded-full bg-violet/8 border border-violet/16 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-violet">
                    Primary Pathway
                  </span>
                  <h3 className="mt-2.5 text-xl font-black text-[#190b35]">Payment Ecosystem Survey</h3>
                </div>
                <span className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-wider text-[#10b981] bg-[#10b981]/10 px-2 py-0.5 rounded self-start sm:self-auto">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#10b981] animate-ping" />
                  Active Intake
                </span>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-violet/14 bg-soft shadow-inner">
                <iframe
                  title="BEST Financial Technologies Survey"
                  src={SURVEY_EMBED_URL}
                  className="min-h-[800px] w-full border-0"
                  height="900"
                  loading="lazy"
                  allow="clipboard-write"
                />
              </div>
            </motion.div>
          ) : null}

          {/* Founder Contact / Speed Info Tiles */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex gap-4 rounded-[1.5rem] border border-violet/12 bg-white p-5 shadow-[0_8px_30px_rgba(124,58,237,0.04)]">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet/10 text-violet">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.16em] text-violet">Direct Email</p>
                <a href={`mailto:${site.contactEmail}`} className="mt-1 block text-sm font-black text-[#190b35] hover:text-violet transition-colors">
                  {site.contactEmail}
                </a>
              </div>
            </div>
            <div className="flex gap-4 rounded-[1.5rem] border border-violet/12 bg-white p-5 shadow-[0_8px_30px_rgba(124,58,237,0.04)]">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet/10 text-violet">
                <CalendarClock className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.16em] text-violet">Intake Response</p>
                <p className="mt-1 text-sm font-black text-[#190b35]">
                  {site.responseTime}
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
