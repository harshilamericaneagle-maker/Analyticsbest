type FintechAmbientBgProps = {
  variant?: "default" | "hero" | "subtle";
  className?: string;
};

/** Static gradient accents — no continuous animation for better scroll performance. */
export function FintechAmbientBg({ variant = "default", className = "" }: FintechAmbientBgProps) {
  const opacity = variant === "subtle" ? "opacity-35" : variant === "hero" ? "opacity-50" : "opacity-40";

  return (
    <div aria-hidden className={`fintech-ambient-bg pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className={`absolute -left-16 top-12 h-64 w-64 rounded-full bg-violet/8 blur-3xl md:blur-3xl ${opacity}`} />
      <div className={`absolute right-0 top-1/4 h-72 w-72 rounded-full bg-aqua/6 blur-3xl ${opacity}`} />
      <div
        className="absolute inset-0 bg-grid-fade bg-[length:48px_48px] opacity-[0.04]"
        style={{
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)"
        }}
      />
    </div>
  );
}
