import { isPreview, publicPaths, siteUrl } from "@/lib/site-seo";
import type { MetadataRoute } from "next";
import { notFound } from "next/navigation";

export default function sitemap(): MetadataRoute.Sitemap {
  if (isPreview) notFound();

  return publicPaths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
