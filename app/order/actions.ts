"use server";

import {
  DEFAULT_LOCALE,
  isLocale,
  translations,
} from "@/lib/i18n/translations";
import { isService, quoteText, validateQuote } from "@/lib/order-validation";

type QuoteResult =
  | {
      status: "error";
      message: string;
      fieldErrors: Record<string, string>;
    }
  | { status: "draft"; emailUrl: string };

const QUOTE_RECIPIENT = "pranilstha322@gmail.com";

export async function prepareQuote(formData: FormData): Promise<QuoteResult> {
  const rawLocale = quoteText(formData.get("locale"));
  const locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const copy = translations[locale].quoteAction;

  const service = quoteText(formData.get("service"));
  if (!isService(service)) {
    return {
      status: "error",
      message: copy.formError,
      fieldErrors: { service: copy.chooseServiceError },
    };
  }

  const values = Object.fromEntries(formData);
  const fieldErrors = validateQuote(values, translations[locale]);

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: copy.formError,
      fieldErrors,
    };
  }

  const details = Object.entries({
    ...copy.sharedFields,
    ...copy.fields[service],
  }).flatMap(([name, label]) => {
    const value = quoteText(
      values[name],
      name === "frameText" ? 120 : undefined,
    );
    return value ? [`${label}: ${value}`] : [];
  });
  const serviceLabel = copy.serviceLabels[service];
  const subject = encodeURIComponent(`${copy.subjectPrefix}: ${serviceLabel}`);
  const body = encodeURIComponent(
    [
      copy.greeting,
      "",
      copy.intro(serviceLabel),
      "",
      ...details,
      "",
      copy.closing,
    ].join("\r\n"),
  );

  return {
    status: "draft",
    emailUrl: `mailto:${QUOTE_RECIPIENT}?subject=${subject}&body=${body}`,
  };
}
