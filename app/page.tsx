import CTA from "@/components/home/cta";
import Features from "@/components/home/features";
import Gallery from "@/components/home/gallery";
import Hero from "@/components/home/hero";
import HowItWorks from "@/components/home/how-it-works";
import type { Metadata } from "next";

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
        <Hero />
        <Gallery />
        <HowItWorks />
        <Features />
        <CTA />
      </main>
    </>
  );
}
