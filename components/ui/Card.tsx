import { twMerge } from "tailwind-merge";

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={twMerge("premium-card rounded-[1.5rem] border border-line bg-white p-6 shadow-soft", className)}>
      {children}
    </div>
  );
}
