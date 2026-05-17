import Link from "next/link";

const panels = [
  {
    title: "Custom Card Programs",
    href: "/products/custom-card-programs",
    accent: "from-aqua to-brand-700",
    visual: "cards"
  },
  {
    title: "Donation Platforms",
    href: "/products/donation-platforms",
    accent: "from-plasma to-violet",
    visual: "donations"
  },
  {
    title: "Digital Wallets",
    href: "/products/digital-wallets",
    accent: "from-violet to-aqua",
    visual: "wallet"
  },
  {
    title: "POS & Reporting Systems",
    href: "/products/pos-reporting-systems",
    accent: "from-brand-700 to-plasma",
    visual: "reporting"
  }
] as const;

export function ProductPanels() {
  return (
    <section id="product-panels" className="relative overflow-hidden bg-[#fbf8ff] pb-36 pt-36 text-[#190b35]">
      <svg
        className="absolute left-0 top-[-1px] h-24 w-full rotate-180 text-white sm:h-32"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0,44 C130,74 270,106 418,124 C548,140 642,126 780,112 C966,92 1116,70 1280,58 C1358,52 1408,48 1440,44 L1440,180 L0,180 Z"
        />
      </svg>
      <div className="container-px relative mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Product panels</p>
          <h2 className="mt-4 text-balance text-4xl font-black sm:text-6xl">Payment products that react like a live system.</h2>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {panels.map((panel) => (
            <Link
              key={panel.title}
              href={panel.href}
              className="group relative flex min-h-[380px] flex-col overflow-hidden rounded-[2rem] border border-violet/14 bg-white p-6 shadow-none transition hover:border-violet/40 hover:shadow-[0_20px_60px_rgba(124,58,237,0.14)]"
            >
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.94),rgba(255,255,255,0.72)),radial-gradient(circle_at_78%_18%,rgba(124,58,237,0.18),transparent_32%)]" />
              <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${panel.accent}`} />
              <PanelArt visual={panel.visual} />
              <div className="relative mt-auto">
                <h3 className="text-2xl font-black leading-tight">{panel.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <svg
        className="absolute bottom-[-1px] left-0 h-28 w-full text-white sm:h-36"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0,44 C130,74 270,106 418,124 C548,140 642,126 780,112 C966,92 1116,70 1280,58 C1358,52 1408,48 1440,44 L1440,180 L0,180 Z"
        />
      </svg>
    </section>
  );
}

function PanelArt({ visual }: { visual: "cards" | "donations" | "wallet" | "reporting" }) {
  if (visual === "cards") {
    return (
      <div className="relative mb-6 h-44">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="absolute h-28 w-48 rounded-[1.4rem] border border-violet/16 bg-gradient-to-br from-violet/14 via-white to-white"
            style={{ left: item * 34, top: item * 20 }}
          >
            <div className="absolute left-5 top-5 h-7 w-10 rounded-lg bg-violet/20" />
            <div className="absolute bottom-5 left-5 h-2 w-24 rounded-full bg-violet/22" />
          </div>
        ))}
      </div>
    );
  }

  if (visual === "donations") {
    return (
      <div className="relative mb-6 h-52">
        <div className="absolute left-1/2 top-6 h-28 w-28 -translate-x-1/2 rounded-full border border-violet/18 bg-violet/10" />
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="absolute rounded-2xl border border-violet/14 bg-white/80 px-5 py-3 text-sm font-black text-violet"
            style={{ left: `${8 + item * 24}%`, top: 28 + item * 42 }}
          >
            ${[25, 100, 250][item]}
          </div>
        ))}
      </div>
    );
  }

  if (visual === "wallet") {
    return (
      <div className="relative mb-6 h-48">
        <div className="absolute right-4 top-0 h-36 w-56 rounded-[1.5rem] border border-violet/16 bg-gradient-to-br from-white via-violet/10 to-white">
          <div className="absolute left-5 top-5 h-3 w-28 rounded-full bg-violet/20" />
          <div className="absolute bottom-5 left-5 text-2xl font-black text-violet/42">$8,420</div>
        </div>
        <div className="absolute left-3 top-12 h-28 w-20 rounded-[1.3rem] border border-violet/18 bg-white/82" />
      </div>
    );
  }

  return (
    <div className="relative mb-6 h-44">
      <div className="absolute inset-0 rounded-[1.6rem] border border-violet/14 bg-white/76 p-5">
        <div className="flex h-28 items-end gap-3">
          {[42, 78, 56, 108, 88].map((height) => (
            <span key={height} className="w-8 rounded-t-xl bg-gradient-to-t from-violet/30 to-violet" style={{ height }} />
          ))}
        </div>
        <div className="mt-5 h-2 rounded-full bg-violet/18" />
      </div>
    </div>
  );
}
