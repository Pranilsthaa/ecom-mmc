"use client";

import { useLanguage } from "@/components/i18n/use-language";
import { Languages } from "lucide-react";

export default function LanguageToggle() {
  const { locale, t, toggleLocale } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={t.common.switchLanguageLabel}
      title={t.common.switchLanguageTitle}
      lang={locale === "en" ? "ne" : "en"}
      className="inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-full border border-border bg-surface px-3.5 text-sm font-semibold text-foreground transition-colors hover:text-shop-link"
    >
      <Languages aria-hidden="true" className="size-4" />
      <span>{t.common.switchLanguageShort}</span>
    </button>
  );
}
