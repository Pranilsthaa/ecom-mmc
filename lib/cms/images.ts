import { cacheLife, cacheTag } from "next/cache";
import { cmsDatabase } from "./database";
import type { AdminImage, SiteImage } from "./image-types";
import { seedImages } from "./seed-images";

export const imageCacheTag = "storefront-images";

export async function getStorefrontImages() {
  "use cache";
  cacheLife("minutes");
  cacheTag(imageCacheTag);

  if (!process.env.MMC_DATABASE_URL) return seedImages;

  const rows = await cmsDatabase()<SiteImage[]>`
    SELECT id, placement, src, alt_en, alt_ne, caption_en, caption_ne
    FROM site_images WHERE published_at IS NOT NULL AND removed_at IS NULL
    ORDER BY display_order
  `;
  return [...rows];
}

export async function getAdminImages() {
  return cmsDatabase()<AdminImage[]>`
    SELECT id, placement, src, alt_en, alt_ne, caption_en, caption_ne,
           (removed_at IS NOT NULL OR published_at IS NULL) AS "cleanupPending"
    FROM site_images
    WHERE (published_at IS NOT NULL AND removed_at IS NULL)
       OR (blob_path IS NOT NULL AND removed_at IS NOT NULL)
       OR (blob_path IS NOT NULL AND published_at IS NULL AND created_at < now() - INTERVAL '10 minutes')
    ORDER BY display_order
  `;
}
