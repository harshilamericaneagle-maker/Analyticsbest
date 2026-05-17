import { twMerge } from "tailwind-merge";

export function SectionWrapper({
  children,
  className,
  id
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={twMerge("container-px mx-auto max-w-7xl py-20 sm:py-24", className)}>
      {children}
    </section>
  );
}
