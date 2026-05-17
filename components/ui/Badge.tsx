import { twMerge } from "tailwind-merge";

export function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={twMerge(
        "inline-flex items-center rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-brand-700",
        className
      )}
    >
      {children}
    </span>
  );
}
