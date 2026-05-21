"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CalendarClock, ClipboardList, Mail } from "lucide-react";
import { site } from "@/data/site";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { twMerge } from "tailwind-merge";

function InfoTile({
  icon: Icon,
  label,
  children,
  href
}: {
  icon: typeof Mail;
  label: string;
  children: React.ReactNode;
  href?: string;
}) {
  const className =
    "flex h-full min-h-[5.5rem] gap-3 rounded-[1.25rem] border border-violet/12 bg-soft/90 p-4 transition hover:border-violet/28 hover:bg-white";

  const inner = (
    <>
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet/10">
        <Icon className="h-5 w-5 text-violet" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center">
        <p className="text-xs font-black uppercase tracking-[0.14em] text-violet">{label}</p>
        <div className="mt-1 text-sm font-semibold leading-snug">{children}</div>
      </div>
    </>
  );

  if (href) {
    return (
      <a href={href} className={twMerge(className, "group")}>
        {inner}
      </a>
    );
  }

  return <div className={className}>{inner}</div>;
}

export function ContactHeroPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="flex h-full flex-col rounded-[2rem] border border-violet/14 bg-white p-6 shadow-[0_20px_60px_rgba(124,58,237,0.14)] sm:p-8"
    >
      <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Client intake</p>
      <h2 className="mt-3 text-2xl font-black leading-tight text-[#190b35]">Start with the payment ecosystem survey.</h2>
      <p className="mt-3 text-sm leading-7 text-[#3d3157]/70">
        Share your card, wallet, donation, or reporting goals so BEST can map the right infrastructure path.
      </p>

      <Link
        href="#client-intake"
        className={twMerge(premiumButtonLayout, premiumButtonSizes.md, "mt-6 inline-flex h-12 w-full justify-center")}
      >
        Open survey <ArrowRight className="h-4 w-4" />
      </Link>

      <div className="mt-6 grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 sm:items-stretch">
        <InfoTile icon={Mail} label="Email" href={`mailto:${site.contactEmail}`}>
          <span className="break-all font-bold text-[#190b35] group-hover:text-violet">{site.contactEmail}</span>
        </InfoTile>
        <InfoTile icon={CalendarClock} label="Response time">
          <span className="text-[#3d3157]/75">{site.responseTime}</span>
        </InfoTile>
      </div>

      <div className="mt-6 flex min-h-[3.25rem] items-center gap-3 rounded-[1.25rem] border border-dashed border-violet/20 bg-soft/60 px-4 py-3">
        <ClipboardList className="h-5 w-5 shrink-0 text-violet" />
        <p className="text-sm leading-6 text-[#3d3157]/70">
          Prefer a traditional form?{" "}
          <Link href="#contact-form" className="font-bold text-violet hover:text-[#6d28d9]">
            Open Contact Form
          </Link>
        </p>
      </div>
    </motion.div>
  );
}
