import ImageLibrarySkeleton from "@/components/admin/image-library-skeleton";
import ImageLibrary from "@/components/admin/image-library";
import { hasAdminSession } from "@/lib/cms/auth";
import { imagePlacements, type AdminImagePages } from "@/lib/cms/image-types";
import { getAdminImagesPage } from "@/lib/cms/images";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

async function PrivateImageLibrary() {
  await connection();
  if (!(await hasAdminSession())) redirect("/admin/login");

  const entries = await Promise.all(
    imagePlacements.map(async ({ value }) => [value, await getAdminImagesPage(value)] as const),
  ).catch(() => null);
  return entries ? <ImageLibrary initialPages={Object.fromEntries(entries) as AdminImagePages} /> : (
    <p role="alert" className="mx-auto max-w-xl p-8">
      Couldn’t load the image library. Refresh the page to try again.
    </p>
  );
}

export default function AdminImagesPage() {
  return (
    <main id="main-content" tabIndex={-1} lang="en">
      <Suspense fallback={<ImageLibrarySkeleton />}>
        <PrivateImageLibrary />
      </Suspense>
    </main>
  );
}
