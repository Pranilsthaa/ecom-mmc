import { cmsDatabase } from "@/lib/cms/database";
import { seedImages } from "@/lib/cms/seed-images";

const sql = cmsDatabase();

try {
  await sql.begin(async (tx) => {
    await tx`
      CREATE TABLE IF NOT EXISTS site_images (
        id text PRIMARY KEY,
        placement text NOT NULL CHECK (placement IN ('hero', 'gallery')),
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
