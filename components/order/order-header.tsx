"use client";

import { useLanguage } from "@/components/i18n/use-language";

export default function OrderHeader() {
  const { t } = useLanguage();
  return (
    <header className="mx-auto max-w-2xl text-center">
      <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">{t.orderPage.heading}</h1>
      <p className="mt-4 text-lg text-muted">{t.orderPage.subtitle}</p>
    </header>
  );
}
