"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { MegaMenu } from "@/components/layout/MegaMenu";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { navigation } from "@/data/navigation";
import { trackContactClick } from "@/lib/analytics";

type MenuKey = "whoWeAre" | "exploreProducts" | null;

type MenuPosition = { top: number; right: number };

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useLayoutEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isProductsActive = pathname.startsWith("/products");
  const isOurStoryActive = pathname.startsWith("/our-story") || pathname.startsWith("/who-we-are") || pathname.startsWith("/about");
  const isContactActive = pathname.startsWith("/contact");

  return (
    <>
      <header
        className={`glass-header fixed left-0 top-0 z-[200] w-full overflow-visible ${
          scrolled ? "glass-header-scrolled" : "border-b border-[#190b35]/8 bg-white/85"
        }`}
      >
        <nav className="container-px relative mx-auto flex h-20 max-w-7xl items-center justify-between overflow-visible">
          <Link
            href="/"
            className="focus-ring flex min-w-0 shrink items-center gap-3 rounded-full transition-all duration-300 hover:opacity-90"
          >
            <BrandLogo size={50} showLabel />
          </Link>

          <div className="hidden items-center gap-1.5 overflow-visible lg:flex">
            <NavDropdown
              label="Explore Products"
              href="/products"
              menuKey="exploreProducts"
              activeMenu={activeMenu}
              setActiveMenu={setActiveMenu}
              items={navigation.products}
              ctaHref="/products"
              ctaText="All products"
              isActive={isProductsActive}
              highlighted={true}
            />
            <NavDropdown
              label="Who We Are"
              href="/our-story"
              menuKey="whoWeAre"
              activeMenu={activeMenu}
              setActiveMenu={setActiveMenu}
              items={navigation.whoWeAre}
              ctaHref="/our-story"
              ctaText="Read our story"
              isActive={isOurStoryActive}
            />
            <Link
              href="/contact"
              onClick={() => trackContactClick("navbar")}
              className={`nav-link focus-ring rounded-full px-5 py-2.5 text-sm font-bold text-[#190b35]/80 hover:bg-violet/8 hover:text-violet ${
                isContactActive ? "nav-link-active text-violet" : ""
              }`}
            >
              Let&apos;s Connect
            </Link>
          </div>

          <button
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-violet/14 bg-white/50 text-[#190b35] transition-all duration-300 hover:border-violet/25 hover:bg-white/80 active:scale-95 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}

function NavDropdown({
  label,
  href,
  menuKey,
  activeMenu,
  setActiveMenu,
  items,
  ctaHref,
  ctaText,
  isActive,
  highlighted = false
}: {
  label: string;
  href: string;
  menuKey: MenuKey;
  activeMenu: MenuKey;
  setActiveMenu: (key: MenuKey) => void;
  items: any[];
  ctaHref: string;
  ctaText: string;
  isActive: boolean;
  highlighted?: boolean;
}) {
  const anchorRef = useRef<HTMLDivElement>(null);
  const [menuPos, setMenuPos] = useState<MenuPosition | null>(null);
  const open = activeMenu === menuKey;

  const updatePosition = useCallback(() => {
    if (!anchorRef.current) return;
    const rect = anchorRef.current.getBoundingClientRect();
    setMenuPos({
      top: rect.bottom,
      right: Math.max(12, window.innerWidth - rect.right)
    });
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open, updatePosition]);

  const close = () => {
    setActiveMenu(null);
    setMenuPos(null);
  };
  const openMenu = () => {
    updatePosition();
    setActiveMenu(menuKey);
  };

  return (
    <div ref={anchorRef} className="relative" onMouseEnter={openMenu} onMouseLeave={close}>
      <Link
        href={href}
        className={`focus-ring inline-flex items-center gap-1 rounded-full px-4 py-2.5 text-sm font-bold transition-all duration-300 ${
          highlighted
            ? isActive
              ? "text-white bg-gradient-to-r from-violet via-[#ab7bfd] to-plasma shadow-[0_4px_12px_rgba(155,92,255,0.25)]"
              : "text-violet bg-violet/8 border border-violet/14 hover:bg-violet/12 hover:text-violet"
            : isActive
              ? "nav-link-active text-violet"
              : "text-[#190b35]/75 hover:bg-violet/8 hover:text-[#190b35]"
        }`}
      >
        {label}
        <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </Link>

      {typeof document !== "undefined" && open && menuPos
        ? createPortal(
            <div
              className="fixed z-[9999] pt-3"
              style={{ top: menuPos.top, right: menuPos.right }}
              onMouseEnter={openMenu}
              onMouseLeave={close}
            >
              <MegaMenu items={items} ctaHref={ctaHref} ctaText={ctaText} />
            </div>,
            document.body
          )
        : null}
    </div>
  );
}
