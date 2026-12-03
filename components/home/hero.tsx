"use client";

import { useLanguage } from "@/components/i18n/use-language";
import type { SiteImage } from "@/lib/cms/image-types";
import Link from "next/link";
import HeroPhotoStack from "./hero-photo-stack";

export default function Hero({ images }: { images: SiteImage[] }) {
  const { t } = useLanguage();

  return (
    <section id="home" className="shop-wrap shop-hero">
      <div className="shop-hero-copy">
        <h1>
          {t.hero.titleStart} <span>{t.hero.titleHighlight}</span>
        </h1>
        <p>{t.hero.subtitle}</p>
        <div className="shop-actions">
          <Link href="/order" className="shop-button">
            {t.hero.primaryCta}
          </Link>
          <a href="#keepsakes" className="shop-text-link">
            {t.hero.secondaryCta}
          </a>
        </div>
      </div>

      <HeroPhotoStack
        key={images.map((image) => image.id).join(",")}
        images={images}
      />
    </section>
  );
}
