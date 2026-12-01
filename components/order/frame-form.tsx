"use client";

import { useLanguage } from "@/components/i18n/use-language";
import type { OrderFields } from "@/lib/order-validation";
import type { UseFormRegister } from "react-hook-form";
import { ChoiceGroup, TextField } from "./fields";
import { photoExtensions } from "./photo-draft";

type FrameFieldsProps = {
  register: UseFormRegister<OrderFields>;
  photoSelected: boolean;
  onPhotoRemove: () => void;
};

export default function FrameFields({ register, photoSelected, onPhotoRemove }: FrameFieldsProps) {
  const { t } = useLanguage();
  const f = t.frameForm;

  return (
    <>
      <div className="space-y-1">
        <TextField
          {...register("photo")}
          type="file"
          label={t.orderFlow.photoLabel}
          hint={t.orderFlow.photoHint}
          accept={Object.keys(photoExtensions).join(",")}
          className="file:me-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-surface file:px-3 file:py-1 file:text-sm file:font-semibold file:text-foreground"
        />
        {photoSelected && (
          <button
            type="button"
            className="shop-text-link min-h-11 text-sm font-semibold"
            onClick={onPhotoRemove}
          >
            {t.orderFlow.removePhoto}
          </button>
        )}
      </div>

      <ChoiceGroup
        name="frameSize"
        registration={register("frameSize")}
        legend={f.frameSizeLegend}
        required
        columns={4}
        defaultValue="8 × 10 in"
        options={f.sizes}
      />
      <ChoiceGroup
        name="finish"
        registration={register("finish")}
        legend={f.finishLegend}
        required
        defaultValue="Natural Oak"
        options={f.finishes}
      />
      <div className="max-w-36">
        <TextField {...register("quantity")} label={f.quantityLabel} type="number" min={1} max={50} defaultValue={1} required />
      </div>
    </>
  );
}
