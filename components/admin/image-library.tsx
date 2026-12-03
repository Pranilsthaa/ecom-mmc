"use client";

import type { AdminImage, Placement } from "@/lib/cms/image-types";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast, Toaster } from "sonner";
import UploadImage from "./upload-image";

const sections: { placement: Placement; title: string }[] = [
  { placement: "hero", title: "Hero photo stack" },
  { placement: "gallery", title: "Gallery photo strip" },
];

export default function ImageLibrary({
  initialImages,
}: {
  initialImages: AdminImage[];
}) {
  const router = useRouter();
  const [images, setImages] = useState(initialImages);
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
      setImages((current) =>
        result.cleanupPending
          ? current.map((item) =>
              item.id === image.id ? { ...item, cleanupPending: true } : item,
            )
          : current.filter((item) => item.id !== image.id),
      );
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
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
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

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(18rem,22rem)_1fr]">
        <UploadImage
          onPublish={(image) => setImages((current) => [...current, image])}
          onUnauthorized={openSignIn}
        />

        <div className="min-w-0 space-y-8">
          {sections.map(({ placement, title }) => {
            const group = images.filter(
              (image) => image.placement === placement,
            );
            return (
              <section key={placement} aria-labelledby={`admin-${placement}`}>
                <h2
                  id={`admin-${placement}`}
                  className="mb-3 text-xl font-semibold"
                >
                  {title}
                </h2>
                {group.length ? (
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {group.map((image) => (
                      <li
                        key={image.id}
                        className="overflow-hidden rounded-xl border border-border bg-surface"
                      >
                        {image.src ? (
                          <div className="relative aspect-[3/2] bg-background">
                            <Image
                              src={image.src}
                              alt={image.alt_en}
                              fill
                              sizes="(min-width: 1024px) 360px, (min-width: 640px) 48vw, 90vw"
                              className="object-cover"
                            />
                          </div>
                        ) : (
                          <p className="px-3 pt-3 text-sm text-muted">
                            Upload incomplete.
                          </p>
                        )}
                        <div className="p-3">
                          <p className="break-words text-sm font-semibold">
                            {image.caption_en || image.alt_en}
                          </p>
                          {image.cleanupPending ? (
                            <>
                              <p className="mt-1 text-sm text-muted">
                                Stored file cleanup is pending.
                              </p>
                              <button
                                type="button"
                                disabled={removing !== null}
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
                              <p>
                                Remove this photo from the{" "}
                                {placement === "hero"
                                  ? "hero stack"
                                  : "gallery strip"}
                                ?
                              </p>
                              <div className="flex flex-wrap gap-x-4">
                                <button
                                  type="button"
                                  disabled={removing !== null}
                                  className="min-h-11 font-semibold text-rose-700 underline dark:text-rose-300"
                                  onClick={() => remove(image)}
                                >
                                  {removing === image.id
                                    ? "Removing…"
                                    : "Remove photo"}
                                </button>
                                <button
                                  type="button"
                                  disabled={removing !== null}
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
                              disabled={removing !== null}
                              className="shop-text-link text-sm"
                              onClick={() => setConfirming(image.id)}
                            >
                              Remove
                            </button>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="rounded-xl border border-border p-4 text-sm text-muted">
                    {placement === "hero"
                      ? "The homepage is showing the default hero photo."
                      : "The gallery strip is hidden until you add a photo."}
                  </p>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
