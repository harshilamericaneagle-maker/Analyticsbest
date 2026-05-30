import type { Metadata } from "next";
import Image from "next/image";
import { BestPageShell } from "@/components/best/PageShell";

export const metadata: Metadata = {
  title: "Leadership Team | BEST Financial Technologies",
  description: "Meet the executive, technology, and operations team at BEST Financial Technologies."
};

type Leader = {
  initials: string;
  name: string;
  role: string;
  avatar: string;
};

export default function LeadershipTeamPage() {
  const leaders: Leader[] = [
    {
      initials: "BF",
      name: "Bob F.",
      role: "Leadership / CAMS",
      avatar: "/images/best/avatar-bob.png"
    },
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
        <div className="container-px mx-auto max-w-5xl py-20 text-[#190b35]">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
      </BestPageShell>
    </>
  );
}

