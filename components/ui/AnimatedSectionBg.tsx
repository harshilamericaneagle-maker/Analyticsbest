/** Static section background — replaces animated blobs for smoother scrolling. */
export function AnimatedSectionBg() {
  return (
    <div aria-hidden className="animated-section-bg pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-violet/10 blur-3xl opacity-70" />
      <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-[#b78cff]/14 blur-3xl opacity-70" />
    </div>
  );
}
