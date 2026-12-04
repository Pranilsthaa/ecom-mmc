"use client";

import LanguageToggle from "@/components/i18n/language-toggle";
import { useLanguage } from "@/components/i18n/use-language";
import ThemeToggle from "@/components/theme/theme-toggle";
import { Menu, X } from "lucide-react";
import SkeletonImage from "@/components/skeleton-image";
import { scrollToSection } from "@/lib/scroll-to-section";
import Link from "next/link";
import { useRef, useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const { t } = useLanguage();

  const links = [
    { href: "/#keepsakes", label: t.nav.keepsakes },
    { href: "/#how-it-works", label: t.nav.howItWorks },
    { href: "/#gallery", label: t.nav.gallery },
    { href: "/#contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <nav
        aria-label={t.nav.ariaLabel}
        className="shop-wrap"
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            setOpen(false);
            menuButton.current?.focus();
          }
        }}
      >
        <div className="flex h-16 sm:h-[4.5rem] items-center justify-between gap-3">
          <Link href="/#home" onClick={(event) => { scrollToSection(event, "/#home"); setOpen(false); }} className="flex min-w-0 items-center gap-2 sm:gap-3" aria-label={t.nav.homeAriaLabel}>
            <SkeletonImage
              src="/images/IMG_1649.JPG"
              alt=""
              width={44}
              height={44}
              className="shop-logo"
            />
            <span className="shop-wordmark max-sm:text-sm max-sm:leading-tight">{t.common.brandName}</span>
          </Link>
          <div className="hidden items-center gap-6 lg:flex">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={(event) => scrollToSection(event, link.href)} className="text-sm font-medium text-muted transition-colors hover:text-shop-link">
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Link href="/order" className="shop-button hidden sm:inline-flex">
              {t.nav.startKeepsake}
            </Link>
            <LanguageToggle />
            <ThemeToggle />
            <button
              ref={menuButton}
              type="button"
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen(!open)}
              className="flex size-11 items-center justify-center rounded-full border border-border lg:hidden"
            >
              {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
        <div id="mobile-navigation" className={`${open ? "flex lg:hidden" : "hidden"} flex-col gap-1 border-t border-border py-4`}>
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={(event) => { scrollToSection(event, link.href); setOpen(false); }} className="rounded-xl px-3 py-3 font-medium text-muted hover:bg-surface hover:text-shop-link">
              {link.label}
            </Link>
          ))}
          <Link href="/order" onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 font-semibold text-shop-link">
            {t.nav.startKeepsake}
          </Link>
        </div>
      </nav>
    </header>
  );
}
