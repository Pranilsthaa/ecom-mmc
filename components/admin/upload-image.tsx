"use client";

import {
  imagePlacements,
  IMAGE_TYPES,
  MAX_IMAGE_BYTES,
  type AdminImage,
} from "@/lib/cms/image-types";
import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";

const inputStyle =
  "w-full rounded-lg border border-border bg-background px-3 py-2.5 text-base";

export default function UploadImage({
  onPublish,
  onUnauthorized,
}: {
  onPublish: (image: AdminImage) => void;
  onUnauthorized: () => void;
}) {
  const [preview, setPreview] = useState("");
  const [fileError, setFileError] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(
    () => () => {
      if (preview) URL.revokeObjectURL(preview);
    },
    [preview],
  );

  function selectFile(file: File | undefined) {
    if (
      file &&
      (!IMAGE_TYPES.includes(file.type) ||
        !file.size ||
        file.size > MAX_IMAGE_BYTES)
    ) {
      setFileError("Choose a JPG, PNG or WebP image up to 4 MB.");
      setPreview("");
      return;
    }
    setFileError("");
    setPreview(file ? URL.createObjectURL(file) : "");
  }

  async function publish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (fileError || pending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setPending(true);

    try {
      const response = await fetch("/api/admin/images", {
        method: "POST",
        body: data,
      });
      if (response.status === 401) return onUnauthorized();
      if (response.status === 413)
        throw new Error("Choose an image up to 4 MB.");
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.image)
        throw new Error(result?.error ?? "Couldn’t publish the photo.");
      onPublish(result.image);
      form.reset();
      setPreview("");
      toast.success("Photo published.");
    } catch (failure) {
      toast.error(
        failure instanceof Error
          ? failure.message
          : "Couldn’t publish the photo.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <section
      aria-labelledby="upload-title"
      className="rounded-2xl border border-border bg-surface p-5 sm:p-6"
    >
      <h2 id="upload-title" className="text-xl font-semibold">
        Upload a photo
      </h2>
      <form
        method="post"
        action="/api/admin/images"
        encType="multipart/form-data"
        onSubmit={publish}
        className="mt-5"
      >
        <fieldset disabled={pending} className="min-w-0 space-y-4">
          <div className="space-y-2">
            <label htmlFor="cms-image" className="block text-sm font-semibold">
              Photo
            </label>
            <input
              id="cms-image"
              type="file"
              name="image"
              required
              accept={IMAGE_TYPES.join(",")}
              aria-invalid={fileError ? true : undefined}
              aria-describedby="cms-file-help"
              onChange={(event) => selectFile(event.currentTarget.files?.[0])}
              className={`${inputStyle} file:me-3 file:rounded file:border-0 file:bg-surface file:px-2 file:py-1 file:text-sm file:text-foreground`}
            />
            <p
              id="cms-file-help"
              role={fileError ? "alert" : undefined}
              className={`text-sm ${fileError ? "text-rose-700 dark:text-rose-300" : "text-muted"}`}
            >
              {fileError || "JPG, PNG or WebP, up to 4 MB."}
            </p>
            {preview && (
              <div className="relative h-40 overflow-hidden rounded-lg bg-background">
                <Image
                  src={preview}
                  alt="Selected photo preview"
                  fill
                  unoptimized
                  className="object-contain"
                />
              </div>
            )}
          </div>

          <label className="block space-y-2 text-sm font-semibold">
            <span>Show in</span>
            <select name="placement" className={inputStyle}>
              {imagePlacements.map(({ value, label }) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </label>

          <p className="text-sm text-muted">
            Alt text describes the photo for people using a screen reader.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
            <label className="block text-sm font-semibold">
              <span className="mb-2 block">English alt text</span>
              <input
                name="alt_en"
                required
                maxLength={160}
                lang="en"
                className={inputStyle}
              />
            </label>
            <label className="block text-sm font-semibold">
              <span className="mb-2 block">Nepali alt text</span>
              <input
                name="alt_ne"
                required
                maxLength={160}
                lang="ne"
                className={inputStyle}
              />
            </label>
            <label className="block text-sm font-semibold">
              <span className="mb-2 block">
                English caption{" "}
                <span className="font-normal text-muted">(optional)</span>
              </span>
              <input
                name="caption_en"
                maxLength={160}
                lang="en"
                className={inputStyle}
              />
            </label>
            <label className="block text-sm font-semibold">
              <span className="mb-2 block">
                Nepali caption{" "}
                <span className="font-normal text-muted">(optional)</span>
              </span>
              <input
                name="caption_ne"
                maxLength={160}
                lang="ne"
                className={inputStyle}
              />
            </label>
          </div>
          <button
            type="submit"
            disabled={Boolean(fileError) || pending}
            className="shop-button w-full disabled:opacity-60"
          >
            {pending ? "Publishing…" : "Publish photo"}
          </button>
        </fieldset>
      </form>
    </section>
  );
}
