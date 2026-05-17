export function ProcessSteps() {
  const steps = [
    ["Discover", "Map payment flows, compliance needs, users, and operational exceptions."],
    ["Configure", "Select rails, pricing, onboarding rules, hosted experiences, and reporting views."],
    ["Launch", "Move from sandbox to production with implementation support and monitoring."],
    ["Optimize", "Use reporting, risk signals, and workflow tuning to grow revenue over time."]
  ];

  return (
    <section className="container-px mx-auto max-w-7xl py-20 sm:py-24">
      <div className="max-w-2xl">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-600">Implementation</p>
        <h2 className="mt-3 text-3xl font-black text-ink sm:text-5xl">A launch path built for real payment operations.</h2>
      </div>
      <div className="mt-10 grid gap-4 lg:grid-cols-4">
        {steps.map(([title, description], index) => (
          <div key={title} className="rounded-[1.5rem] border border-line bg-white p-6 shadow-sm">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-sm font-black text-white">
              {index + 1}
            </span>
            <h3 className="mt-5 text-xl font-black text-ink">{title}</h3>
            <p className="mt-3 text-sm leading-6 text-muted">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
