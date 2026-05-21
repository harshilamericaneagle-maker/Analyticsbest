"use client";

import Link from "next/link";
import { ArrowRight, CalendarClock, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { ContactHeroPanel } from "@/components/contact/ContactHeroPanel";
import { site } from "@/data/site";
import { premiumButtonLayout, premiumButtonSizes } from "@/components/ui/premium-button";
import { twMerge } from "tailwind-merge";

const secondaryButtonClass =
  "focus-ring inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-violet/24 bg-white/80 px-6 text-sm font-bold text-violet shadow-soft backdrop-blur transition hover:bg-white sm:w-auto sm:min-w-[11.5rem]";

function ContactInfoTile({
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
    "flex h-full min-h-[5.5rem] gap-3 rounded-[1.25rem] border border-violet/12 bg-white/70 p-4 transition hover:border-violet/28 hover:bg-white";

  const inner = (
    <>
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet/10">
        <Icon className="h-5 w-5 text-violet" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center">
        <p className="text-xs font-black uppercase tracking-[0.14em] text-violet">{label}</p>
        <div className="mt-1 text-sm font-semibold leading-snug text-[#190b35]">{children}</div>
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

export function ContactPageHero() {
  return (
    <section className="hero-surface relative overflow-hidden pb-16 text-[#190b35] sm:pb-20 lg:pb-24">
      <motion.div className="container-px nav-clearance relative mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-14">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col"
        >
          <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Let&apos;s Connect</p>
          <h1 className="mt-5 max-w-xl heading-hero text-balance">Discuss Your Payment Ecosystem</h1>
          <p className="mt-6 max-w-xl text-body">
            Connect with BEST Financial Technologies to explore card programs, donation platforms, digital wallets, POS
            reporting, or compliance-focused payment infrastructure.
          </p>

          <div className="mt-8 flex w-full max-w-xl flex-col gap-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="#client-intake"
                className={twMerge(
                  premiumButtonLayout,
                  premiumButtonSizes.sm,
                  "inline-flex h-12 w-full justify-center sm:w-auto sm:min-w-[11.5rem]"
                )}
              >
                Open survey <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="#contact-form" className={secondaryButtonClass}>
                Open Contact Form
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:items-stretch">
              <ContactInfoTile icon={Mail} label="Email" href={`mailto:${site.contactEmail}`}>
                <span className="break-all font-bold text-violet group-hover:text-[#6d28d9]">{site.contactEmail}</span>
              </ContactInfoTile>
              <ContactInfoTile icon={CalendarClock} label="Response time">
                <span className="text-[#3d3157]/75">{site.responseTime}</span>
              </ContactInfoTile>
            </div>
          </div>
        </motion.div>

        <ContactHeroPanel />
      </motion.div>
    </section>
  );
}
