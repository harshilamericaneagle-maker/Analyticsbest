import Link from "next/link";
import { ArrowRight, BadgeCheck, BarChart3, LockKeyhole, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { AnimatedHero } from "@/components/best/AnimatedHero";
import { CurvedDivider } from "@/components/best/CurvedDivider";
import { GatewayCards } from "@/components/best/GatewayCards";
import { LivelyBackground } from "@/components/best/LivelyBackground";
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
      <CurvedDivider from="bg-[#fbf8ff]" to="white" />
      <TrustSection />
      <CurvedDivider from="bg-white" to="ink" />
      <ProductPanels />
      <CurvedDivider from="bg-ink" to="soft" />
      <InfrastructureSection />
      <CurvedDivider from="bg-[#fbf8ff]" to="deep" />
      <Timeline />
      <CurvedDivider from="bg-[#070b1d]" to="deep" light />
      <InsightsPreview />
      <CurvedDivider from="bg-[#070b1d]" to="ink" light />
      <FinalCta />
    </>
  );
}

function TrustSection() {
  return (
    <section className="relative overflow-hidden bg-white py-20 text-ink">
      <LivelyBackground light />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_20%,rgba(155,92,255,0.14),transparent_34%),linear-gradient(180deg,#ffffff,#fbf8ff)]" />
      <div className="container-px mx-auto max-w-7xl">
        <ScrollReveal className="relative rounded-[2rem] border border-violet/15 bg-white/75 p-8 shadow-soft backdrop-blur-xl">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Trust layer</p>
              <h2 className="mt-4 text-3xl font-black sm:text-5xl">Experience-led technology for payment programs.</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {proof.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl border border-violet/15 bg-white p-4">
                  <BadgeCheck className="h-5 w-5 text-violet" />
                  <span className="text-sm font-bold text-ink/78">{item}</span>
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
    <section className="relative overflow-hidden bg-[#fbf8ff] py-24 text-ink">
      <LivelyBackground light />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(155,92,255,0.18),transparent_30%),radial-gradient(circle_at_78%_35%,rgba(255,255,255,0.95),transparent_32%)]" />
      <div className="container-px relative mx-auto max-w-7xl">
        <ScrollReveal className="max-w-3xl">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Payment infrastructure</p>
          <h2 className="mt-4 text-balance text-4xl font-black sm:text-6xl">A futuristic interface for serious financial technology.</h2>
          <p className="mt-5 text-lg leading-8 text-muted">
            The experience is designed around movement: glowing data layers, responsive product panels, animated proof
            points, and premium page transitions without backend complexity.
          </p>
        </ScrollReveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.title}>
                <div className="h-full rounded-[1.5rem] border border-violet/15 bg-white p-6 shadow-soft backdrop-blur">
                  <Icon className="h-8 w-8 text-violet" />
                  <h3 className="mt-5 text-xl font-black">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{item.copy}</p>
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
    <section className="bg-[#070b1d] py-24 text-white">
      <div className="relative">
        <LivelyBackground />
      <div className="container-px mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <ScrollReveal>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-aqua">Insights</p>
            <h2 className="mt-4 text-4xl font-black sm:text-5xl">Thinking for payment operators.</h2>
          </ScrollReveal>
          <Link href="/insights" className="inline-flex items-center gap-2 font-black text-aqua">
            View insights <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {cards.map(([title, copy]) => (
            <Link key={title} href="/insights" className="rounded-[1.5rem] border border-white/12 bg-white/[0.05] p-7 shadow-soft transition hover:border-aqua/40">
              <Sparkles className="h-7 w-7 text-aqua" />
              <h3 className="mt-5 text-2xl font-black">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/58">{copy}</p>
            </Link>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="bg-ink px-5 py-24 text-white">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-white/12 bg-[radial-gradient(circle_at_20%_20%,rgba(34,242,255,0.18),transparent_30%),linear-gradient(135deg,rgba(255,255,255,0.1),rgba(255,255,255,0.04))] p-8 shadow-glow backdrop-blur sm:p-12">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-aqua">Ready for any scale</p>
        <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <h2 className="max-w-3xl text-balance text-4xl font-black sm:text-6xl">Create a payment website that feels as advanced as the platform behind it.</h2>
          <Link href="/contact" className="focus-ring inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-black text-ink shadow-glow transition hover:bg-brand-100">
            Contact BEST
          </Link>
        </div>
      </div>
    </section>
  );
}
