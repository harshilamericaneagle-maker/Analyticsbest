"use client";
 
import { BarChart3, ShieldCheck, Workflow } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { FintechAmbientBg } from "@/components/ui/FintechAmbientBg";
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
    <section className={`${bandSectionBase} ${bandLight} pb-20 text-[#190b35] sm:pb-24 ${bandTopPad}`}>
      <FintechAmbientBg variant="subtle" />
      <div className={`${bandContentWrap} relative z-10`}>
        <ScrollReveal className="max-w-3xl">
          <h2 className="heading-section text-balance">Trust Driven by Experience</h2>
        </ScrollReveal>
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((item, index) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.title} delay={index * 0.1}>
                <li className="premium-card group h-full rounded-[1.5rem] border border-violet/14 bg-white p-6 shadow-[0_12px_40px_rgba(124,58,237,0.08)] sm:p-7">
                  <div className="icon-hover-glow flex h-10 w-10 items-center justify-center rounded-xl bg-violet/10 transition-colors duration-300 group-hover:bg-violet/15">
                    <Icon className="h-5 w-5 text-violet" />
                  </div>
                  <h3 className="mt-5 text-base font-black leading-snug">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3d3157]/[0.68]">{item.copy}</p>
                </li>
              </ScrollReveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
