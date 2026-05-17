import { Banknote, CreditCard, Landmark, MessageSquareText, Smartphone } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { IconCard } from "@/components/sections/IconCard";
import { SectionWrapper } from "@/components/ui/SectionWrapper";

const items = [
  { title: "Card acceptance", description: "Accept one-time, recurring, keyed, and online card payments with tokenized storage.", icon: CreditCard },
  { title: "ACH collection", description: "Support bank payments for invoices, subscriptions, memberships, and high-value transactions.", icon: Banknote },
  { title: "Hosted pages", description: "Launch branded payment pages with configurable fields, receipts, and payment options.", icon: Smartphone },
  { title: "Text2Pay", description: "Deliver mobile payment prompts that make collection workflows easier for customers.", icon: MessageSquareText },
  { title: "PayFac controls", description: "Onboard merchants and manage approvals, risk status, and platform economics.", icon: Landmark }
];

export function PaymentsIn() {
  return (
    <SectionWrapper className="bg-slate-50">
      <ScrollReveal>
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-600">Payments In</p>
        <h2 className="mt-3 max-w-3xl text-balance text-3xl font-black text-ink sm:text-5xl">
          Give customers more ways to pay without adding operational drag.
        </h2>
      </ScrollReveal>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {items.map((item, index) => (
          <ScrollReveal key={item.title} delay={index * 0.04}>
            <IconCard {...item} />
          </ScrollReveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
