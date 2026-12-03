"use client";

import { useLanguage } from "@/components/i18n/use-language";
import { GALLERY_PREVIEW_COUNT, type SiteImage } from "@/lib/cms/image-types";
import type { Locale } from "@/lib/i18n/translations";
import { ArrowRight } from "lucide-react";
import SkeletonImage from "@/components/skeleton-image";
import Link from "next/link";

function GalleryPhoto({ photo, sizes, locale }: { photo: SiteImage; sizes: string; locale: Locale }) {
  const caption = photo[`caption_${locale}`] || photo.caption_en;

  return (
    <figure className="shop-gallery-photo">
      <SkeletonImage src={photo.src} alt={photo[`alt_${locale}`]} sizes={sizes} fill />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export default function PhotoGallery({ images }: { images: SiteImage[] | null }) {
  const { locale, t } = useLanguage();
  const preview = images?.slice(0, GALLERY_PREVIEW_COUNT);

  return (
    <section id="gallery" aria-labelledby="photo-gallery-title" className="shop-wrap shop-section scroll-mt-24">
      <div className="shop-section-head flex flex-wrap items-end justify-between gap-4">
        <h2 id="photo-gallery-title">{t.photoGallery.heading}</h2>
        {preview && preview.length > 0 && (
          <Link href="/gallery" className="shop-button gap-2">
            {t.photoGallery.viewAll}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        )}
        {preview === undefined && <div className="shop-skeleton h-11 w-36 rounded-full" aria-hidden="true" />}
      </div>

      {preview === undefined ? (
        <div className="shop-gallery-grid" data-count={GALLERY_PREVIEW_COUNT} aria-hidden="true">
          {Array.from({ length: GALLERY_PREVIEW_COUNT }, (_, index) => (
            <figure key={index} className="shop-gallery-photo shop-skeleton" />
          ))}
        </div>
      ) : preview.length ? (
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

    </section>
  );
}
