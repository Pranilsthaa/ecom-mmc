import Features from "@/components/home/features";
import Hero from "@/components/home/hero";
import HowItWorks from "@/components/home/how-it-works";
import KeepsakeCollection from "@/components/home/keepsake-collection";
import PhotoGallery from "@/components/home/photo-gallery";
import type { SiteImage } from "@/lib/cms/image-types";
import { getStorefrontImages } from "@/lib/cms/images";
import { homepageJsonLd, pageMetadata, siteDescription } from "@/lib/site-seo";
import { Suspense } from "react";

export const metadata = pageMetadata(
  "/",
  "Resin Flower & Photo Preservation in Nepal",
  siteDescription,
  "frame",
);

function HomepagePhotos({ images }: { images: SiteImage[] | null }) {
  return (
    <>
      <Hero
        images={images?.filter((image) => image.placement === "hero") ?? null}
      />
      <KeepsakeCollection
        images={
          images?.filter((image) => image.placement === "gallery") ?? null
        }
      />
      <HowItWorks />
      <PhotoGallery
        images={
          images?.filter((image) => image.placement === "photo-gallery") ?? null
        }
      />
    </>
  );
}

async function PublishedHomepagePhotos() {
  const images = await getStorefrontImages().catch(() => {
    console.error("Could not load the published homepage photos.");
    return [];
  });
  return <HomepagePhotos images={images} />;
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          // Escape "<" so the JSON can never close the script tag early.
          __html: JSON.stringify(homepageJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Suspense fallback={<HomepagePhotos images={null} />}>
          <PublishedHomepagePhotos />
        </Suspense>
        <Features />
      </main>
    </>
  );
}
