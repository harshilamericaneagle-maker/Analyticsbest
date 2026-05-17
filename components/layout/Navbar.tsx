import Link from "next/link";

export function Navbar() {
  return (
    <header className="absolute left-0 top-0 z-50 w-full bg-transparent text-white">
      <nav className="container-px mx-auto flex h-24 max-w-7xl items-center">
        <Link href="/" className="focus-ring flex items-center gap-3 rounded-full">
          <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl border border-white/25 bg-white/10 text-sm font-black text-white shadow-glow backdrop-blur-xl">
            <span className="absolute inset-0 bg-gradient-to-br from-white/20 via-violet/35 to-plasma/20" />
            <span className="relative">BT</span>
          </span>
          <span className="text-lg font-black tracking-tight text-white drop-shadow">BEST Financial Technologies</span>
        </Link>
      </nav>
    </header>
  );
}
