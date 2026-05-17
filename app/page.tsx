import Link from "next/link";
import { ArrowRight, BadgeCheck, BarChart3, LockKeyhole, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { AnimatedHero } from "@/components/best/AnimatedHero";
import { GatewayCards } from "@/components/best/GatewayCards";
import { MovingDivider } from "@/components/best/MovingDivider";
import { ProductPanels } from "@/components/best/ProductPanels";
import { Timeline } from "@/components/best/Timeline";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

const proof = [
  "Custom card program strategy",
  "Digital wallet concepts",
  "Donation platform flows",
  "POS and reporting systems",
  "Compliance-aware payment infrastructure"
];

export default function HomePage() {
  return (
    <>
      <AnimatedHero />
      <MovingDivider />
      <GatewayCards />
      <Timeline />
      <TrustSection />
      <ProductPanels />
      <InfrastructureSection />
      <InsightsPreview />
      <FinalCta />
    </>
  );
}

function TrustSection() {
  return (
    <section className="relative overflow-hidden bg-white py-20 text-[#190b35]">
      <div className="container-px mx-auto max-w-7xl">
        <ScrollReveal className="relative rounded-[2rem] border border-violet/14 bg-white p-8 shadow-none">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Trust layer</p>
              <h2 className="mt-4 text-3xl font-black sm:text-5xl">Experience-led technology for payment programs.</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {proof.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl border border-violet/14 bg-white p-4 shadow-none">
                  <BadgeCheck className="h-5 w-5 text-violet" />
                  <span className="text-sm font-bold text-[#3d3157]/[0.78]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function InfrastructureSection() {
  const items = [
    { title: "Compliance posture", icon: ShieldCheck, copy: "CAMS-aware positioning, payment controls, and risk-conscious program design." },
    { title: "Payment intelligence", icon: BarChart3, copy: "Reporting concepts that make transaction activity easier to understand and present." },
    { title: "Secure infrastructure", icon: LockKeyhole, copy: "Modern UI patterns for payment programs that need credibility and trust." },
    { title: "Fast iteration", icon: Zap, copy: "Frontend architecture ready for client content, assets, and rapid design revision cycles." }
  ];

  return (
    <section id="infrastructure" className="relative overflow-hidden bg-white py-24 text-[#190b35]">
      <div className="container-px relative mx-auto max-w-7xl">
        <ScrollReveal className="max-w-3xl">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Payment infrastructure</p>
          <h2 className="mt-4 text-balance text-4xl font-black sm:text-6xl">A futuristic interface for serious financial technology.</h2>
          <p className="mt-5 text-lg leading-8 text-[#3d3157]/[0.68]">
            The experience is designed around movement: glowing data layers, responsive product panels, animated proof
            points, and premium page transitions without backend complexity.
          </p>
        </ScrollReveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.title}>
                <div className="h-full rounded-[1.5rem] border border-violet/14 bg-white p-6 shadow-none transition hover:-translate-y-1 hover:border-violet/40">
                  <Icon className="h-8 w-8 text-violet" />
                  <h3 className="mt-5 text-xl font-black">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#3d3157]/[0.68]">{item.copy}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function InsightsPreview() {
  const cards = [
    ["Card programs", "How custom card ecosystems can become brand, loyalty, and distribution channels."],
    ["Wallet strategy", "What modern wallet experiences need to feel useful instead of ornamental."],
    ["Donation platforms", "Designing giving flows around speed, trust, reporting, and donor confidence."]
  ];

  return (
    <section className="relative overflow-hidden bg-[#fbf8ff] pb-36 pt-36 text-[#190b35]">
      <svg
        className="absolute left-0 top-[-1px] h-24 w-full rotate-180 text-white sm:h-32"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0,44 C130,74 270,106 418,124 C548,140 642,126 780,112 C966,92 1116,70 1280,58 C1358,52 1408,48 1440,44 L1440,180 L0,180 Z"
        />
      </svg>
      <div className="relative">
      <div className="container-px mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <ScrollReveal>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Insights</p>
            <h2 className="mt-4 text-4xl font-black sm:text-5xl">Thinking for payment operators.</h2>
          </ScrollReveal>
          <Link href="/insights" className="inline-flex items-center gap-2 font-black text-violet">
            View insights <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {cards.map(([title, copy]) => (
            <Link key={title} href="/insights" className="rounded-[1.5rem] border border-violet/14 bg-white p-7 shadow-none transition hover:-translate-y-1 hover:border-violet/40">
              <Sparkles className="h-7 w-7 text-violet" />
              <h3 className="mt-5 text-2xl font-black">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#3d3157]/[0.68]">{copy}</p>
            </Link>
          ))}
        </div>
      </div>
      </div>
      <svg
        className="absolute bottom-[-1px] left-0 h-28 w-full text-white sm:h-36"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0,44 C130,74 270,106 418,124 C548,140 642,126 780,112 C966,92 1116,70 1280,58 C1358,52 1408,48 1440,44 L1440,180 L0,180 Z"
        />
      </svg>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="bg-white px-5 py-24 text-[#190b35]">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-violet/14 bg-white p-8 shadow-none sm:p-12">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Ready for any scale</p>
        <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <h2 className="max-w-3xl text-balance text-4xl font-black sm:text-6xl">Create a payment website that feels as advanced as the platform behind it.</h2>
          <Link href="/contact" className="focus-ring inline-flex min-h-12 items-center justify-center rounded-full bg-violet px-6 text-sm font-black text-white shadow-glow transition hover:bg-[#6d28d9]">
            Contact BEST
          </Link>
        </div>
      </div>
    </section>
  );
}
