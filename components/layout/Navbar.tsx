"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { MegaMenu } from "@/components/layout/MegaMenu";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { navigation } from "@/data/navigation";

type MenuKey = "about" | "products" | null;

type MenuPosition = { top: number; right: number };

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey>(null);

  return (
    <header className="fixed left-0 top-0 z-[200] w-full overflow-visible border-b border-violet/10 bg-white/20 text-[#190b35] backdrop-blur-xl">
      <nav className="container-px relative mx-auto flex h-20 max-w-7xl items-center justify-between overflow-visible">
        <Link href="/" className="focus-ring flex min-w-0 shrink items-center gap-3 rounded-full">
          <BrandLogo
            size={44}
            showLabel
            labelClassName="truncate text-lg font-black tracking-tight text-[#190b35]/70"
          />
        </Link>

        <div className="hidden items-center gap-1 overflow-visible lg:flex">
          <NavDropdown
            label="Who We Are"
            href="/our-story"
            menuKey="about"
            activeMenu={activeMenu}
            setActiveMenu={setActiveMenu}
            items={navigation.about}
            ctaHref="/our-story"
            ctaText="Read our story"
          />
          <NavDropdown
            label="Products"
            href="/products"
            menuKey="products"
            activeMenu={activeMenu}
            setActiveMenu={setActiveMenu}
            items={navigation.products}
            ctaHref="/products"
            ctaText="View all products"
          />
          <Link
            href="/contact"
            className="focus-ring rounded-full px-4 py-2 text-sm font-bold text-[#190b35]/75 transition hover:bg-violet/8 hover:text-[#190b35]"
          >
            Contact Us
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-violet/14 bg-white/50 text-[#190b35] lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="container-px relative z-[210] mx-auto max-w-7xl pb-5 lg:hidden"
          >
            <div className="rounded-[1.5rem] border border-violet/14 bg-white/95 p-3 shadow-[0_12px_40px_rgba(124,58,237,0.12)] backdrop-blur-xl">
              <MobileNavGroup title="Who We Are" items={navigation.about} onClose={() => setOpen(false)} />
              <MobileNavGroup title="Products" items={navigation.products} onClose={() => setOpen(false)} />
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3 text-sm font-black text-[#190b35] transition hover:bg-violet/8"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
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
  ctaText
}: {
  label: string;
  href: string;
  menuKey: MenuKey;
  activeMenu: MenuKey;
  setActiveMenu: (key: MenuKey) => void;
  items: (typeof navigation.about)[number][];
  ctaHref: string;
  ctaText: string;
}) {
  const anchorRef = useRef<HTMLDivElement>(null);
  const [menuPos, setMenuPos] = useState<MenuPosition | null>(null);
  const open = activeMenu === menuKey;

  const updatePosition = useCallback(() => {
    if (!anchorRef.current) return;
    const rect = anchorRef.current.getBoundingClientRect();
    setMenuPos({
      top: rect.bottom + 12,
      right: Math.max(12, window.innerWidth - rect.right)
    });
  }, []);

  useLayoutEffect(() => {
    if (!open) {
      setMenuPos(null);
      return;
    }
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
    <div
      ref={anchorRef}
      className="relative"
      onMouseEnter={openMenu}
      onMouseLeave={close}
    >
      <Link
        href={href}
        className="focus-ring inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-bold text-[#190b35]/75 transition hover:bg-violet/8 hover:text-[#190b35]"
      >
        {label}
        <ChevronDown className={`h-4 w-4 transition ${open ? "rotate-180" : ""}`} />
      </Link>

      {typeof document !== "undefined" && open && menuPos
        ? createPortal(
            <div
              className="fixed z-[9999]"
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

function MobileNavGroup({
  title,
  items,
  onClose
}: {
  title: string;
  items: typeof navigation.about;
  onClose: () => void;
}) {
  return (
    <div className="mt-2 border-t border-violet/10 pt-2 first:mt-0 first:border-0 first:pt-0">
      <p className="px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-violet">{title}</p>
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={onClose}
          className="block rounded-2xl px-4 py-3 text-sm font-bold text-[#190b35]/80 transition hover:bg-violet/8"
        >
          {item.title}
        </Link>
      ))}
    </div>
  );
}
