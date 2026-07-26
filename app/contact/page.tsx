"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, CalendarClock, ArrowRight, Check, Send, AlertCircle } from "lucide-react";
import { HeroEntrance } from "@/components/animations/HeroEntrance";
import { site } from "@/data/site";
import { HeroSweepBackground } from "@/components/best/HeroSweepBackground";
import { twMerge } from "tailwind-merge";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { trackFormSubmission } from "@/lib/analytics";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    companyName: "",
    email: "",
    product: "cards",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setStatus("error");
      setErrorMsg("Please provide your name.");
      return;
    }
    if (!formData.email.includes("@")) {
      setStatus("error");
      setErrorMsg("Please provide a valid email address.");
      return;
    }
    if (formData.message.trim().length < 10) {
      setStatus("error");
      setErrorMsg("Please write a message with at least 10 characters.");
      return;
    }

    setStatus("submitting");
    setErrorMsg("");

    try {
      const fd = new FormData();
      fd.append("name", formData.name);
      fd.append("company", formData.companyName);
      fd.append("email", formData.email);
      fd.append("product", formData.product);
      fd.append("message", formData.message);

      const res = await fetch("/api/contact", {
        method: "POST",
        body: fd
      });

      const data = await res.json();
      if (res.ok && data.ok) {
        setStatus("success");
        trackFormSubmission("contact_page_form", true);
      } else {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setStatus("error");
      setErrorMsg("Network error. Please check your connection.");
    }
  };

  return (
    <>
      <section className="hero-surface relative overflow-hidden pb-16 text-[#190b35] sm:pb-20 lg:pb-24">
        <HeroSweepBackground gridOpacity={24} sweepOpacity={30} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(155,92,255,0.14),transparent_35%),radial-gradient(circle_at_82%_18%,rgba(34,242,255,0.18),transparent_38%),linear-gradient(105deg,#fcfaff_0%,#f5f0ff_45%,#e8dfff_100%)]" />

        <div className="container-px nav-clearance relative z-10 mx-auto max-w-7xl">
          {/* Main Copy & Headers */}
          <HeroEntrance className="text-center mb-12">
            <span className="inline-flex rounded-full border border-violet/20 bg-white/70 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-violet shadow-[0_0_34px_rgba(124,58,237,0.12)] backdrop-blur">
              Let’s Connect
            </span>
            <h1 className="mt-6 heading-hero text-balance text-[#190b35]">
              Discuss Your Payment Ecosystem
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-body leading-relaxed text-[#3d3157]/[0.85]">
              Connect with BEST Financial Technologies to explore card programs, donation platforms, DUB Hub E-Wallet, POS platforms, or compliance-focused payment infrastructure.
            </p>
          </HeroEntrance>

          {/* Grid Layout for Form & Info */}
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] items-start mt-8">
            
            {/* Left Column: Info & Details */}
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-2xl font-black text-[#190b35]">Get in Touch</h3>
                <p className="text-sm leading-relaxed text-[#3d3157]/80">
                  Ready to launch a custom payment program? Send us your requirements and a BEST technology specialist will review your program parameters.
                </p>
              </div>

              {/* Founder Contact / Speed Info Tiles */}
              <div className="grid gap-4 grid-cols-1">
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

            {/* Right Column: Native Contact Form */}
            <div className="relative overflow-hidden rounded-[2.5rem] border border-violet/16 bg-white p-6 shadow-[0_28px_80px_rgba(124,58,237,0.14)] backdrop-blur-xl sm:p-10">
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 text-center space-y-6"
                  >
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#10b981]/10 text-[#10b981]">
                      <Check className="h-8 w-8 stroke-[3px]" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-2xl font-black text-[#190b35]">Message Sent Successfully!</h3>
                      <p className="text-sm text-[#3d3157]/80 max-w-md mx-auto">
                        Thanks for connecting. A BEST payment technology specialist will follow up shortly to discuss your program parameters.
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <div className="grid gap-6 sm:grid-cols-2">
                      {/* Name */}
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-xs font-black uppercase tracking-wider text-[#190b35]">
                          Your Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Bob Frimet"
                          className="w-full rounded-xl border border-violet/14 bg-soft/50 px-4 py-3 text-sm font-semibold text-[#190b35] placeholder-[#3d3157]/30 focus:border-violet focus:bg-white focus:outline-none transition-all"
                        />
                      </div>

                      {/* Company Name */}
                      <div className="space-y-2">
                        <label htmlFor="companyName" className="text-xs font-black uppercase tracking-wider text-[#190b35]">
                          Company Name
                        </label>
                        <input
                          id="companyName"
                          type="text"
                          value={formData.companyName}
                          onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                          placeholder="BEST Financial Technologies"
                          className="w-full rounded-xl border border-violet/14 bg-soft/50 px-4 py-3 text-sm font-semibold text-[#190b35] placeholder-[#3d3157]/30 focus:border-violet focus:bg-white focus:outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                      {/* Email */}
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-xs font-black uppercase tracking-wider text-[#190b35]">
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@company.com"
                          className="w-full rounded-xl border border-violet/14 bg-soft/50 px-4 py-3 text-sm font-semibold text-[#190b35] placeholder-[#3d3157]/30 focus:border-violet focus:bg-white focus:outline-none transition-all"
                        />
                      </div>

                      {/* Product of Interest */}
                      <div className="space-y-2">
                        <label htmlFor="product" className="text-xs font-black uppercase tracking-wider text-[#190b35]">
                          Product of Interest <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <select
                            id="product"
                            value={formData.product}
                            onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                            className="w-full rounded-xl border border-violet/14 bg-soft/50 px-4 py-3 text-sm font-semibold text-[#190b35] focus:border-violet focus:bg-white focus:outline-none appearance-none transition-all"
                          >
                            <option value="cards">Card Programs</option>
                            <option value="donations">Donation Platforms</option>
                            <option value="wallet">DubHub E-Wallet</option>
                            <option value="reporting">POS Platforms</option>
                            <option value="other">Other Solution</option>
                          </select>
                          <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-[#3d3157]/60">
                            <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                              <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Message */}
                    <div className="space-y-2">
                      <label htmlFor="message" className="text-xs font-black uppercase tracking-wider text-[#190b35]">
                        Message Details <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about your payment program, estimated monthly volume, and specific feature needs..."
                        className="w-full rounded-2xl border border-violet/14 bg-soft/50 px-4 py-3 text-sm font-semibold text-[#190b35] placeholder-[#3d3157]/30 focus:border-violet focus:bg-white focus:outline-none transition-all resize-none"
                      />
                    </div>

                    {/* Error display */}
                    {status === "error" && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-2 rounded-xl bg-red-50 border border-red-100 p-4 text-xs font-semibold text-red-600"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>{errorMsg}</span>
                      </motion.div>
                    )}

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className={twMerge(
                        "w-full flex items-center justify-center gap-2 bg-gradient-to-r from-violet to-indigo-600 hover:from-indigo-600 hover:to-violet text-white text-sm font-black uppercase tracking-widest py-4 px-6 rounded-xl shadow-lg border border-violet/20 hover:shadow-xl transition-all duration-300 disabled:opacity-75 disabled:cursor-not-allowed"
                      )}
                    >
                      {status === "submitting" ? (
                        <>
                          <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          <span>Submit Request</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>
      </section>
    </>
  );
}
