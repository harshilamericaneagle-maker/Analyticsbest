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
      <section className="relative overflow-hidden bg-ink py-24 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(34,242,255,0.16),transparent_34%),radial-gradient(circle_at_82%_14%,rgba(155,92,255,0.2),transparent_36%)]" />
        <div className="container-px relative mx-auto max-w-7xl">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-aqua">{eyebrow}</p>
          <h1 className="mt-5 max-w-4xl text-balance text-5xl font-black leading-tight sm:text-6xl">{title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/62">{description}</p>
          <Link href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-black text-ink">
            Start a project <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
      {children}
    </>
  );
}
