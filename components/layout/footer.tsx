"use client";

import { useLanguage } from "@/components/i18n/use-language";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const { t } = useLanguage();
  const pathname = usePathname();

  if (pathname === "/admin" || pathname.startsWith("/admin/")) return null;

  return (
    <footer id="contact" className="shop-footer">
      <div className="shop-wrap shop-footer-inner">
        <div>
          <Link href="/" className="shop-wordmark">
            {t.common.brandName}
          </Link>
          <p>{t.footer.tagline}</p>
        </div>
        <nav aria-label={t.footer.ariaLabel}>
          <Link href="/#keepsakes">{t.footer.keepsakes}</Link>
          <Link href="/#how-it-works">{t.footer.howItWorks}</Link>
          <a href="mailto:pranilstha322@gmail.com">{t.footer.emailLink}</a>
        </nav>
      </div>
    </footer>
  );
}
