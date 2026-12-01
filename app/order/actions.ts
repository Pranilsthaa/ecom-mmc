"use server";

import { DEFAULT_LOCALE, isLocale, translations } from "@/lib/i18n/translations";

export type Service = "frame" | "flowers";

export type OrderState =
  | { status: "idle" }
  | {
      status: "error";
      message: string;
      fieldErrors: Record<string, string>;
    }
  | { status: "draft"; emailUrl: string };

const QUOTE_RECIPIENT = "hello@memoryframe.com";
const MAX_FIELD_LENGTH = 2000;

function text(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim().slice(0, MAX_FIELD_LENGTH) : "";
}

export async function prepareQuote(
  _prev: OrderState,
  formData: FormData,
): Promise<OrderState> {
  const rawLocale = text(formData, "locale");
  const locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const copy = translations[locale].quoteAction;

  const service = text(formData, "service");
  if (service !== "frame" && service !== "flowers") {
    return {
      status: "error",
      message: copy.formError,
      fieldErrors: { service: copy.chooseServiceError },
    };
  }

  const fieldErrors: Record<string, string> = {};
  const required = { ...copy.sharedRequired, ...copy.required[service] };
  for (const [name, message] of Object.entries(required)) {
    if (!text(formData, name)) fieldErrors[name] = message;
  }

  const whatsapp = text(formData, "whatsapp").replace(/[०-९]/g, (digit) => String(digit.charCodeAt(0) - 0x0966));
  const digits = whatsapp.replace(/[^0-9]/g, "");
  if (whatsapp && (!/^\+?[0-9 .()-]+$/.test(whatsapp) || digits.length < 7 || digits.length > 15)) {
    fieldErrors.whatsapp = copy.phoneError;
  }

  const design = text(formData, "design");
  if (!translations[locale].orderFlow.designs[service].some((option) => option.value === design)) {
    fieldErrors.design = copy.sharedRequired.design;
  }
  if (service === "flowers") {
    const { occasions, arrivals } = translations[locale].flowerForm;
    const occasion = text(formData, "occasion");
    const arrival = text(formData, "arrival");
    if (!occasions.some((option) => option.value === occasion)) {
      fieldErrors.occasion = copy.required.flowers.occasion;
    }
    if (!arrivals.some((option) => option.value === arrival)) {
      fieldErrors.arrival = copy.required.flowers.arrival;
    }
  }

  if (service === "frame") {
    const quantity = Number(text(formData, "quantity"));
    if (text(formData, "quantity") && (!Number.isInteger(quantity) || quantity < 1 || quantity > 50)) {
      fieldErrors.quantity = copy.quantityRangeError;
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: copy.formError,
      fieldErrors,
    };
  }

  const details = Object.entries({ ...copy.sharedFields, ...copy.fields[service] }).flatMap(([name, label]) => {
    const value = formData.getAll(name)
      .filter((entry): entry is string => typeof entry === "string")
      .map((entry) => entry.trim().slice(0, name === "frameText" ? 120 : MAX_FIELD_LENGTH))
      .filter(Boolean)
      .join(", ");
    return value ? [`${label}: ${value}`] : [];
  });
  const serviceLabel = copy.serviceLabels[service];
  const subject = encodeURIComponent(`${copy.subjectPrefix}: ${serviceLabel}`);
  const body = encodeURIComponent([
    copy.greeting,
    "",
    copy.intro(serviceLabel),
    "",
    ...details,
    "",
    copy.closing,
  ].join("\r\n"));

  return { status: "draft", emailUrl: `mailto:${QUOTE_RECIPIENT}?subject=${subject}&body=${body}` };
}
