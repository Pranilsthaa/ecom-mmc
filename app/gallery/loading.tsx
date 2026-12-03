import { GallerySkeleton } from "@/components/gallery/gallery-heading";

export default function GalleryLoading() {
  return (
    <main id="main-content" className="shop-wrap shop-section flex-1" tabIndex={-1}>
      <GallerySkeleton />
    </main>
  );
}
