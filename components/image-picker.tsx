"use client";

import {
  ACCEPTED_IMAGE_TYPES,
  MAX_IMAGES,
  MAX_IMAGE_MB,
  formatSize,
} from "@/lib/image-upload";
import { useEffect, useId, useRef, useState, type DragEvent } from "react";

type ImagePickerProps = {
  value: File[];
  onChange: (files: File[]) => void;
  maxSizeMB?: number;
  maxFiles?: number;
  /** Allowed MIME types. */
  accept?: string[];
  disabled?: boolean;
  label: string;
  /** Shown next to the label, e.g. "Optional". */
  optionalLabel?: string;
  hint?: string;
  dropLabel: string;
  removeLabel: string;
  clearLabel: string;
  /** External error, e.g. from the server. */
  error?: string;
};

type Rejection = { file: File; reason: string };

const fileKey = (file: File) => `${file.name}-${file.size}-${file.lastModified}`;

function Thumb({
  file,
  removeLabel,
  disabled,
  onRemove,
}: {
  file: File;
  removeLabel: string;
  disabled?: boolean;
  onRemove: () => void;
}) {
  const img = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const element = img.current;
    if (!element) return;
    // Blob URL (not base64); revoked when the file is removed or on unmount.
    const objectUrl = URL.createObjectURL(file);
    element.src = objectUrl;
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  return (
    <li className="min-w-0 space-y-1">
      <div className="relative aspect-square overflow-hidden rounded-lg border border-border bg-background">
        {/* Blob URLs can't use next/image optimization. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={img} alt={file.name} className="size-full object-cover" />
        <button
          type="button"
          disabled={disabled}
          onClick={onRemove}
          aria-label={`${removeLabel} ${file.name}`}
          className="absolute end-1 top-1 grid size-7 place-items-center rounded-full bg-black/65 text-base leading-none text-white hover:bg-black disabled:opacity-50"
        >
          ×
        </button>
      </div>
      <p className="truncate text-xs text-foreground" title={file.name}>
        {file.name}
      </p>
      <p className="text-xs text-muted">{formatSize(file.size)}</p>
    </li>
  );
}

export default function ImagePicker({
  value,
  onChange,
  maxSizeMB = MAX_IMAGE_MB,
  maxFiles = MAX_IMAGES,
  accept = ACCEPTED_IMAGE_TYPES,
  disabled,
  label,
  optionalLabel,
  hint,
  dropLabel,
  removeLabel,
  clearLabel,
  error,
}: ImagePickerProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [rejections, setRejections] = useState<Rejection[]>([]);
  const [dragging, setDragging] = useState(false);
  const maxBytes = maxSizeMB * 1024 * 1024;

  function addFiles(incoming: File[]) {
    const accepted: File[] = [];
    const rejected: Rejection[] = [];
    const seen = new Set(value.map(fileKey));

    for (const file of incoming) {
      if (!accept.includes(file.type)) {
        rejected.push({
          file,
          reason: `${file.name} isn't a supported image (JPG, PNG, WebP or GIF).`,
        });
      } else if (file.size > maxBytes) {
        rejected.push({
          file,
          reason: `${file.name} is ${formatSize(file.size)}. Max is ${maxSizeMB} MB.`,
        });
      } else if (seen.has(fileKey(file))) {
        rejected.push({ file, reason: `${file.name} is already added.` });
      } else if (value.length + accepted.length >= maxFiles) {
        rejected.push({
          file,
          reason: `${file.name} was skipped. You can add up to ${maxFiles} images.`,
        });
      } else {
        seen.add(fileKey(file));
        accepted.push(file);
      }
    }

    setRejections(rejected);
    if (accepted.length) onChange([...value, ...accepted]);
  }

  function onDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setDragging(false);
    if (!disabled) addFiles(Array.from(event.dataTransfer.files));
  }

  const messages = [
    ...rejections.map((item) => item.reason),
    ...(error ? [error] : []),
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between gap-2 text-sm font-semibold text-foreground">
        <span id={`${id}-label`}>{label}</span>
        {optionalLabel && (
          <span className="text-xs font-normal text-muted">{optionalLabel}</span>
        )}
      </div>

      <label
        onDragOver={(event) => {
          event.preventDefault();
          if (!disabled) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={`flex min-h-28 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed px-4 py-6 text-center has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-[var(--shop-focus)] ${
          dragging ? "border-shop-link bg-surface" : "border-muted/50 bg-background"
        } ${disabled ? "cursor-not-allowed opacity-60" : "hover:border-shop-link"}`}
      >
        <input
          ref={input}
          type="file"
          multiple
          accept="image/*"
          disabled={disabled}
          aria-labelledby={`${id}-label`}
          aria-describedby={`${id}-hint ${id}-errors`}
          className="sr-only"
          onChange={(event) => {
            addFiles(Array.from(event.currentTarget.files ?? []));
            // Lets the same file be picked again after removal.
            event.currentTarget.value = "";
          }}
        />
        <span className="text-sm font-semibold text-foreground">{dropLabel}</span>
        {hint && (
          <span id={`${id}-hint`} className="text-sm text-muted">
            {hint}
          </span>
        )}
      </label>

      <div id={`${id}-errors`} aria-live="polite" className="space-y-1">
        {messages.map((message) => (
          <p
            key={message}
            className="text-sm font-semibold text-rose-600 dark:text-rose-400"
          >
            {message}
          </p>
        ))}
      </div>

      {value.length > 0 && (
        <>
          <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4">
            {value.map((file, index) => (
              <Thumb
                key={`${fileKey(file)}-${index}`}
                file={file}
                removeLabel={removeLabel}
                disabled={disabled}
                onRemove={() => {
                  setRejections([]);
                  onChange(value.filter((_, i) => i !== index));
                }}
              />
            ))}
          </ul>
          <div className="flex items-center justify-between gap-3 text-sm text-muted">
            <span>
              {value.length} / {maxFiles}
            </span>
            <button
              type="button"
              disabled={disabled}
              className="shop-text-link min-h-11 font-semibold"
              onClick={() => {
                setRejections([]);
                onChange([]);
                input.current?.focus();
              }}
            >
              {clearLabel}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
