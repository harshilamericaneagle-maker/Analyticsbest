"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { 
  ShieldCheck, 
  Zap, 
  Award, 
  TrendingUp 
} from "lucide-react";
import { BestPageShell } from "@/components/best/PageShell";

type Leader = {
  initials: string;
  name: string;
  role: string;
  avatar: string;
};

export default function LeadershipTeamPage() {
  const leaders: Leader[] = [
    {
      initials: "SK",
      name: "Sarah K.",
      role: "Operations / Integration",
      avatar: "/images/best/avatar-sarah.png"
    },
    {
      initials: "DM",
      name: "David M.",
      role: "Technology / Architecture",
      avatar: "/images/best/avatar-david.png"
    },
    {
      initials: "ER",
      name: "Elena R.",
      role: "Program Management / Compliance",
      avatar: "/images/best/avatar-elena.png"
    }
  ];

  return (
    <>
      <BestPageShell
        eyebrow="Who We Are"
        title="Leadership Team"
        description="A practical team focused on payments, operations, technology, and program execution."
      >
        <div className="container-px mx-auto max-w-7xl py-16 text-[#190b35]">
          
          {/* Featured CEO Spotlight */}
          <div className="mb-24">
            <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] items-center">
              
              {/* Left Column: Bob Frimet CAMS Photo Card */}
              <motion.div 
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65 }}
                className="group relative"
              >
                {/* Soft purple accent glow */}
                <div className="absolute -inset-4 rounded-[2.5rem] bg-violet/10 blur-3xl opacity-60 transition group-hover:opacity-85" />
                
                <div className="relative overflow-hidden rounded-[2rem] border border-violet/14 bg-white p-6 shadow-xl transition-all duration-300 group-hover:border-violet/24 group-hover:-translate-y-1 group-hover:shadow-2xl">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-violet/14 bg-soft-muted">
                    <Image
                      src="/images/best/bob-photo.png"
                      alt="Bob Frimet, CAMS"
                      fill
                      sizes="(max-w-md) 100vw, 400px"
                      className="object-cover transition-transform duration-500 group-hover:scale-102"
                      priority
                      unoptimized
                    />
                  </div>
                  <div className="mt-5 text-center sm:text-left">
                    <h3 className="text-2xl font-black">Bob Frimet, CAMS</h3>
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-violet mt-1">CEO, BEST Financial Technologies</p>
                    
                    <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-2">
                      <span className="rounded-full bg-violet/8 border border-violet/14 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-violet">
                        CAMS Certified since 2005
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right Column: Founder Details & Credentials */}
              <motion.div 
                initial={{ opacity: 0, x: 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: 0.15 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="heading-section">Decades of Payment Operations Leadership</h2>
                  <p className="mt-4 text-body text-base leading-7">
                    Bob Frimet, CAMS, is the CEO of BEST Financial Technologies. A certified compliance specialist since 2005, Bob has led transition architectures—transforming complex cash workflows and MSB/payment operations into robust, compliance-first digital payment networks. His leadership spans card program management, digital wallets, and secure payments infrastructure.
                  </p>
                </div>

                {/* Core Credentials / Strengths */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-violet/14 bg-white p-5 shadow-[0_4px_24px_rgba(124,58,237,0.03)]">
                    <Zap className="h-6 w-6 text-violet" />
                    <h4 className="mt-3 text-base font-black">Cash-to-Digital Innovation</h4>
                    <p className="mt-2 text-xs leading-6 text-[#3d3157]/70">
                      A pioneer in mapping hardware terminals and secure digital ledger bridges for traditional cash industries.
                    </p>
                  </div>
                  
                  <div className="rounded-2xl border border-violet/14 bg-white p-5 shadow-[0_4px_24px_rgba(124,58,237,0.03)]">
                    <ShieldCheck className="h-6 w-6 text-violet" />
                    <h4 className="mt-3 text-base font-black">Compliance & Risk Leadership</h4>
                    <p className="mt-2 text-xs leading-6 text-[#3d3157]/70">
                      Certified Anti-Money Laundering Specialist (CAMS) providing high-compliance guidance for banking card platforms.
                    </p>
                  </div>
                  
                  <div className="rounded-2xl border border-violet/14 bg-white p-5 shadow-[0_4px_24px_rgba(124,58,237,0.03)]">
                    <Award className="h-6 w-6 text-violet" />
                    <h4 className="mt-3 text-base font-black">Decades of Payment Experience</h4>
                    <p className="mt-2 text-xs leading-6 text-[#3d3157]/70">
                      Extensive experience across money orders, issuing processors, prepaid cards, and automated billing solutions.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-violet/14 bg-white p-5 shadow-[0_4px_24px_rgba(124,58,237,0.03)]">
                    <TrendingUp className="h-6 w-6 text-violet" />
                    <h4 className="mt-3 text-base font-black">Modern Ecosystem Vision</h4>
                    <p className="mt-2 text-xs leading-6 text-[#3d3157]/70">
                      Empowering platforms to merge card issuing, e-wallets, POS reporting, and donations into unified networks.
                    </p>
                  </div>
                </div>

                <div className="rounded-[1.5rem] bg-violet/5 border border-violet/14 p-6">
                  <p className="text-sm font-semibold italic text-violet leading-7">
                    &ldquo;A compliance-minded architecture is not a barrier to growth—it is the very infrastructure that allows a financial technology product to scale sustainably in any marketplace.&rdquo;
                  </p>
                  <p className="mt-3 text-xs font-black uppercase tracking-wider text-[#190b35]">— Bob Frimet, CAMS</p>
                </div>

              </motion.div>

            </div>
          </div>

          {/* Operational Team Section */}
          <div className="border-t border-[#190b35]/[0.08] pt-16">
            <div className="text-center mb-12">
              <h2 className="heading-section">Core Execution & Operations Team</h2>
              <p className="mt-4 text-body max-w-2xl mx-auto">
                Our operations, engineering, and compliance experts ensure smooth execution and integration across the BEST gateway.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
              {leaders.map((leader) => (
                <div
                  key={leader.name}
                  className="relative group rounded-[2rem] border border-violet/12 bg-white/60 p-8 shadow-[0_8px_30px_rgb(124,58,237,0.02)] backdrop-blur-sm transition-all duration-300 hover:border-violet/24 hover:bg-white hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(124,58,237,0.06)] flex flex-col items-center text-center"
                >
                  {/* Premium Avatar Image with Gradient Border */}
                  <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-violet to-brand-600 p-[3px] shadow-soft transition-transform duration-300 group-hover:scale-105 select-none overflow-hidden shrink-0">
                    <div className="relative h-full w-full rounded-full overflow-hidden bg-white">
                      <Image
                        src={leader.avatar}
                        alt={leader.name}
                        fill
                        className="object-cover object-center"
                        sizes="96px"
                      />
                    </div>
                  </div>

                  {/* Leader Info */}
                  <h3 className="mt-6 text-xl font-black text-[#190b35] transition-colors duration-300 group-hover:text-violet">
                    {leader.name}
                  </h3>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#3d3157]/60 leading-5">
                    {leader.role}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </BestPageShell>
    </>
  );
}
