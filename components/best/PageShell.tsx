import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function BestPageShell({
  eyebrow,
  title,
  description,
  children
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <>
      <section className="relative overflow-hidden bg-white py-24 text-[#190b35]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(124,58,237,0.10),transparent_34%),linear-gradient(180deg,#ffffff,#fbf8ff)]" />
        <div className="container-px relative mx-auto max-w-7xl">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">{eyebrow}</p>
          <h1 className="mt-5 max-w-4xl text-balance text-5xl font-black leading-tight sm:text-6xl">{title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#3d3157]/[0.70]">{description}</p>
          <Link href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-violet px-5 py-3 text-sm font-black text-white">
            Start a project <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
      {children}
    </>
  );
}
