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
    <HoverLift className="h-full rounded-[1.5rem] border border-line bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-soft">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="mt-5 text-xl font-black text-ink">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-muted">{description}</p>
    </HoverLift>
  );
}
