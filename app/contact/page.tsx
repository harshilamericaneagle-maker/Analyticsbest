"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ClipboardList, Mail, CalendarClock, CheckCircle2, AlertTriangle, ArrowDown } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { ContactTrustSection } from "@/components/contact/ContactTrustSection";
import { site } from "@/data/site";
import { SURVEY_EMBED_URL } from "@/components/chat/BestChatbot";
import { HeroSweepBackground } from "@/components/best/HeroSweepBackground";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { twMerge } from "tailwind-merge";

export default function ContactPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      <section className="hero-surface relative overflow-hidden pb-16 text-[#190b35] sm:pb-20 lg:pb-24">
        <HeroSweepBackground gridOpacity={24} sweepOpacity={30} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(155,92,255,0.14),transparent_35%),radial-gradient(circle_at_82%_18%,rgba(34,242,255,0.18),transparent_38%),linear-gradient(105deg,#fcfaff_0%,#f5f0ff_45%,#e8dfff_100%)]" />

        <div className="container-px nav-clearance relative z-10 mx-auto max-w-5xl">
          {/* Main Copy & Headers */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <span className="inline-flex rounded-full border border-violet/20 bg-white/70 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-violet shadow-[0_0_34px_rgba(124,58,237,0.12)] backdrop-blur">
              Let’s Connect
            </span>
            <h1 className="mt-6 heading-hero text-balance text-[#190b35]">
              Discuss Your Payment Ecosystem
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-body leading-relaxed text-[#3d3157]/[0.85]">
              Connect with BEST Financial Technologies to explore card programs, donation platforms, DubHub E-Wallet, POS reporting, or compliance-focused payment infrastructure.
            </p>
          </motion.div>

          {/* Centerpiece: Premium Card / Container Around Iframe or Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-12 overflow-hidden rounded-[2.5rem] border border-violet/16 bg-white p-6 shadow-[0_28px_80px_rgba(124,58,237,0.14)] backdrop-blur-xl sm:p-10"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-violet/10 pb-5 mb-6 gap-4">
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

            {SURVEY_EMBED_URL ? (
              <div className="relative overflow-hidden rounded-2xl border border-violet/14 bg-soft shadow-inner">
                <iframe
                  title="BEST payment ecosystem survey"
                  src={SURVEY_EMBED_URL}
                  className="min-h-[520px] w-full border-0"
                />
              </div>
            ) : (
              /* Beautiful Interactive Placeholder Survey Container */
              <div
                className="relative overflow-hidden rounded-2xl border border-dashed border-violet/28 bg-gradient-to-br from-violet/5 via-soft to-white px-6 py-12 text-center flex flex-col items-center justify-center min-h-[440px]"
                aria-label="Survey embed placeholder"
              >
                {/* Visual Accent */}
                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet/5 blur-3xl" />
                <div className="absolute -left-16 -bottom-16 h-48 w-48 rounded-full bg-cyan-500/5 blur-3xl" />

                <ClipboardList className="h-14 w-14 text-violet/40 animate-pulse" />
                <h4 className="mt-5 text-xl font-black text-[#190b35]">Ecosystem Intake Placeholder</h4>
                <p className="mt-3 max-w-md text-sm leading-6 text-[#3d3157]/[0.72]">
                  Bob&apos;s custom survey intake will be loaded here. Map the <span className="font-mono text-violet font-semibold">NEXT_PUBLIC_BEST_SURVEY_URL</span> environment variable to embed your live survey form.
                </p>

                <div className="mt-8 grid gap-3 max-w-lg w-full text-left sm:grid-cols-2 text-xs text-[#3d3157]/[0.78]">
                  {[
                    "Custom card programs (limits & issuers)",
                    "DubHub E-Wallet integration needs",
                    "Custom Donation Platforms workflow",
                    "POS & high-compliance CTR filing"
                  ].map((feat) => (
                    <div key={feat} className="flex items-center gap-2 bg-white/70 border border-violet/8 px-3.5 py-2.5 rounded-xl backdrop-blur-sm">
                      <CheckCircle2 className="h-4 w-4 text-violet shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Bottom Form Actions inside the Survey Card */}
            <div className="mt-8 border-t border-violet/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-[#3d3157]/60 text-center sm:text-left">
                Prefer to write us a direct message instead of completing the survey?
              </p>
              
              <button
                type="button"
                onClick={() => {
                  setShowForm((prev) => !prev);
                  if(!showForm) {
                    setTimeout(() => {
                      document.getElementById("fallback-form-scroll")?.scrollIntoView({ behavior: "smooth" });
                    }, 100);
                  }
                }}
                className={twMerge(
                  "focus-ring inline-flex h-11 items-center justify-center gap-2 rounded-full border px-6 text-xs font-black uppercase tracking-wider transition duration-300",
                  showForm 
                    ? "border-violet/40 bg-violet/8 text-violet hover:bg-violet/12"
                    : "border-violet/18 bg-white text-violet shadow-soft hover:bg-violet/5 hover:border-violet/28"
                )}
              >
                {showForm ? "Hide Contact Form" : "Open Contact Form"}
                <ArrowDown className={twMerge("h-3.5 w-3.5 transition-transform duration-300", showForm ? "rotate-180" : "")} />
              </button>
            </div>
          </motion.div>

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

          <div id="fallback-form-scroll" className="scroll-mt-28" />

          {/* Smooth Collapsible Form Container using Framer Motion */}
          <AnimatePresence>
            {showForm && (
              <motion.div
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: "auto", marginTop: 32 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="rounded-[2.5rem] border border-violet/16 bg-white p-6 shadow-[0_28px_80px_rgba(124,58,237,0.1)] sm:p-10">
                  <div className="border-b border-violet/10 pb-4 mb-6">
                    <span className="rounded-full bg-violet/8 border border-violet/16 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-violet">
                      Fallback Form
                    </span>
                    <h3 className="mt-2.5 text-xl font-black text-[#190b35]">Direct Message Intake</h3>
                    <p className="mt-1 text-xs text-[#3d3157]/70">
                      Send your program details below and our payment architecture team will reach out directly.
                    </p>
                  </div>
                  <ContactForm />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </section>

      {/* Trust & Credibility Section */}
      <ContactTrustSection />
    </>
  );
}
