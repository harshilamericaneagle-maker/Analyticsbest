import Link from "next/link";
import Image from "next/image";
import { site } from "@/data/site";
import { footerAboutLinks, footerContactLinks, footerProductLinks } from "@/data/footer";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Footer() {
  return (
    <footer className="bg-soft-muted text-[#190b35]">
      <div className="container-px mx-auto max-w-7xl py-14">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_2fr] items-center">
          {/* Column 1: BEST brand logo */}
          <div className="flex items-center justify-center w-full py-4">
            <Link href="/">
              <Image
                src="/brand/best-logo-full.png"
                alt="BEST Financial Technologies"
                width={320}
                height={80}
                className="h-[64px] sm:h-[80px] w-auto object-contain"
                priority
              />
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
        <div className="mt-12 flex flex-col gap-3 border-t border-[#190b35]/[0.08] pt-6 text-xs text-[#3d3157]/[0.50] sm:flex-row sm:items-center sm:justify-between">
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
            className="link-hover text-sm text-[#3d3157]/[0.62] transition-colors duration-300 hover:translate-x-0.5"
          >
            {link.title}
          </Link>
        ))}
      </div>
    </div>
  );
}
