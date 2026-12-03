import { cmsDatabase } from "@/lib/cms/database";
import { adminJson, checkAdminRequest } from "@/lib/cms/http";
import {
  IMAGE_TYPES,
  isPlacement,
  MAX_IMAGE_BYTES,
  type AdminImage,
} from "@/lib/cms/image-types";
import { getAdminImages, imageCacheTag } from "@/lib/cms/images";
import { del, put } from "@vercel/blob";
import { revalidateTag } from "next/cache";
import { randomUUID } from "node:crypto";
import sharp from "sharp";

export async function GET(request: Request) {
  const failure = await checkAdminRequest(request);
  if (failure) return failure;

  try {
    return adminJson({ images: await getAdminImages() });
  } catch {
    return adminJson({ error: "Couldn’t load the image library." }, 503);
  }
}

function readText(data: FormData, name: string) {
  const value = data.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const failure = await checkAdminRequest(request);
  if (failure) return failure;

  const token = process.env.BLOB_READ_WRITE_TOKEN;
  const hostname = process.env.CMS_BLOB_HOSTNAME;
  if (!token || !hostname) {
    return adminJson({ error: "Image storage has not been configured." }, 503);
  }

  if (
    Number(request.headers.get("content-length")) >
    MAX_IMAGE_BYTES + 32_000
  ) {
    return adminJson({ error: "Choose an image up to 4 MB." }, 413);
  }

  const data = await request.formData().catch(() => null);
  if (!data) return adminJson({ error: "Choose an image to upload." }, 400);

  const placement = data.get("placement");
  const file = data.get("image");
  const altEn = readText(data, "alt_en");
  const altNe = readText(data, "alt_ne");
  const captionEn = readText(data, "caption_en");
  const captionNe = readText(data, "caption_ne");

  if (!isPlacement(placement))
    return adminJson({ error: "Choose where to show the photo." }, 400);
  if (
    !(file instanceof File) ||
    !file.size ||
    !IMAGE_TYPES.includes(file.type)
  ) {
    return adminJson({ error: "Choose a JPG, PNG or WebP image." }, 400);
  }
  if (file.size > MAX_IMAGE_BYTES)
    return adminJson({ error: "Choose an image up to 4 MB." }, 413);
  if (
    !altEn ||
    !altNe ||
    [altEn, altNe, captionEn, captionNe].some((text) => text.length > 160)
  ) {
    return adminJson(
      {
        error:
          "Enter English and Nepali alt text. Use 160 characters or fewer in each text field.",
      },
      400,
    );
  }

  let image: Buffer;
  try {
    const source = sharp(await file.arrayBuffer(), {
      limitInputPixels: 25_000_000,
    });
    const { format } = await source.metadata();
    if (format !== "jpeg" && format !== "png" && format !== "webp") {
      return adminJson({ error: "Choose a JPG, PNG or WebP image." }, 400);
    }
    image = await source
      .autoOrient()
      .resize(1800, 1800, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 84 })
      .toBuffer();
  } catch {
    return adminJson(
      { error: "Couldn’t read this photo. Choose another image." },
      400,
    );
  }

  const sql = cmsDatabase();
  const id = randomUUID();
  const pathname = `cms/${placement}/${id}.webp`;

  try {
    await sql`
      INSERT INTO site_images (id, placement, src, alt_en, alt_ne, caption_en, caption_ne, blob_path)
      VALUES (${id}, ${placement}, '', ${altEn}, ${altNe}, ${captionEn}, ${captionNe}, ${pathname})
    `;
    const blob = await put(pathname, image, {
      access: "public",
      token,
      contentType: "image/webp",
      addRandomSuffix: false,
    });
    if (new URL(blob.url).hostname !== hostname || blob.pathname !== pathname) {
      throw new Error("Blob store does not match the CMS configuration.");
    }
    const [published] = await sql<AdminImage[]>`
      UPDATE site_images SET src = ${blob.url}, published_at = now()
      WHERE id = ${id} AND removed_at IS NULL
      RETURNING id, placement, src, alt_en, alt_ne, caption_en, caption_ne, false AS "cleanupPending"
    `;
    if (!published) throw new Error("Could not publish the image.");
    revalidateTag(imageCacheTag, { expire: 0 });
    return adminJson({ image: published }, 201);
  } catch {
    try {
      const [pending] = await sql`
        UPDATE site_images SET removed_at = now()
        WHERE id = ${id} AND published_at IS NULL
        RETURNING id
      `;
      if (pending) {
        await del(pathname, { token });
        await sql`UPDATE site_images SET blob_path = NULL WHERE id = ${id}`;
      }
    } catch {
      console.error("Could not clean up an incomplete CMS upload.");
    }
    console.error("Could not publish a CMS image.");
    return adminJson(
      {
        error:
          "Couldn't publish the photo. Reload the page before trying again.",
      },
      502,
    );
  }
}
