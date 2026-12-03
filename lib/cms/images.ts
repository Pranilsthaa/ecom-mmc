import { cacheLife, cacheTag } from "next/cache";
import { cmsDatabase } from "./database";
import { ADMIN_IMAGE_PAGE_SIZE, type AdminImage, type AdminImagePage, type Placement, type SiteImage } from "./image-types";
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

export async function getAdminImagesPage(placement: Placement, before: string | null = null): Promise<AdminImagePage> {
  const rows = await cmsDatabase()<(AdminImage & { cursor: string })[]>`
    SELECT id, placement, src, alt_en, alt_ne, caption_en, caption_ne,
           (removed_at IS NOT NULL OR published_at IS NULL) AS "cleanupPending",
           display_order::text AS cursor
    FROM site_images
    WHERE placement = ${placement}
      AND (${before}::bigint IS NULL OR display_order < ${before}::bigint)
      AND (
        (published_at IS NOT NULL AND removed_at IS NULL)
        OR (blob_path IS NOT NULL AND removed_at IS NOT NULL)
        OR (blob_path IS NOT NULL AND published_at IS NULL AND created_at < now() - INTERVAL '10 minutes')
      )
    ORDER BY display_order DESC
    LIMIT ${ADMIN_IMAGE_PAGE_SIZE + 1}
  `;
  const page = rows.slice(0, ADMIN_IMAGE_PAGE_SIZE);
  return {
    images: page,
    nextCursor: rows.length > ADMIN_IMAGE_PAGE_SIZE ? page[page.length - 1].cursor : null,
  };
}
