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
    <HoverLift className="premium-card group surface-card h-full p-6 sm:p-7">
      <span className="icon-hover-glow flex h-12 w-12 items-center justify-center rounded-2xl bg-violet/10 text-violet transition-colors duration-300 group-hover:bg-violet/15">
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="mt-5 text-xl font-black text-[#190b35]">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-theme">{description}</p>
    </HoverLift>
  );
}
