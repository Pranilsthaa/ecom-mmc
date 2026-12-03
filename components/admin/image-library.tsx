"use client";

import { ADMIN_IMAGE_PAGE_SIZE, GALLERY_PREVIEW_COUNT, imagePlacements, type AdminImage, type AdminImagePage, type AdminImagePages, type Placement } from "@/lib/cms/image-types";
import SkeletonImage from "@/components/skeleton-image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast, Toaster } from "sonner";
import { AdminPhotoSkeletons, adminPhotoGridClass } from "./image-library-skeleton";
import UploadImage from "./upload-image";

export default function ImageLibrary({
  initialPages,
}: {
  initialPages: AdminImagePages;
}) {
  const router = useRouter();
  const [pages, setPages] = useState(initialPages);
  const [loading, setLoading] = useState<Placement | null>(null);
  const [confirming, setConfirming] = useState<string | null>(null);
  const [removing, setRemoving] = useState<string | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  function openSignIn() {
    router.replace("/admin/login");
    router.refresh();
  }

  async function signOut() {
    setSigningOut(true);
    try {
      const response = await fetch("/api/admin/logout", { method: "POST" });
      if (!response.ok) throw new Error();
      openSignIn();
    } catch {
      toast.error("Couldn’t sign out. Try again.");
      setSigningOut(false);
    }
  }

  function publish(image: AdminImage) {
    setPages((current) => {
      const page = current[image.placement];
      if (page.images.some(({ id }) => id === image.id)) return current;
      return { ...current, [image.placement]: { ...page, images: [image, ...page.images] } };
    });
  }

  async function loadMore(placement: Placement) {
    const before = pages[placement].nextCursor;
    if (!before || loading || removing) return;

    setLoading(placement);
    try {
      const query = new URLSearchParams({ placement, before });
      const response = await fetch(`/api/admin/images?${query}`);
      if (response.status === 401) return openSignIn();
      if (!response.ok) throw new Error();
      const page: AdminImagePage = await response.json();
      setPages((current) => {
        const seenIds = new Set(current[placement].images.map(({ id }) => id));
        return {
          ...current,
          [placement]: {
            images: [...current[placement].images, ...page.images.filter(({ id }) => !seenIds.has(id))],
            nextCursor: page.nextCursor,
          },
        };
      });
    } catch {
      toast.error("Couldn’t load more photos. Try again.");
    } finally {
      setLoading(null);
    }
  }

  async function remove(image: AdminImage) {
    setRemoving(image.id);
    try {
      const response = await fetch(
        `/api/admin/images/${encodeURIComponent(image.id)}`,
        { method: "DELETE" },
      );
      if (response.status === 401) return openSignIn();
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      setPages((current) => {
        const page = current[image.placement];
        const images = result.cleanupPending
          ? page.images.map((item) => item.id === image.id ? { ...item, cleanupPending: true } : item)
          : page.images.filter((item) => item.id !== image.id);
        return { ...current, [image.placement]: { ...page, images } };
      });
      setConfirming(null);

      if (result.cleanupPending) {
        toast.warning(
          "The photo is off the homepage. Retry deleting the stored file.",
        );
      } else {
        toast.success(
          image.cleanupPending ? "Stored file deleted." : "Photo removed.",
        );
      }
    } catch (failure) {
      toast.error(
        failure instanceof Error
          ? failure.message
          : "Couldn’t remove the photo.",
      );
    } finally {
      setRemoving(null);
    }
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <Toaster
        position="bottom-center"
        containerAriaLabel="Image library notifications"
        toastOptions={{
          style: {
            background: "var(--surface)",
            color: "var(--foreground)",
            borderColor: "var(--border)",
            pointerEvents: "none",
          },
        }}
      />
      <header className="mb-7 flex flex-wrap items-start justify-between gap-x-6 gap-y-2 border-b border-border pb-5">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Homepage photos
        </h1>
        <button
          type="button"
          onClick={signOut}
          disabled={signingOut}
          className="shop-text-link text-sm font-semibold"
        >
          {signingOut ? "Signing out…" : "Sign out"}
        </button>
      </header>

      <div className="grid items-start gap-8 lg:grid-cols-[19rem_minmax(0,1fr)]">
        <UploadImage
          onPublish={publish}
          onUnauthorized={openSignIn}
        />

        <div className="min-w-0 space-y-8">
          {imagePlacements.map(({ value: placement, label }) => {
            const { images: group, nextCursor } = pages[placement];
            const loadingMore = loading === placement;
            return (
              <section key={placement} aria-labelledby={`admin-${placement}`}>
                <h2
                  id={`admin-${placement}`}
                  className="mb-3 text-xl font-semibold"
                >
                  {label}
                </h2>
                {placement === "photo-gallery" && (
                  <p className="mb-3 text-sm text-muted">
                    The landing page previews the {GALLERY_PREVIEW_COUNT} earliest photos in this section.
                  </p>
                )}
                {group.length || loadingMore ? (
                  <ul className={adminPhotoGridClass} aria-busy={loadingMore}>
                    {group.map((image) => (
                      <li
                        key={image.id}
                        className="min-w-0 overflow-hidden rounded-lg border border-border bg-surface"
                      >
                        {image.src ? (
                          <div className="relative aspect-[4/3] bg-background">
                            <SkeletonImage
                              src={image.src}
                              alt={image.alt_en}
                              fill
                              sizes="(min-width: 1280px) 148px, (min-width: 1024px) 18vw, (min-width: 640px) 24vw, 30vw"
                              className="object-cover"
                            />
                          </div>
                        ) : (
                          <p className="px-3 pt-3 text-sm text-muted">
                            Upload incomplete.
                          </p>
                        )}
                        <div className="px-2 pt-2">
                          <p className="line-clamp-2 break-words text-xs font-semibold" title={image.caption_en || image.alt_en}>
                            {image.caption_en || image.alt_en}
                          </p>
                          {image.cleanupPending ? (
                            <>
                              <p className="mt-1 text-sm text-muted">
                                Stored file cleanup is pending.
                              </p>
                              <button
                                type="button"
                                disabled={removing !== null || loading !== null}
                                className="shop-text-link text-sm"
                                onClick={() => remove(image)}
                              >
                                {removing === image.id
                                  ? "Deleting…"
                                  : "Retry file deletion"}
                              </button>
                            </>
                          ) : confirming === image.id ? (
                            <div className="mt-2 text-sm">
                              <p>Remove this photo from {label.toLowerCase()}?</p>
                              <div className="flex flex-wrap gap-x-4">
                                <button
                                  type="button"
                                  disabled={removing !== null || loading !== null}
                                  className="min-h-11 font-semibold text-rose-700 underline dark:text-rose-300"
                                  onClick={() => remove(image)}
                                >
                                  {removing === image.id
                                    ? "Removing…"
                                    : "Remove photo"}
                                </button>
                                <button
                                  type="button"
                                  disabled={removing !== null || loading !== null}
                                  className="shop-text-link"
                                  onClick={() => setConfirming(null)}
                                >
                                  Cancel
                                </button>
                              </div>
                            </div>
                          ) : (
                            <button
                              type="button"
                              disabled={removing !== null || loading !== null}
                              className="shop-text-link text-sm"
                              onClick={() => setConfirming(image.id)}
                            >
                              Remove
                            </button>
                          )}
                        </div>
                      </li>
                    ))}
                    {loadingMore && <AdminPhotoSkeletons count={ADMIN_IMAGE_PAGE_SIZE} />}
                  </ul>
                ) : (
                  <p className="rounded-xl border border-border p-4 text-sm text-muted">
                    {nextCursor
                      ? "Load more to see the remaining photos."
                      : placement === "hero"
                        ? "The homepage is showing the default hero photo."
                        : "Add a photo to show it in this section."}
                  </p>
                )}
                {nextCursor && (
                  <button
                    type="button"
                    className="shop-text-link mt-2 text-sm font-semibold"
                    disabled={loading !== null || removing !== null}
                    onClick={() => loadMore(placement)}
                  >
                    {loadingMore ? "Loading…" : "Load more photos"}
                  </button>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
