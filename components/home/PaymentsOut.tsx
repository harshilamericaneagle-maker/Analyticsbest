import { ArrowRightLeft, BadgeDollarSign, Banknote, CheckCircle2, CreditCard, Wallet } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { IconCard } from "@/components/sections/IconCard";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

const items = [
  { title: "ACH transfers", description: "Move funds to bank accounts with configurable timing and exception handling.", icon: Banknote },
  { title: "Push-to-card", description: "Send faster payouts to eligible debit cards for consumer and contractor programs.", icon: CreditCard },
  { title: "Prepaid cards", description: "Create controlled disbursement programs with branded virtual or physical cards.", icon: BadgeDollarSign },
  { title: "Checks", description: "Support recipients who still need physical checks without disconnected processes.", icon: CheckCircle2 },
  { title: "Digital wallets", description: "Design payout experiences that meet recipients where they already manage money.", icon: Wallet },
  { title: "Rail orchestration", description: "Route money movement based on cost, speed, risk, and recipient preference.", icon: ArrowRightLeft }
];

export function PaymentsOut() {
  return (
    <SectionWrapper>
      <ScrollReveal>
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-600">Payments Out</p>
        <h2 className="mt-3 max-w-3xl text-balance text-3xl font-black text-ink sm:text-5xl">
          Disburse funds through the rails your program needs.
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
