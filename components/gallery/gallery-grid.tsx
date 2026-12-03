"use client";

import { useLanguage } from "@/components/i18n/use-language";
import type { GalleryImage } from "@/lib/cms/gallery-photos";
import { LightGallery, LightGalleryItem } from "@lightgallery/react";
import { JustifiedGrid } from "@lightgallery/react/plugins/justified";
import Thumbnail from "@lightgallery/react/plugins/thumbnail";
import Zoom from "@lightgallery/react/plugins/zoom";
import { ArrowLeft } from "lucide-react";
import SkeletonImage from "@/components/skeleton-image";
import { getImageProps } from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const plugins = [Thumbnail, Zoom];
const gridImageSizes = "(min-width: 960px) 20vw, (min-width: 640px) 33vw, 50vw";
const tileGap = 6;
const baseRowHeight = 180;
const maxPerRow = 6;

const nepaliLightbox = {
  galleryLabel: "तस्बिर ग्यालरी",
  closeGallery: "ग्यालरी बन्द गर्नुहोस्",
  previousSlide: "अघिल्लो तस्बिर",
  nextSlide: "अर्को तस्बिर",
  toggleThumbnails: "साना तस्बिरहरू देखाउनुहोस् वा लुकाउनुहोस्",
  slideAnnouncement: "{total} मध्ये तस्बिर {index}",
  zoomIn: "ठूलो बनाउनुहोस्",
  zoomOut: "सानो बनाउनुहोस्",
  viewActualSize: "वास्तविक आकार हेर्नुहोस्",
  mediaLoadingFailed: "तस्बिर लोड गर्न सकिएन।",
};

export default function GalleryGrid({
  photos,
  licenseKey,
}: {
  photos: GalleryImage[];
  licenseKey: string;
}) {
  const { locale, t } = useLanguage();
  const frame = useRef<HTMLDivElement>(null);
  const [rowHeight, setRowHeight] = useState(baseRowHeight);

  // JustifiedGrid has no per-row cap, so raise the target row height until the
  // tightest run of maxPerRow + 1 photos can no longer fit on one row.
  useEffect(() => {
    const element = frame.current;
    if (!element) return;

    const ratios = photos.map(({ lgSize }) => {
      const [width, height] = lgSize?.split("-").map(Number) ?? [];
      return width && height ? width / height : 1;
    });
    const run = maxPerRow + 1;

    let smallestRun = Infinity;
    for (let start = 0; start + run <= ratios.length; start++) {
      let sum = 0;
      for (let index = start; index < start + run; index++) sum += ratios[index];
      smallestRun = Math.min(smallestRun, sum);
    }

    const update = () => {
      const style = getComputedStyle(element);
      const width =
        element.clientWidth -
        parseFloat(style.paddingLeft) -
        parseFloat(style.paddingRight);
      if (width <= 0) return;
      const limit = Number.isFinite(smallestRun)
        ? ((width - tileGap * maxPerRow) / smallestRun) * 1.15
        : 0;
      setRowHeight(Math.round(Math.max(baseRowHeight, limit)));
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, [photos]);

  useEffect(() => {
    function settleThumbnail(event: Event) {
      const image = event.target;
      if (image instanceof HTMLImageElement && image.closest(".shop-gallery-lightbox .lg-thumb-item")) {
        image.dataset.imageState = event.type === "load" ? "loaded" : "error";
      }
    }

    // lightGallery renders the thumbnail strip in a portal.
    document.addEventListener("load", settleThumbnail, true);
    document.addEventListener("error", settleThumbnail, true);
    return () => {
      document.removeEventListener("load", settleThumbnail, true);
      document.removeEventListener("error", settleThumbnail, true);
    };
  }, []);

  return (
    <>
      <header className="shop-section-head">
        <Link
          href="/#gallery"
          className="shop-text-link mb-3 inline-flex items-center gap-2"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          {t.photoGallery.backHome}
        </Link>
        <h1 className="shop-gallery-heading">{t.photoGallery.heading}</h1>
      </header>

      {photos.length ? (
        <div className="shop-gallery-frame" ref={frame}>
          <LightGallery
            licenseKey={licenseKey}
            plugins={plugins}
            className="shop-gallery-lightbox"
            thumbnail={{
              animateThumb: true,
              scrubThumbnails: true,
              thumbWidth: 104,
              thumbHeight: "72px",
              thumbMargin: 8,
            }}
            zoom={{ showZoomInOutIcons: true }}
            download={false}
            mobileSettings={{
              controls: true,
              showCloseIcon: true,
              download: false,
              showGestureButtons: true,
            }}
            strings={locale === "ne" ? nepaliLightbox : undefined}
          >
            <JustifiedGrid
              rowHeight={rowHeight}
              gap={tileGap}
              lastRow="justify"
            >
              {photos.map((photo) => {
                const alt = photo[`alt_${locale}`];
                const caption = photo[`caption_${locale}`] || photo.caption_en;
                const content = (
                  <SkeletonImage
                    src={photo.src}
                    alt={alt}
                    sizes={gridImageSizes}
                    fill
                  />
                );

                if (!photo.lgSize) {
                  return (
                    <a key={photo.id} href={photo.src}>
                      {content}
                    </a>
                  );
                }

                const [width, height] = photo.lgSize.split("-").map(Number);
                const {
                  props: { src: thumb },
                } = getImageProps({
                  src: photo.src,
                  alt,
                  width: 160,
                  height: Math.max(1, Math.round((160 * height) / width)),
                });

                return (
                  <LightGalleryItem
                    key={photo.id}
                    item={{
                      src: photo.src,
                      thumb,
                      alt,
                      lgSize: photo.lgSize,
                      caption: caption || undefined,
                    }}
                    data-lg-size={photo.lgSize}
                    href={photo.src}
                  >
                    {content}
                  </LightGalleryItem>
                );
              })}
            </JustifiedGrid>
          </LightGallery>
        </div>
      ) : (
        <p className="text-muted">{t.photoGallery.empty}</p>
      )}
    </>
  );
}
