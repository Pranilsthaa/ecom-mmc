import Features from "@/components/home/features";
import PhotoGallery from "@/components/home/photo-gallery";
import KeepsakeCollection from "@/components/home/keepsake-collection";
import Hero from "@/components/home/hero";
import HowItWorks from "@/components/home/how-it-works";
import type { SiteImage } from "@/lib/cms/image-types";
import { getStorefrontImages } from "@/lib/cms/images";
import type { Metadata } from "next";
import { Suspense } from "react";

const title = "Magic Memory Crafts | Photo Frames & Flower Keepsakes";
const description =
  "Frame a favorite photo or preserve flowers from a day worth keeping. Browse the pieces and start a custom keepsake request.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Magic Memory Crafts",
    title,
    description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title, description },
};

// Organization data only. No rating or review markup until the figures on the
// page come from real, verifiable reviews.
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Magic Memory Crafts",
  description,
};

function HomepagePhotos({ images }: { images: SiteImage[] | null }) {
  return (
    <>
      <Hero images={images?.filter((image) => image.placement === "hero") ?? null} />
      <KeepsakeCollection images={images?.filter((image) => image.placement === "gallery") ?? null} />
      <HowItWorks />
      <PhotoGallery images={images?.filter((image) => image.placement === "photo-gallery") ?? null} />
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
          __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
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
