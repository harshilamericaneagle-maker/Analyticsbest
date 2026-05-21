"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CalendarClock, Mail, MessageSquare } from "lucide-react";
import { ContactHeroMiniForm } from "@/components/contact/ContactHeroMiniForm";
import { site } from "@/data/site";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { twMerge } from "tailwind-merge";

export function ContactHeroPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-[2rem] border border-violet/14 bg-white p-6 shadow-[0_20px_60px_rgba(124,58,237,0.14)] sm:p-8"
    >
      <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Reach us</p>
      <h2 className="mt-3 text-2xl font-black leading-tight text-[#190b35]">Send a message or book time with our team.</h2>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <a
          href={`mailto:${site.contactEmail}`}
          className="group flex gap-3 rounded-[1.25rem] border border-violet/12 bg-soft/90 p-4 transition hover:border-violet/28 hover:bg-white"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet/10">
            <Mail className="h-5 w-5 text-violet" />
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-[0.14em] text-violet">Email</p>
            <p className="mt-1 text-sm font-bold text-[#190b35] group-hover:text-violet">{site.contactEmail}</p>
          </div>
        </a>
        <div className="flex gap-3 rounded-[1.25rem] border border-violet/12 bg-soft/90 p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet/10">
            <CalendarClock className="h-5 w-5 text-violet" />
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-[0.14em] text-violet">Response time</p>
            <p className="mt-1 text-sm font-semibold leading-snug text-[#3d3157]/75">{site.responseTime}</p>
          </div>
        </div>
      </div>

      <Link
        href="#contact-form"
        className={twMerge(premiumButtonLayout, premiumButtonSizes.md, "mt-5 w-full sm:w-auto")}
      >
        Book a conversation <ArrowRight className="h-4 w-4" />
      </Link>

      <div className="mt-8 border-t border-violet/10 pt-8">
        <div className="mb-5 flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-violet" />
          <p className="text-sm font-black text-[#190b35]">Quick message</p>
        </div>
        <ContactHeroMiniForm />
        <p className="mt-4 text-center text-xs text-[#3d3157]/55">
          Need more detail?{" "}
          <Link href="#contact-form" className="font-bold text-violet hover:text-[#6d28d9]">
            Use the full contact form
          </Link>
        </p>
      </div>
    </motion.div>
  );
}
