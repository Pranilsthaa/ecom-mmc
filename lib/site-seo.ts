import type { Metadata } from "next";

export const siteName = "Magic Memory Craft";
export const siteDescription =
  "Custom resin photo frames and flower preservation for wedding garlands, varmala and maala in Butwal and Bhairahawa, Nepal. Browse frame samples and connect with us.";

const productionOrigin = "https://magicmemorycraft.vercel.app";
const parsedUrl = new URL(process.env.SITE_URL?.trim() || productionOrigin);

if (
  !["https:", "http:"].includes(parsedUrl.protocol) ||
  parsedUrl.pathname !== "/" ||
  parsedUrl.search ||
  parsedUrl.hash ||
  parsedUrl.username ||
  parsedUrl.password
) {
  throw new Error("SITE_URL must be a public HTTP or HTTPS origin.");
}

export const siteUrl = parsedUrl;
export const isPreview = process.env.VERCEL_ENV === "preview";

export const publicPaths = ["/", "/gallery", "/order"] as const;
type PublicPath = (typeof publicPaths)[number];

const photos = {
  frame: {
    path: "/images/f5.jpg",
    width: 736,
    height: 920,
    alt: "A family photo set in a scalloped resin frame",
  },
  flowers: {
    path: "/images/f4.webp",
    width: 736,
    height: 921,
    alt: "Round resin keepsakes with preserved flowers",
  },
} as const;

export function pageMetadata(
  path: PublicPath,
  pageTitle: string,
  description: string,
  photo: keyof typeof photos,
): Metadata {
  const title = `${pageTitle} | ${siteName}`;
  const canonical = new URL(path, siteUrl);
  const { path: imagePath, ...imageDetails } = photos[photo];
  const image = { url: new URL(imagePath, siteUrl), ...imageDetails };

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      siteName,
      locale: "en_NP",
      title,
      description,
      url: canonical,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}

const organizationId = new URL("/#organization", siteUrl).href;

export const homepageJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": new URL("/#website", siteUrl).href,
      name: siteName,
      url: siteUrl.href,
      publisher: { "@id": organizationId },
    },
    {
      "@type": "Organization",
      "@id": organizationId,
      name: siteName,
      description: siteDescription,
      url: siteUrl.href,
      logo: new URL("/images/IMG_1649.JPG", siteUrl).href,
      areaServed: ["Butwal", "Bhairahawa"].map((name) => ({
        "@type": "City",
        name,
        containedInPlace: { "@type": "Country", name: "Nepal" },
      })),
    },
  ],
};
