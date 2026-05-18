export function ProcessSteps() {
  const steps = [
    ["Discover", "Map payment flows, compliance needs, users, and operational exceptions."],
    ["Configure", "Select rails, pricing, onboarding rules, hosted experiences, and reporting views."],
    ["Launch", "Move from sandbox to production with implementation support and monitoring."],
    ["Optimize", "Use reporting, risk signals, and workflow tuning to grow revenue over time."]
  ];

  return (
    <section className="container-px mx-auto max-w-7xl bg-soft py-20 sm:py-24">
      <div className="max-w-2xl">
        <p className="eyebrow-violet">Implementation</p>
        <h2 className="mt-3 text-3xl font-black text-[#190b35] sm:text-5xl">A launch path built for real payment operations.</h2>
      </div>
      <div className="mt-10 grid gap-4 lg:grid-cols-4">
        {steps.map(([title, description], index) => (
          <div key={title} className="surface-card p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-violet text-sm font-black text-white">
              {index + 1}
            </span>
            <h3 className="mt-5 text-xl font-black text-[#190b35]">{title}</h3>
            <p className="mt-3 text-sm leading-6 text-muted-theme">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
