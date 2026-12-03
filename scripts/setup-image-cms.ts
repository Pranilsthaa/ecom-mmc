import { cmsDatabase } from "@/lib/cms/database";
import { seedImages } from "@/lib/cms/seed-images";

// Use the direct connection when one is available for the environment.
const sql = cmsDatabase(process.env.MMC_DATABASE_URL_UNPOOLED);

try {
  await sql.begin(async (tx) => {
    await tx`
      CREATE TABLE IF NOT EXISTS site_images (
        id text PRIMARY KEY,
        placement text NOT NULL,
        src text NOT NULL,
        alt_en text NOT NULL,
        alt_ne text NOT NULL,
        caption_en text NOT NULL,
        caption_ne text NOT NULL,
        blob_path text UNIQUE,
        display_order bigint GENERATED ALWAYS AS IDENTITY,
        published_at timestamptz,
        removed_at timestamptz,
        created_at timestamptz NOT NULL DEFAULT now()
      )
    `;
    await tx`
      ALTER TABLE site_images
        DROP CONSTRAINT IF EXISTS site_images_placement_check,
        ADD CONSTRAINT site_images_placement_check
          CHECK (placement IN ('hero', 'gallery', 'photo-gallery'))
    `;
    await tx`
      CREATE TABLE IF NOT EXISTS cms_login_attempts (
        window_start bigint PRIMARY KEY,
        count integer NOT NULL
      )
    `;
    for (const image of seedImages) {
      await tx`
        INSERT INTO site_images (id, placement, src, alt_en, alt_ne, caption_en, caption_ne, published_at)
        VALUES (${image.id}, ${image.placement}, ${image.src}, ${image.alt_en},
          ${image.alt_ne}, ${image.caption_en}, ${image.caption_ne}, now())
        ON CONFLICT (id) DO NOTHING
      `;
    }
  });
  console.log("Image CMS tables and starter images are ready.");
} finally {
  await sql.end();
}
