"use client";

import { useLanguage } from "@/components/i18n/use-language";
import ImagePicker from "@/components/image-picker";
import { useContext } from "react";
import { FieldErrorsContext } from "./fields";

type FrameFieldsProps = {
  photos: File[];
  onChange: (files: File[]) => void;
  disabled?: boolean;
};

export default function FrameFields({
  photos,
  onChange,
  disabled,
}: FrameFieldsProps) {
  const { t } = useLanguage();
  const copy = t.orderFlow;
  const error = useContext(FieldErrorsContext).photos;

  return (
    <ImagePicker
      value={photos}
      onChange={onChange}
      disabled={disabled}
      label={copy.photosLabel}
      optionalLabel={t.common.optional}
      dropLabel={copy.photosDropLabel}
      hint={copy.photosHint}
      removeLabel={copy.removePhoto}
      clearLabel={copy.removeAllPhotos}
      error={error}
    />
  );
}
