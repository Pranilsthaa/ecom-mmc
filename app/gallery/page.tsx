import { GallerySkeleton } from "@/components/gallery/gallery-heading";
import GalleryGrid from "@/components/gallery/gallery-grid";
import { getGalleryImageSize } from "@/lib/cms/gallery-photos";
import { getStorefrontImages } from "@/lib/cms/images";
import type { Metadata } from "next";
import { Suspense } from "react";
import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-justified.css";
import "lightgallery/css/lg-thumbnail.css";
import "lightgallery/css/lg-zoom.css";
import "./lightbox.css";

export const metadata: Metadata = {
  title: "Gallery | Magic Memory Crafts",
  description: "Browse photo frames and preserved flower keepsakes from Magic Memory Crafts.",
  alternates: { canonical: "/gallery" },
};

const licenseKey = process.env.LIGHTGALLERY_LICENSE_KEY?.trim() || "0000-0000-000-0000";

async function PublishedGallery() {
  const images = await getStorefrontImages();
  const photos = await Promise.all(
    images.filter(({ placement }) => placement === "photo-gallery").map(async (image) => ({
      ...image,
      lgSize: await getGalleryImageSize(image.src),
    })),
  );

  return <GalleryGrid photos={photos} licenseKey={licenseKey} />;
}

export default function GalleryPage() {
  return (
    <main id="main-content" className="shop-wrap shop-section flex-1" tabIndex={-1}>
      <Suspense fallback={<GallerySkeleton />}>
        <PublishedGallery />
      </Suspense>
    </main>
  );
}
