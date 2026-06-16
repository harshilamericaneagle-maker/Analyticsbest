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
    <section id={id} className={twMerge("container-px mx-auto max-w-7xl py-24 sm:py-28 lg:py-32", className)}>
      {children}
    </section>
  );
}
