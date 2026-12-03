import { cmsDatabase } from "@/lib/cms/database";
import { adminJson, checkAdminRequest } from "@/lib/cms/http";
import { imageCacheTag } from "@/lib/cms/images";
import { del } from "@vercel/blob";
import { revalidateTag } from "next/cache";

export async function DELETE(
  request: Request,
  context: RouteContext<"/api/admin/images/[id]">,
) {
  const failure = await checkAdminRequest(request);
  if (failure) return failure;

  const { id } = await context.params;
  const sql = cmsDatabase();
  let image: { blob_path: string | null } | undefined;
  try {
    [image] = await sql<{ blob_path: string | null }[]>`
      UPDATE site_images SET removed_at = COALESCE(removed_at, now())
      WHERE id = ${id} AND (
        published_at IS NOT NULL OR removed_at IS NOT NULL
        OR created_at < now() - INTERVAL '10 minutes'
      )
      RETURNING blob_path
    `;
    if (!image)
      return adminJson({ error: "That image is no longer available." }, 404);
    revalidateTag(imageCacheTag, { expire: 0 });
  } catch {
    return adminJson({ error: "Couldn’t remove the photo. Try again." }, 503);
  }

  if (image.blob_path) {
    try {
      const token = process.env.BLOB_READ_WRITE_TOKEN;
      if (!token) throw new Error("Missing Blob token.");
      await del(image.blob_path, { token });
      await sql`UPDATE site_images SET blob_path = NULL WHERE id = ${id}`;
    } catch {
      return adminJson({ cleanupPending: true }, 202);
    }
  }

  return adminJson({ cleanupPending: false });
}
