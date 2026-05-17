import { stats } from "@/data/site";

export function StatsSection() {
  return (
    <section className="bg-ink py-12 text-white">
      <div className="container-px mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
            <p className="text-4xl font-black">{stat.value}</p>
            <p className="mt-2 text-sm text-white/65">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
