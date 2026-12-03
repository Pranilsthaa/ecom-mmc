"use client";

import { useLanguage } from "@/components/i18n/use-language";
import type { SiteImage } from "@/lib/cms/image-types";
import SkeletonImage from "@/components/skeleton-image";
import Link from "next/link";

export default function KeepsakeCollection({ images }: { images: SiteImage[] | null }) {
  const { locale, t } = useLanguage();

  return (
    <section id="keepsakes" className="shop-wrap shop-section scroll-mt-24">
      <div className="shop-section-head">
        <h2>{t.keepsakeCollection.heading}</h2>
        <p>{t.keepsakeCollection.subtitle}</p>
      </div>

      <div className="shop-collection">
        <figure className="shop-product">
          <div className="shop-product-image">
            <SkeletonImage
              src="/images/f4.webp"
              alt={t.keepsakeCollection.preservedFlowersAlt}
              fill
              sizes="(min-width: 1280px) 720px, (min-width: 768px) 56vw, 94vw"
            />
          </div>
          <figcaption className="shop-product-caption">
            <span>{t.keepsakeCollection.preservedFlowersTitle}</span>
            <Link className="shop-text-link" href="/order?type=flowers">
              {t.keepsakeCollection.preservedFlowersLink}
            </Link>
          </figcaption>
        </figure>
        <figure className="shop-product shop-product-small">
          <div className="shop-product-image">
            <SkeletonImage
              src="/images/f5.jpg"
              alt={t.keepsakeCollection.photoFramesAlt}
              fill
              sizes="(min-width: 1280px) 460px, (min-width: 768px) 38vw, 94vw"
            />
          </div>
          <figcaption className="shop-product-caption">
            <span>{t.keepsakeCollection.photoFramesTitle}</span>
            <Link className="shop-text-link" href="/order?type=frame">
              {t.keepsakeCollection.photoFramesLink}
            </Link>
          </figcaption>
        </figure>
      </div>

      {images === null ? (
        <div className="shop-photo-strip" aria-hidden="true">
          {[0, 1, 2].map((index) => (
            <figure key={index}>
              <div className="shop-detail-image shop-skeleton" />
              <div className="shop-skeleton mt-3 h-3 w-2/5 rounded-full" />
            </figure>
          ))}
        </div>
      ) : images.length > 0 && (
        <div className="shop-photo-strip">
          {images.map((piece) => (
            <figure key={piece.id}>
              <div className="shop-detail-image">
                <SkeletonImage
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
