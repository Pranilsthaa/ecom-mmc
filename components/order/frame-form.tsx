"use client";

import { useLanguage } from "@/components/i18n/use-language";
import { useRef, useState } from "react";
import { ChoiceGroup, TextField } from "./fields";
import { photoExtensions } from "./photo-draft";

export default function FrameFields({ onPhotoRemove }: { onPhotoRemove: () => void }) {
  const { t } = useLanguage();
  const f = t.frameForm;
  const photoInput = useRef<HTMLInputElement>(null);
  const [photoSelected, setPhotoSelected] = useState(false);

  return (
    <>
      <div className="space-y-1">
        <TextField
          ref={photoInput}
          name="photo"
          type="file"
          label={t.orderFlow.photoLabel}
          hint={t.orderFlow.photoHint}
          accept={Object.keys(photoExtensions).join(",")}
          className="file:me-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-surface file:px-3 file:py-1 file:text-sm file:font-semibold file:text-foreground"
          onChange={(event) => {
            const input = event.currentTarget;
            const photo = input.files?.[0];
            const valid = !photo || (
              Object.hasOwn(photoExtensions, photo.type) &&
              photo.size > 0 &&
              photo.size <= 5 * 1024 * 1024
            );
            input.setCustomValidity(valid ? "" : t.orderFlow.photoError);
            setPhotoSelected(Boolean(photo));
            if (!valid) input.reportValidity();
          }}
        />
        {photoSelected && (
          <button
            type="button"
            className="shop-text-link min-h-11 text-sm font-semibold"
            onClick={() => {
              const input = photoInput.current;
              if (!input) return;
              input.value = "";
              input.setCustomValidity("");
              setPhotoSelected(false);
              onPhotoRemove();
              input.focus();
            }}
          >
            {t.orderFlow.removePhoto}
          </button>
        )}
      </div>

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
        options={f.finishes}
      />
      <div className="max-w-36">
        <TextField name="quantity" label={f.quantityLabel} type="number" min={1} max={50} defaultValue={1} required />
      </div>
    </>
  );
}
