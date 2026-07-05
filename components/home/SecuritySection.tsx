import { KeyRound, LockKeyhole, ScanEye, Server, ShieldCheck, UserCheck } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { IconCard } from "@/components/sections/IconCard";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

const items = [
  { title: "PCI Level 1 posture", description: "Reduce sensitive data exposure with tokenization, hosted capture, and secure processing workflows.", icon: ShieldCheck },
  { title: "SOC 1 controls", description: "Operate with documented security practices, vendor oversight, and production change discipline.", icon: UserCheck },
  { title: "HIPAA-ready workflows", description: "Support healthcare payment experiences with controlled access and privacy-aware operations.", icon: LockKeyhole },
  { title: "Encryption", description: "Protect payment and account data at rest, in transit, and through controlled service boundaries.", icon: KeyRound },
  { title: "Fraud prevention", description: "Use rules, signals, review queues, and alerts to manage risky transactions and merchant activity.", icon: ScanEye },
  { title: "Secure infrastructure", description: "Design reliable, monitored infrastructure for high-volume payment and billing workloads.", icon: Server }
];

export function SecuritySection() {
  return (
    <SectionWrapper>
      <ScrollReveal>
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-600">Security and compliance</p>
        <h2 className="mt-3 max-w-3xl text-balance text-3xl font-black text-ink sm:text-5xl">
          Built for organizations where trust is part of the product.
        </h2>
      </ScrollReveal>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <ScrollReveal key={item.title} delay={index * 0.04}>
            <IconCard {...item} />
          </ScrollReveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
