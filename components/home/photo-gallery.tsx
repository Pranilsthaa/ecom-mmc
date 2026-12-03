"use client";

import { useLanguage } from "@/components/i18n/use-language";
import { GALLERY_PREVIEW_COUNT, type SiteImage } from "@/lib/cms/image-types";
import type { Locale } from "@/lib/i18n/translations";
import Image from "next/image";
import { useState } from "react";

function GalleryPhoto({ photo, sizes, locale }: { photo: SiteImage; sizes: string; locale: Locale }) {
  const caption = photo[`caption_${locale}`] || photo.caption_en;

  return (
    <figure className="shop-gallery-photo">
      <Image src={photo.src} alt={photo[`alt_${locale}`]} sizes={sizes} fill />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export default function PhotoGallery({ images }: { images: SiteImage[] }) {
  const { locale, t } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const preview = images.slice(0, GALLERY_PREVIEW_COUNT);
  const hasMore = images.length > preview.length;

  return (
    <section id="gallery" aria-labelledby="photo-gallery-title" className="shop-wrap shop-section scroll-mt-24">
      <div className="shop-section-head">
        <h2 id="photo-gallery-title">{t.photoGallery.heading}</h2>
      </div>

      {preview.length ? (
        <div className="shop-gallery-grid" data-count={preview.length}>
          {preview.map((photo, index) => {
            const wideDesktop = index === 0 || preview.length <= 3 || (preview.length === 4 && index === 1);
            const wideMobile = index === 0 || (preview.length % 2 === 0 && index === preview.length - 1);
            const desktopSizes = wideDesktop ? "(min-width: 1280px) 605px, (min-width: 768px) 48vw" : "(min-width: 1280px) 300px, (min-width: 768px) 24vw";
            const sizes = preview.length === 1 ? "(min-width: 1280px) 1216px, 94vw" : `${desktopSizes}, ${wideMobile ? "94vw" : "48vw"}`;

            return <GalleryPhoto key={photo.id} photo={photo} locale={locale} sizes={sizes} />;
          })}
        </div>
      ) : (
        <p className="text-muted">{t.photoGallery.empty}</p>
      )}

      {hasMore && (
        <>
          <button
            type="button"
            className="shop-text-link mt-4"
            aria-expanded={expanded}
            aria-controls="more-gallery-photos"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? t.photoGallery.viewFewer : t.photoGallery.viewAll}
          </button>
          <div id="more-gallery-photos" hidden={!expanded}>
            {expanded && (
              <div className="shop-gallery-more">
                {images.slice(GALLERY_PREVIEW_COUNT).map((photo) => (
                  <GalleryPhoto key={photo.id} photo={photo} locale={locale} sizes="(min-width: 1280px) 395px, (min-width: 768px) 33vw, 50vw" />
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
}
