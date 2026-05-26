"use client";

import { motion } from "framer-motion";
import { 
  BarChart3, 
  Scale, 
  ShieldCheck, 
  Store, 
  Activity, 
  FileText, 
  CheckCircle2, 
  TrendingUp, 
  RefreshCw, 
  Layers, 
  ArrowRight,
  AlertTriangle,
  Server
} from "lucide-react";
import Link from "next/link";
import { BestPageShell } from "@/components/best/PageShell";
import { site } from "@/data/site";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { twMerge } from "tailwind-merge";

// NOTE: This page framework is built to be highly editable. 
// Bob has not finalized the wording, so we mark it as "Copy pending Bob confirmation" or "Draft Framework" where relevant.
export default function Page() {
  return (
    <BestPageShell
      eyebrow="Product Draft Framework"
      title="POS & Reporting Systems"
      description="Cannabis, C-Stores, Compliance"
    >
      {/* Notice Banner */}
      <section className="bg-soft border-y border-violet/14 py-4">
        <div className="container-px mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet/10 text-violet">
              <AlertTriangle className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-bold text-[#190b35]">Wording Draft & Framework</p>
              <p className="text-xs text-[#3d3157]/70">This page is marked as a placeholder awaiting final copy from Bob.</p>
            </div>
          </div>
          <span className="rounded-full border border-violet/32 bg-white px-3.5 py-1 text-xs font-black uppercase tracking-wider text-violet">
            Draft v1.2 Awaiting Review
          </span>
        </div>
      </section>

      {/* Main Core Framework Grid */}
      <section className="bg-soft py-16 text-[#190b35] sm:py-20">
        <div className="container-px mx-auto max-w-7xl grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          
          {/* Left Column: Placeholders & Core Segments */}
          <div className="space-y-10">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Enterprise Segments</p>
              <h2 className="mt-3 heading-section">Custom POS & Highly-Regulated Integrations</h2>
              <p className="mt-4 text-body">
                Flexible data frameworks designed to connect cash-intensive retail setups directly with robust banking and automated compliance workflows.
              </p>
            </div>

            {/* Cannabis Segment Card */}
            <div className="rounded-[1.5rem] border border-violet/14 bg-white p-8 shadow-[0_12px_40px_rgba(124,58,237,0.06)] transition-all hover:border-violet/24">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet/10 text-violet">
                  <Layers className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-black">Cannabis Retail POS Support</h3>
              </div>
              <p className="mt-4 text-sm leading-7 text-[#3d3157]/[0.78]">
                Draft framework for cash-reconciliation, state compliance pipelines, and customized POS endpoint integrations. Optimized to keep dispensaries compliant at the checkout line.
              </p>
              <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-violet/5 px-3 py-1 text-[11px] font-bold text-violet/75">
                <CheckCircle2 className="h-3 w-3" /> [Wording Pending Final Confirmation]
              </div>
            </div>

            {/* C-Stores Card */}
            <div className="rounded-[1.5rem] border border-violet/14 bg-white p-8 shadow-[0_12px_40px_rgba(124,58,237,0.06)] transition-all hover:border-violet/24">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet/10 text-violet">
                  <Store className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-black">Convenience Store (C-Stores) Systems</h3>
              </div>
              <p className="mt-4 text-sm leading-7 text-[#3d3157]/[0.78]">
                Framework designed for fast card transactions, cash management reconciliation, multi-station terminal reporting, and high-frequency store reporting dashboards.
              </p>
              <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-violet/5 px-3 py-1 text-[11px] font-bold text-violet/75">
                <CheckCircle2 className="h-3 w-3" /> [Wording Pending Final Confirmation]
              </div>
            </div>

            {/* Compliance & CTR Card */}
            <div className="rounded-[1.5rem] border border-violet/14 bg-white p-8 shadow-[0_12px_40px_rgba(124,58,237,0.06)] transition-all hover:border-violet/24">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet/10 text-violet">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-black">Compliance & Automatic CTR Filing</h3>
              </div>
              <p className="mt-4 text-sm leading-7 text-[#3d3157]/[0.78]">
                Real-time Currency Transaction Report (CTR) automation, BSA monitoring, and risk indicators to manage regulatory filings dynamically and prevent operational bottlenecks.
              </p>
              <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-violet/5 px-3 py-1 text-[11px] font-bold text-violet/75">
                <CheckCircle2 className="h-3 w-3" /> [Wording Pending Final Confirmation]
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Live Dashboard Mockup */}
          <div className="relative">
            {/* Pulsing glow background element */}
            <div className="absolute -inset-4 rounded-[2.5rem] bg-violet/10 blur-3xl opacity-60" />

            <div className="relative overflow-hidden rounded-[2rem] border border-violet/20 bg-white p-6 shadow-[0_28px_80px_rgba(124,58,237,0.14)] backdrop-blur-xl">
              {/* Virtual Mockup Interface */}
              <div className="rounded-xl bg-[#190b35] text-white p-5 font-sans">
                {/* Mockup Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                    <span className="ml-2 text-[10px] font-bold uppercase tracking-wider text-white/50">
                      POS & Reporting Workspace v2.0
                    </span>
                  </div>
                  <span className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-wider text-[#10b981] bg-[#10b981]/10 px-2 py-0.5 rounded">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10b981] animate-ping" />
                    LIVE
                  </span>
                </div>

                {/* Dashboard Indicators */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="rounded-lg border border-white/5 bg-white/5 p-3">
                    <p className="text-[10px] text-white/40 font-bold uppercase">Compliance Score</p>
                    <p className="text-lg font-black text-[#10b981]">100% Approved</p>
                  </div>
                  <div className="rounded-lg border border-white/5 bg-white/5 p-3">
                    <p className="text-[10px] text-white/40 font-bold uppercase">CTR Filings Today</p>
                    <p className="text-lg font-black text-violet-300">14 Automated</p>
                  </div>
                </div>

                {/* Simulated Chart Container */}
                <div className="rounded-lg bg-white/5 p-4 border border-white/5 mb-5">
                  <div className="flex items-center justify-between mb-3 text-xs text-white/60">
                    <p className="font-bold">Reconciliation Flow</p>
                    <p className="text-[10px] text-white/40">Last 7 Days</p>
                  </div>
                  {/* Dashboard vertical bars */}
                  <div className="flex items-end justify-between gap-2 h-24 pt-2">
                    {[35, 68, 48, 92, 58, 80, 70].map((height, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <div 
                          className="w-full rounded-t bg-gradient-to-t from-violet to-violet-300 transition-all duration-500" 
                          style={{ height: `${height * 0.7}px` }} 
                        />
                        <span className="text-[8px] text-white/30">Day {i + 1}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Real-time Transactions Feed */}
                <div className="rounded-lg bg-white/5 p-4 border border-white/5 text-[11px]">
                  <p className="text-[10px] text-white/40 font-bold uppercase tracking-wider mb-2">Real-Time Activity Monitor</p>
                  <div className="space-y-2 font-mono">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-[#10b981]">✓ TX #4928 (Dispensary #1)</span>
                      <span className="text-white/60">$245.50</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-[#10b981]">✓ TX #4927 (C-Store #3)</span>
                      <span className="text-white/60">$42.80</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-violet-300">⚙ CTR Auto-File #084</span>
                      <span className="text-[#10b981] font-bold">SUCCESS</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#10b981]">✓ TX #4926 (C-Store #2)</span>
                      <span className="text-white/60">$108.15</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Framework metadata summary box */}
              <div className="mt-6 border-t border-violet/14 pt-4">
                <p className="text-xs font-black uppercase tracking-wider text-violet">Interactive Mockup Highlights</p>
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-[#3d3157]/[0.78]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-violet shrink-0" />
                    <span>Real-time transaction flow</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-violet shrink-0" />
                    <span>Reconciliation chart</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-violet shrink-0" />
                    <span>Compliance score indicators</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-violet shrink-0" />
                    <span>BSA status console</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Reporting & Operational Workflows Section */}
      <section className="bg-soft py-16 text-[#190b35] sm:py-20 border-t border-violet/14">
        <div className="container-px mx-auto max-w-7xl">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Workflows & Intelligence</p>
            <h2 className="mt-3 heading-section">Reporting Workflows, Reconciliation, & Monitoring</h2>
            <p className="mt-4 max-w-2xl text-body">
              How the platform consolidates transaction pipelines, matches ledgers, and detects anomalies dynamically.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            
            {/* Reconciliation */}
            <div className="rounded-[1.5rem] border border-violet/14 bg-white p-6 shadow-[0_12px_40px_rgba(124,58,237,0.06)]">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-violet/10 text-sm font-black text-violet">
                1
              </span>
              <h3 className="mt-4 text-xl font-black">Reconciliation</h3>
              <p className="mt-3 text-sm leading-7 text-[#3d3157]/75">
                Automated matching engine that ties physical sales outputs, card deposits, and cash collections directly with bank ledger records to minimize auditing hours.
              </p>
              <div className="mt-3 text-[10px] font-black text-violet bg-violet/5 px-2.5 py-1 rounded inline-block">
                [Wording Pending Confirmation]
              </div>
            </div>

            {/* Monitoring */}
            <div className="rounded-[1.5rem] border border-violet/14 bg-white p-6 shadow-[0_12px_40px_rgba(124,58,237,0.06)]">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-violet/10 text-sm font-black text-violet">
                2
              </span>
              <h3 className="mt-4 text-xl font-black">Monitoring</h3>
              <p className="mt-3 text-sm leading-7 text-[#3d3157]/75">
                Dynamic transaction velocity monitoring, risk score evaluation, and automatic AML compliance checks happening synchronously as items are rung up.
              </p>
              <div className="mt-3 text-[10px] font-black text-violet bg-violet/5 px-2.5 py-1 rounded inline-block">
                [Wording Pending Confirmation]
              </div>
            </div>

            {/* Analytics */}
            <div className="rounded-[1.5rem] border border-violet/14 bg-white p-6 shadow-[0_12px_40px_rgba(124,58,237,0.06)]">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-violet/10 text-sm font-black text-violet">
                3
              </span>
              <h3 className="mt-4 text-xl font-black">Analytics & Reporting UI</h3>
              <p className="mt-3 text-sm leading-7 text-[#3d3157]/75">
                Bespoke enterprise analytics detailing gross sales, margin distributions, cash-in-transit states, and operational health summaries in elegant downloadable forms.
              </p>
              <div className="mt-3 text-[10px] font-black text-violet bg-violet/5 px-2.5 py-1 rounded inline-block">
                [Wording Pending Confirmation]
              </div>
            </div>

          </div>

          <div className="mt-16 rounded-[2rem] border border-violet/14 bg-violet/5 p-8 text-center sm:p-10 max-w-4xl mx-auto">
            <h3 className="text-xl font-black">Ready to customize your high-compliance platform?</h3>
            <p className="mt-3 text-sm text-[#3d3157]/[0.78]">
              Connect with our payment architecture team to consult on customized POS workflows, automatic cash filings, and secure reporting grids tailored to your exact industry.
            </p>
            <div className="mt-6 flex justify-center">
              <Link href="/contact" className={twMerge(premiumButtonLayout, premiumButtonSizes.sm)}>
                {site.contactLabel} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

        </div>
      </section>

    </BestPageShell>
  );
}
