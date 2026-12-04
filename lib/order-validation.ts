import type { Translations } from "@/lib/i18n/translations";
import {
  MAX_IMAGES,
  isAcceptedImage,
} from "@/lib/image-upload";

export type Service = "frame" | "flowers";

export type OrderFields = {
  service: string;
  whatsapp: string;
  location: string;
  eventDate: string;
  frameText: string;
  arrival: string;
};

type PhotoLike = { type: string; size: number };

export function arePhotosValid(photos: PhotoLike[]) {
  return (
    photos.length <= MAX_IMAGES &&
    photos.every((photo) => isAcceptedImage(photo))
  );
}

export function isService(value: unknown): value is Service {
  return value === "frame" || value === "flowers";
}

export function quoteText(value: unknown, maxLength = 2000) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export function validateQuote(
  values: Record<string, unknown>,
  t: Translations,
  photos: PhotoLike[] = [],
) {
  const copy = t.quoteAction;
  const service = values.service;
  if (!isService(service)) return { service: copy.chooseServiceError };

  const fieldErrors: Record<string, string> = {};
  for (const [name, message] of Object.entries(copy.sharedRequired)) {
    if (!quoteText(values[name])) fieldErrors[name] = message;
  }

  const whatsapp = quoteText(values.whatsapp).replace(/[०-९]/g, (digit) =>
    String(digit.charCodeAt(0) - 0x0966),
  );
  const digits = whatsapp.replace(/[^0-9]/g, "");
  if (
    whatsapp &&
    (!/^\+?[0-9 .()-]+$/.test(whatsapp) ||
      digits.length < 7 ||
      digits.length > 15)
  ) {
    fieldErrors.whatsapp = copy.phoneError;
  }

  if (service === "flowers") {
    const arrival = quoteText(values.arrival);
    if (!t.orderFlow.arrivals.some((option) => option.value === arrival)) {
      fieldErrors.arrival = copy.required.flowers.arrival;
    }
  }

  if (service === "frame" && photos.length > 0 && !arePhotosValid(photos)) {
    fieldErrors.photos = t.orderFlow.photosError;
  }

  return fieldErrors;
}
