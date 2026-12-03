"use client";

import {
  imagePlacements,
  IMAGE_TYPES,
  MAX_IMAGE_BYTES,
  type AdminImage,
} from "@/lib/cms/image-types";
import SkeletonImage from "@/components/skeleton-image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";

const inputStyle = "w-full min-w-0 rounded-lg border border-border bg-background px-3 py-2 text-base";
const imageTextFields = [
  { name: "alt_en", label: "English alt text", lang: "en" },
  { name: "alt_ne", label: "Nepali alt text", lang: "ne" },
  { name: "caption_en", label: "English caption", lang: "en" },
  { name: "caption_ne", label: "Nepali caption", lang: "ne" },
] as const;

type Draft = {
  id: string;
  file: File;
  preview: string;
  error?: string;
};

export default function UploadImage({
  onPublish,
  onUnauthorized,
}: {
  onPublish: (image: AdminImage) => void;
  onUnauthorized: () => void;
}) {
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [fileError, setFileError] = useState("");
  const [progress, setProgress] = useState<{ finished: number; total: number } | null>(null);
  const previews = useRef(new Set<string>());
  const pending = progress !== null;

  useEffect(() => {
    const urls = previews.current;
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
      urls.clear();
    };
  }, []);

  function selectFiles(files: FileList | null) {
    const selected = Array.from(files ?? []);
    const valid = selected.filter((file) => IMAGE_TYPES.includes(file.type) && file.size > 0 && file.size <= MAX_IMAGE_BYTES);
    const accepted = valid.map((file) => {
      const id = Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, "0")).join("");
      const preview = URL.createObjectURL(file);
      previews.current.add(preview);
      return { id, file, preview };
    });

    const skipped = selected.length - accepted.length;
    setFileError(skipped ? `Skipped ${skipped} ${skipped === 1 ? "file" : "files"}. Use JPG, PNG or WebP images up to 4 MB each.` : "");
    setDrafts((current) => [...current, ...accepted]);
  }

  function removeDraft(draft: Draft) {
    URL.revokeObjectURL(draft.preview);
    previews.current.delete(draft.preview);
    setDrafts((current) => current.filter(({ id }) => id !== draft.id));
  }

  async function publish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || !drafts.length) return;

    const fields = new FormData(event.currentTarget);
    const total = drafts.length;
    let published = 0;
    setProgress({ finished: 0, total });
    setDrafts((current) => current.map((draft) => ({ ...draft, error: undefined })));

    try {
      for (const [index, draft] of drafts.entries()) {
        const data = new FormData();
        data.set("image", draft.file);
        data.set("uploadId", draft.id);
        data.set("placement", fields.get("placement") ?? "");
        for (const { name } of imageTextFields) {
          data.set(name, fields.get(`${draft.id}-${name}`) ?? "");
        }

        try {
          const response = await fetch("/api/admin/images", { method: "POST", body: data });
          if (response.status === 401) return onUnauthorized();
          if (response.status === 413) throw new Error("Choose an image up to 4 MB.");
          const result = await response.json().catch(() => null);
          if (!response.ok || !result?.image) throw new Error(result?.error ?? "Couldn’t publish this photo.");
          onPublish(result.image);
          published += 1;
          removeDraft(draft);
        } catch (failure) {
          const message = failure instanceof TypeError
            ? "The connection was interrupted. Try publishing this photo again."
            : failure instanceof Error ? failure.message : "Couldn’t publish this photo.";
          setDrafts((current) => current.map((item) => item.id === draft.id ? { ...item, error: message } : item));
        } finally {
          setProgress({ finished: index + 1, total });
        }
      }

      if (published === total) {
        toast.success(total === 1 ? "Photo published." : `${total} photos published.`);
      } else {
        toast.error(published ? `${published} of ${total} photos published. Review the remaining photos to retry.` : "Review the photo errors and try again.");
      }
    } finally {
      setProgress(null);
    }
  }

  return (
    <section aria-labelledby="upload-title" className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
      <h2 id="upload-title" className="text-xl font-semibold">Upload photos</h2>
      <form method="post" action="/api/admin/images" encType="multipart/form-data" onSubmit={publish} className="mt-4">
        <fieldset disabled={pending} className="min-w-0 space-y-4">
          <div className="space-y-2">
            <label htmlFor="cms-image" className="block text-sm font-semibold">Choose photos</label>
            <input
              id="cms-image"
              type="file"
              multiple
              accept={IMAGE_TYPES.join(",")}
              aria-describedby="cms-file-help"
              onChange={(event) => {
                selectFiles(event.currentTarget.files);
                event.currentTarget.value = "";
              }}
              className={`${inputStyle} file:me-2 file:rounded file:border file:border-border file:bg-surface file:px-2 file:py-1 file:text-sm file:text-foreground`}
            />
            <p id="cms-file-help" className="text-sm text-muted">JPG, PNG or WebP, up to 4 MB each.</p>
            {fileError && <p role="alert" className="text-sm text-rose-700 dark:text-rose-300">{fileError}</p>}
          </div>

          <label className="block space-y-2 text-sm font-semibold">
            <span>Show in</span>
            <select name="placement" className={inputStyle}>
              {imagePlacements.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>

          {drafts.length > 0 && (
            <ul className="space-y-3">
              {drafts.map((draft) => (
                <li key={draft.id} className="space-y-3 rounded-xl border border-border p-3">
                  <div className="flex items-center gap-2">
                    <div className="relative size-12 shrink-0 overflow-hidden rounded-md bg-background">
                      <SkeletonImage src={draft.preview} alt="" fill sizes="48px" unoptimized className="object-cover" />
                    </div>
                    <p className="min-w-0 flex-1 truncate text-sm font-semibold" title={draft.file.name}>{draft.file.name}</p>
                    <button
                      type="button"
                      onClick={() => removeDraft(draft)}
                      aria-label={`Remove ${draft.file.name} from the upload`}
                      className="shop-text-link shrink-0 text-sm"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                    {imageTextFields.slice(0, 2).map(({ name, label, lang }) => (
                      <label key={name} className="block text-sm font-medium">
                        <span className="mb-1 block">{label}</span>
                        <input name={`${draft.id}-${name}`} required maxLength={160} lang={lang} className={inputStyle} />
                      </label>
                    ))}
                  </div>
                  <details className="text-sm">
                    <summary className="cursor-pointer text-muted">Add captions</summary>
                    <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                      {imageTextFields.slice(2).map(({ name, label, lang }) => (
                        <label key={name} className="block">
                          <span className="mb-1 block">{label}</span>
                          <input name={`${draft.id}-${name}`} maxLength={160} lang={lang} className={inputStyle} />
                        </label>
                      ))}
                    </div>
                  </details>
                  {draft.error && <p role="alert" className="text-sm text-rose-700 dark:text-rose-300">{draft.error}</p>}
                </li>
              ))}
            </ul>
          )}

          <button type="submit" disabled={!drafts.length || pending} className="shop-button w-full disabled:opacity-60">
            {pending ? "Publishing…" : drafts.length === 1 ? "Publish photo" : drafts.length ? `Publish ${drafts.length} photos` : "Publish photos"}
          </button>
        </fieldset>
        {progress && (
          <div className="mt-3 space-y-1">
            <label htmlFor="cms-upload-progress" role="status" className="block text-sm text-muted">
              {progress.finished} of {progress.total} photos processed
            </label>
            <progress id="cms-upload-progress" max={progress.total} value={progress.finished} className="block h-2 w-full accent-shop-accent" />
          </div>
        )}
      </form>
    </section>
  );
}
