import ImageLibrary from "@/components/admin/image-library";
import { hasAdminSession } from "@/lib/cms/auth";
import { getAdminImages } from "@/lib/cms/images";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

async function PrivateImageLibrary() {
  await connection();
  if (!(await hasAdminSession())) redirect("/admin/login");

  const images = await getAdminImages().catch(() => null);
  return images ? <ImageLibrary initialImages={images} /> : (
    <p role="alert" className="mx-auto max-w-xl p-8">
      Couldn’t load the image library. Refresh the page to try again.
    </p>
  );
}

export default function AdminImagesPage() {
  return (
    <main id="main-content" tabIndex={-1} lang="en">
      <Suspense fallback={<p className="mx-auto max-w-6xl p-8">Loading image library…</p>}>
        <PrivateImageLibrary />
      </Suspense>
    </main>
  );
}
