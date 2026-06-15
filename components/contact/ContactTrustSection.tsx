"use client";
 
import { BarChart3, ShieldCheck, Workflow } from "lucide-react";
import { motion } from "framer-motion";
import { bandContentWrap, bandLight, bandSectionBase, bandTopPad } from "@/components/best/section-band";

const topics = [
  {
    icon: ShieldCheck,
    title: "Compliance as a Culture",
    copy: "Our programs are created with compliance in mind. With decades of compliance experience and CAMS-certified team members, we build to ensure that your program meets all regulatory requirements and frameworks."
  },
  {
    icon: Workflow,
    title: "Scale When It Counts",
    copy: "Whether a small or large project, BEST has the team in place with true fintech know-how to scale to your needs. We can adapt to meet the requirements of card programs, wallets, or POS systems with complete flexibility."
  },
  {
    icon: BarChart3,
    title: "Reporting and Controls",
    copy: "We offer detailed reporting, controls, and monitoring to meet your program needs and transact with confidence."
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
          <h2 className="heading-section text-balance">Trust Driven by Experience</h2>
        </motion.div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
