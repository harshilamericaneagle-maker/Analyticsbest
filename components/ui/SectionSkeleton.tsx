export function SectionSkeleton({ minHeight = "360px" }: { minHeight?: string }) {
  return (
    <div
      className="section-skeleton mx-auto w-full max-w-7xl"
      style={{ minHeight }}
      aria-hidden
    />
  );
}
