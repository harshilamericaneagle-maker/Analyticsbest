"use client";

import { BarChart3, Layers3, ShieldCheck, Workflow } from "lucide-react";
import { motion } from "framer-motion";
import { bandContentWrap, bandLight, bandSectionBase, bandTopPad } from "@/components/best/section-band";

const topics = [
  {
    icon: ShieldCheck,
    title: "CAMS-led compliance awareness",
    copy: "Program design aligned with AML controls, risk visibility, and compliance-minded operations."
  },
  {
    icon: Layers3,
    title: "Payment infrastructure experience",
    copy: "Card, wallet, donation, and reporting systems built on decades of payment program delivery."
  },
  {
    icon: Workflow,
    title: "Scalable program support",
    copy: "Infrastructure that adapts as card volumes, wallet activity, and reporting needs grow."
  },
  {
    icon: BarChart3,
    title: "Reporting & compliance workflows",
    copy: "Operational views that help teams monitor activity, reconcile programs, and present with confidence."
  }
];

export function ContactTrustSection() {
  return (
    <section className={`${bandSectionBase} ${bandLight} pb-16 text-[#190b35] sm:pb-20 ${bandTopPad}`}>
      <div className={bandContentWrap}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <h2 className="heading-section text-balance">Payment programs backed by experience and control.</h2>
          <p className="mt-5 text-body">
            We will review your payment flows, compliance constraints, user experience goals, integration model, and launch
            timeline so you leave with a clear next step.
          </p>
        </motion.div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-[1.5rem] border border-violet/14 bg-white p-6 shadow-[0_12px_40px_rgba(124,58,237,0.08)] transition hover:-translate-y-0.5 hover:border-violet/28"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet/10">
                  <Icon className="h-5 w-5 text-violet" />
                </div>
                <h3 className="mt-4 text-base font-black leading-snug">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#3d3157]/[0.68]">{item.copy}</p>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
