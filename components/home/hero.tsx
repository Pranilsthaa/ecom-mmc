"use client";

import { useLanguage } from "@/components/i18n/use-language";
import type { SiteImage } from "@/lib/cms/image-types";
import { scrollToSection } from "@/lib/scroll-to-section";
import Link from "next/link";
import HeroPhotoStack from "./hero-photo-stack";

export default function Hero({ images }: { images: SiteImage[] | null }) {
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
          <a
            href="#keepsakes"
            onClick={(event) => scrollToSection(event, "#keepsakes")}
            className="shop-text-link">
            {t.hero.secondaryCta}
          </a>
        </div>
      </div>

      {images ? (
        <HeroPhotoStack
          key={images.map((image) => image.id).join(",")}
          images={images}
        />
      ) : (
        <div className="shop-hero-stack">
          <span className="sr-only" role="status">{t.common.loadingPhotos}</span>
          <div className="shop-stack-photos shop-stack-skeleton" aria-hidden="true">
            <div className="shop-stack-print" data-layer="1" />
            <div className="shop-stack-print" data-layer="0">
              <div className="shop-stack-image shop-skeleton" />
            </div>
          </div>
          <div className="shop-stack-caption min-h-11" aria-hidden="true">
            <div className="shop-skeleton h-3 w-28 rounded-full" />
            <div className="flex gap-1">
              {[0, 1, 2].map((index) => <div key={index} className="shop-skeleton size-10 rounded-full" />)}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
