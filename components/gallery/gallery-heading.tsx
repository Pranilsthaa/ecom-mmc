"use client";

import { useLanguage } from "@/components/i18n/use-language";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export function GalleryHeading() {
  const { t } = useLanguage();

  return (
    <header className="shop-section-head">
      <Link href="/#gallery" className="shop-text-link mb-3 inline-flex items-center gap-2">
        <ArrowLeft size={16} aria-hidden="true" />
        {t.photoGallery.backHome}
      </Link>
      <h1 className="shop-gallery-heading">{t.photoGallery.heading}</h1>
    </header>
  );
}

export function GallerySkeleton() {
  const { t } = useLanguage();

  return (
    <>
      <GalleryHeading />
      <span className="sr-only" role="status">{t.common.loadingPhotos}</span>
      <div className="shop-gallery-frame" aria-hidden="true">
        <div className="shop-gallery-data-skeleton">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="shop-skeleton" />
          ))}
        </div>
      </div>
    </>
  );
}
