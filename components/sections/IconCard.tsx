import type { LucideIcon } from "lucide-react";
import { HoverLift } from "@/components/animations/HoverLift";

export function IconCard({
  title,
  description,
  icon: Icon
}: {
  title: string;
  description: string;
  icon: LucideIcon;
}) {
  return (
    <HoverLift className="surface-card h-full p-6 transition hover:-translate-y-1 hover:border-violet/30 hover:shadow-[0_20px_50px_rgba(124,58,237,0.12)]">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet/10 text-violet">
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="mt-5 text-xl font-black text-[#190b35]">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-muted-theme">{description}</p>
    </HoverLift>
  );
}
