"use client";

import { useLanguage } from "@/components/i18n/use-language";
import Image from "next/image";
import Link from "next/link";

export default function Gallery() {
  const { t } = useLanguage();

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

      <div className="shop-photo-strip">
        {t.gallery.details.map((piece) => (
          <figure key={piece.src}>
            <div className="shop-detail-image">
              <Image
                src={piece.src}
                alt={piece.alt}
                fill
                sizes="(min-width: 1280px) 390px, (min-width: 640px) 31vw, 94vw"
              />
            </div>
            <figcaption>{piece.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
