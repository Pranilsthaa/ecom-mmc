import { readFile } from "node:fs/promises";
import path from "node:path";
import { cacheLife } from "next/cache";
import sharp from "sharp";
import type { SiteImage } from "./image-types";

export type GalleryImage = SiteImage & {
  lgSize: string | null;
};

export async function getGalleryImageSize(src: string) {
  "use cache";
  cacheLife("max");

  try {
    let image: Buffer;
    if (/^\/images\/[\w.-]+$/.test(src)) {
      image = await readFile(path.join(process.cwd(), "public", src.slice(1)));
    } else {
      const url = new URL(src);
      if (url.protocol !== "https:" || url.hostname !== process.env.CMS_BLOB_HOSTNAME || !url.pathname.startsWith("/cms/")) {
        return null;
      }

      const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(8000) });
      if (!response.ok) return null;

      image = Buffer.from(await response.arrayBuffer());
    }

    const { autoOrient } = await sharp(image).metadata();
    return autoOrient.width && autoOrient.height ? `${autoOrient.width}-${autoOrient.height}` : null;
  } catch {
    return null;
  }
}
