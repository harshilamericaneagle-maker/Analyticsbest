import Link from "next/link";
import { navigation } from "@/data/navigation";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink text-white">
      <div className="container-px mx-auto max-w-7xl py-14">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-aqua/30 bg-white/10 text-sm font-black text-white">
                BT
              </span>
              <span className="text-lg font-black">BEST Financial Technologies</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-white/58">{site.description}</p>
            <p className="mt-5 text-sm text-white/62">{site.phone}</p>
            <p className="mt-1 text-sm text-white/62">{site.email}</p>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            <FooterGroup title="About" links={navigation.about} />
            <FooterGroup title="Products" links={navigation.products} />
            <FooterGroup title="Company" links={[{ title: "Contact", href: "/contact" }, { title: "News", href: "/news" }]} />
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/42 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright 2026 BEST Financial Technologies. All rights reserved.</p>
          <p>Custom cards. Wallets. Donations. POS reporting. Compliance-minded payment infrastructure.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterGroup({ title, links }: { title: string; links: { title: string; href: string }[] }) {
  return (
    <div>
      <p className="text-sm font-black text-white">{title}</p>
      <div className="mt-4 grid gap-3">
        {links.map((link) => (
          <Link key={`${title}-${link.title}-${link.href}`} href={link.href} className="text-sm text-white/58 transition hover:text-aqua">
            {link.title}
          </Link>
        ))}
      </div>
    </div>
  );
}
