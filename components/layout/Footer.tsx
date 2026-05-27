import Link from "next/link";
import { site } from "@/data/site";
import { footerAboutLinks, footerContactLinks, footerProductLinks } from "@/data/footer";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Footer() {
  return (
    <footer className="border-t border-violet/14 bg-soft-muted text-[#190b35]">
      <div className="container-px mx-auto max-w-7xl py-14">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_2fr]">
          {/* Column 1: BEST brand and description */}
          <div>
            <Link href="/">
              <BrandLogo size={46} showLabel />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-[#3d3157]/[0.68]">
              Payment infrastructure for custom card programs, digital wallets, donation platforms, POS reporting, and
              compliance-minded ecosystems.
            </p>
            <Link
              href={site.contactHref}
              className="mt-5 inline-flex text-sm font-black text-violet transition hover:text-[#6d28d9]"
            >
              Let’s Connect
            </Link>
          </div>
          {/* Columns 2-4: Who We Are, Products, Let's Connect */}
          <div className="grid gap-8 sm:grid-cols-3">
            <FooterGroup title="Who We Are" links={footerAboutLinks} />
            <FooterGroup title="Products" links={footerProductLinks} />
            <FooterGroup title="Let’s Connect" links={footerContactLinks} />
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col gap-3 border-t border-violet/14 pt-6 text-xs text-[#3d3157]/[0.50] sm:flex-row sm:items-center sm:justify-between">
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
      <p className="text-sm font-black text-[#190b35]">{title}</p>
      <div className="mt-4 grid gap-3">
        {links.map((link) => (
          <Link
            key={`${title}-${link.title}-${link.href}`}
            href={link.href}
            className="text-sm text-[#3d3157]/[0.62] transition hover:text-violet"
          >
            {link.title}
          </Link>
        ))}
      </div>
    </div>
  );
}
