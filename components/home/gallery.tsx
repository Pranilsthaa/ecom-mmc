"use client";

import { useLanguage } from "@/components/i18n/use-language";
import type { SiteImage } from "@/lib/cms/image-types";
import Image from "next/image";
import Link from "next/link";

export default function Gallery({ images }: { images: SiteImage[] }) {
  const { locale, t } = useLanguage();

  return (
    <section id="gallery" className="shop-wrap shop-section">
      <div className="shop-section-head">
        <h2>{t.gallery.heading}</h2>
        <p>{t.gallery.subtitle}</p>
      </div>

      <div className="shop-collection">
        <figure className="shop-product">
          <div className="shop-product-image">
            <Image
              src="/images/f4.webp"
              alt={t.gallery.preservedFlowersAlt}
              fill
              sizes="(min-width: 1280px) 720px, (min-width: 768px) 56vw, 94vw"
            />
          </div>
          <figcaption className="shop-product-caption">
            <span>{t.gallery.preservedFlowersTitle}</span>
            <Link className="shop-text-link" href="/order?type=flowers">
              {t.gallery.preservedFlowersLink}
            </Link>
          </figcaption>
        </figure>
        <figure className="shop-product shop-product-small">
          <div className="shop-product-image">
            <Image
              src="/images/f5.jpg"
              alt={t.gallery.photoFramesAlt}
              fill
              sizes="(min-width: 1280px) 460px, (min-width: 768px) 38vw, 94vw"
            />
          </div>
          <figcaption className="shop-product-caption">
            <span>{t.gallery.photoFramesTitle}</span>
            <Link className="shop-text-link" href="/order?type=frame">
              {t.gallery.photoFramesLink}
            </Link>
          </figcaption>
        </figure>
      </div>

      {images.length > 0 && (
        <div className="shop-photo-strip">
          {images.map((piece) => (
            <figure key={piece.id}>
              <div className="shop-detail-image">
                <Image
                  src={piece.src}
                  alt={piece[`alt_${locale}`]}
                  fill
                  sizes="(min-width: 1280px) 390px, (min-width: 640px) 31vw, 94vw"
                />
              </div>
              {(piece[`caption_${locale}`] || piece.caption_en) && (
                <figcaption>
                  {piece[`caption_${locale}`] || piece.caption_en}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
