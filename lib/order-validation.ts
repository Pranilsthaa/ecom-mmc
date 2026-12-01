import type { Translations } from "@/lib/i18n/translations";

export type Service = "frame" | "flowers";

export type OrderFields = {
  service: string;
  design: string;
  whatsapp: string;
  location: string;
  eventDate: string;
  frameText: string;
  frameSize: string;
  finish: string;
  quantity: string;
  occasion: string;
  arrival: string;
  photo?: FileList;
};

export function isService(value: unknown): value is Service {
  return value === "frame" || value === "flowers";
}

export function quoteText(value: unknown, maxLength = 2000) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export function validateQuote(values: Record<string, unknown>, t: Translations) {
  const copy = t.quoteAction;
  const service = values.service;
  if (!isService(service)) return { service: copy.chooseServiceError };

  const fieldErrors: Record<string, string> = {};
  const required = { ...copy.sharedRequired, ...copy.required[service] };
  for (const [name, message] of Object.entries(required)) {
    if (!quoteText(values[name])) fieldErrors[name] = message;
  }

  const whatsapp = quoteText(values.whatsapp).replace(/[०-९]/g, (digit) => String(digit.charCodeAt(0) - 0x0966));
  const digits = whatsapp.replace(/[^0-9]/g, "");
  if (whatsapp && (!/^\+?[0-9 .()-]+$/.test(whatsapp) || digits.length < 7 || digits.length > 15)) {
    fieldErrors.whatsapp = copy.phoneError;
  }

  const design = quoteText(values.design);
  if (!t.orderFlow.designs[service].some((option) => option.value === design)) {
    fieldErrors.design = copy.sharedRequired.design;
  }
  if (service === "flowers") {
    const { occasions, arrivals } = t.flowerForm;
    const occasion = quoteText(values.occasion);
    const arrival = quoteText(values.arrival);
    if (!occasions.some((option) => option.value === occasion)) {
      fieldErrors.occasion = copy.required.flowers.occasion;
    }
    if (!arrivals.some((option) => option.value === arrival)) {
      fieldErrors.arrival = copy.required.flowers.arrival;
    }
  }

  if (service === "frame") {
    const quantity = Number(quoteText(values.quantity));
    if (quoteText(values.quantity) && (!Number.isInteger(quantity) || quantity < 1 || quantity > 50)) {
      fieldErrors.quantity = copy.quantityRangeError;
    }
  }

  return fieldErrors;
}
