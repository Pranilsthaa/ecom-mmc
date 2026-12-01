"use client";

import { useLanguage } from "@/components/i18n/use-language";
import { Frame, Gift, ImagePlus, Info, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ChoiceGroup, TextAreaField, TextField, Tip } from "./fields";
import OrderWizard from "./order-wizard";

const MAX_PHOTOS = 10;

const FINISH_SWATCHES = [
  "linear-gradient(135deg,#e6c79c,#c9a06b)",
  "linear-gradient(135deg,#7a4e2d,#4e2f1a)",
  "linear-gradient(135deg,#3a3a3a,#111)",
  "linear-gradient(135deg,#f5f1ea,#ddd5c8)",
];

type Photo = { id: string; file: File; url: string };

function PhotoUploader() {
  const { t } = useLanguage();
  const f = t.frameForm;
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const photosRef = useRef(photos);
  useEffect(() => {
    photosRef.current = photos;
  }, [photos]);

  // Free the preview URLs when the form goes away.
  useEffect(() => () => photosRef.current.forEach((p) => URL.revokeObjectURL(p.url)), []);

  function addFiles(files: FileList | null) {
    if (!files) return;
    const images = [...files].filter((f) => f.type.startsWith("image/"));
    setPhotos((prev) =>
      [
        ...prev,
        ...images.map((file) => ({ id: crypto.randomUUID(), file, url: URL.createObjectURL(file) })),
      ].slice(0, MAX_PHOTOS),
    );
  }

  function remove(id: string) {
    setPhotos((prev) => {
      const photo = prev.find((p) => p.id === id);
      if (photo) URL.revokeObjectURL(photo.url);
      return prev.filter((p) => p.id !== id);
    });
  }

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold">{f.uploadTitle}</p>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          addFiles(e.dataTransfer.files);
        }}
        className={`flex w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-colors ${
          dragging
            ? "border-rose-500 bg-rose-50 dark:bg-rose-500/10"
            : "border-border bg-background/60 hover:border-rose-300 hover:bg-rose-50/40 dark:hover:bg-rose-500/5"
        }`}
      >
        <span className="flex size-14 items-center justify-center rounded-2xl bg-linear-to-br from-rose-500 to-orange-500 text-white shadow-md">
          <ImagePlus className="size-7" aria-hidden="true" />
        </span>
        <span className="font-semibold">
          {f.dragPrefix}<span className="text-rose-600 underline underline-offset-4 dark:text-rose-400">{f.browse}</span>
        </span>
        <span className="text-sm text-muted">{f.uploadHint(MAX_PHOTOS)}</span>
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="sr-only"
        tabIndex={-1}
        aria-label={f.uploadAriaLabel}
        onChange={(e) => {
          addFiles(e.currentTarget.files);
          e.currentTarget.value = "";
        }}
      />

      {photos.length > 0 && (
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5">
          {photos.map((photo) => (
            <li key={photo.id} className="group relative aspect-square overflow-hidden rounded-xl border border-border bg-background">
              {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview */}
              <img src={photo.url} alt={photo.file.name} className="size-full object-cover" />
              <button
                type="button"
                onClick={() => remove(photo.id)}
                aria-label={f.removePhoto(photo.file.name)}
                className="absolute right-1.5 top-1.5 flex size-7 items-center justify-center rounded-full bg-black/60 text-white opacity-100 transition-opacity hover:bg-black/80 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Photo files are not sent yet (no storage hooked up); we pass their names so the order is complete. */}
      <input type="hidden" name="photos" data-label={f.photosLabel} value={photos.map((p) => p.file.name).join(", ")} />
      <p className="text-sm text-muted" aria-live="polite">
        {photos.length > 0 ? f.photosReady(photos.length) : f.photosAttachHint}
      </p>
    </div>
  );
}

function GiftOptions() {
  const { t } = useLanguage();
  const f = t.frameForm;
  const [isGift, setIsGift] = useState(false);
  return (
    <div className="space-y-4">
      <ChoiceGroup
        name="gift"
        legend={f.giftLegend}
        type="checkbox"
        options={[
          {
            value: "Gift wrap + hide prices",
            label: f.giftWrapLabel,
            description: f.giftWrapDesc,
            icon: Gift,
          },
        ]}
        onValueChange={(_, checked) => setIsGift(checked)}
      />
      {isGift && (
        <TextAreaField
          name="giftMessage"
          label={f.giftMessageLabel}
          placeholder={f.giftMessagePlaceholder}
          maxLength={250}
        />
      )}
    </div>
  );
}

export default function FrameForm() {
  const { t } = useLanguage();
  const f = t.frameForm;

  return (
    <OrderWizard
      service="frame"
      serviceLabel={f.serviceLabel}
      icon={Frame}
      steps={[
        {
          title: f.stepPhotosTitle,
          description: f.stepPhotosDesc,
          content: (
            <>
              <PhotoUploader />
              <TextAreaField
                name="photoStory"
                label={f.photoStoryLabel}
                hint={f.photoStoryHint}
                placeholder={f.photoStoryPlaceholder}
              />
            </>
          ),
        },
        {
          title: f.stepDesignTitle,
          description: f.stepDesignDesc,
          content: (
            <>
              <ChoiceGroup
                name="frameSize"
                legend={f.frameSizeLegend}
                required
                columns={4}
                defaultValue="8 × 10 in"
                options={f.sizes}
              />
              <ChoiceGroup
                name="finish"
                legend={f.finishLegend}
                required
                defaultValue="Natural Oak"
                options={f.finishes.map((finish, index) => ({
                  ...finish,
                  swatch: FINISH_SWATCHES[index],
                }))}
              />
              <ChoiceGroup
                name="mat"
                legend={f.matLegend}
                hint={f.matHint}
                columns={4}
                defaultValue="White mat"
                options={f.mats}
              />
              <ChoiceGroup
                name="glass"
                legend={f.glassLegend}
                defaultValue="Standard glass"
                options={f.glassOptions.map((option, index) => ({
                  ...option,
                  icon: index === 1 ? Sun : undefined,
                }))}
              />
              <div className="grid gap-5 sm:grid-cols-[10rem_1fr]">
                <TextField name="quantity" label={f.quantityLabel} type="number" min={1} max={50} defaultValue={1} inputMode="numeric" required />
                <TextField
                  name="engraving"
                  label={f.engravingLabel}
                  maxLength={40}
                  placeholder={f.engravingPlaceholder}
                  hint={f.engravingHint}
                />
              </div>
              <GiftOptions />
              <Tip icon={Info}>{f.notSureTip}</Tip>
            </>
          ),
        },
      ]}
    />
  );
}
