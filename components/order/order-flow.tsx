"use client";

import { prepareQuote, type OrderState, type Service } from "@/app/order/actions";
import { useLanguage } from "@/components/i18n/use-language";
import { useSearchParams } from "next/navigation";
import { startTransition, useActionState, useState } from "react";
import { ChoiceGroup, FieldErrorsContext, TextAreaField, TextField } from "./fields";
import FlowerFields from "./flower-form";
import FrameFields from "./frame-form";
import { downloadPhotoDraft } from "./photo-draft";

const initialState: OrderState = { status: "idle" };

function isService(value: string | null): value is Service {
  return value === "frame" || value === "flowers";
}

export default function OrderFlow() {
  const { locale, t } = useLanguage();
  const searchParams = useSearchParams();
  const type = searchParams.get("type");
  const selected = isService(type) ? type : null;
  const [state, prepare, pending] = useActionState(prepareQuote, initialState);
  const [showResult, setShowResult] = useState(false);
  const [draftPhoto, setDraftPhoto] = useState<File | null>(null);
  const [photoDraftError, setPhotoDraftError] = useState(false);
  const copy = t.orderFlow;
  const result = showResult && !pending ? state : initialState;
  const fieldErrors = result.status === "error" ? result.fieldErrors : {};

  function choose(service: string) {
    if (!isService(service)) return;
    const url = new URL(window.location.href);
    url.searchParams.set("type", service);
    window.history.replaceState(null, "", url);
  }

  return (
    <FieldErrorsContext value={fieldErrors}>
      <form
        id="order-form"
        aria-label={t.orderPage.heading}
        aria-busy={pending}
        className="space-y-7 rounded-3xl border border-border bg-surface p-5 sm:p-8"
        onChange={() => setShowResult(false)}
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const photo = data.get("photo");
          setDraftPhoto(photo instanceof File && photo.size > 0 ? photo : null);
          data.delete("photo");
          setPhotoDraftError(false);
          setShowResult(true);
          startTransition(() => prepare(data));
        }}
      >
        <input type="hidden" name="locale" value={locale} />
        <ChoiceGroup
          name="service"
          legend={t.orderFlow.groupAriaLabel}
          required
          value={selected ?? ""}
          onValueChange={choose}
          options={[
            { value: "frame", label: t.orderFlow.frameTitle },
            { value: "flowers", label: t.orderFlow.flowersTitle },
          ]}
        />

        {selected && (
          <ChoiceGroup
            key={selected}
            name="design"
            legend={copy.designLabel}
            hint={copy.designHint}
            required
            options={copy.designs[selected]}
          />
        )}

        <fieldset hidden={selected !== "frame"} disabled={selected !== "frame"} className="min-w-0 space-y-6">
          <legend className="sr-only">{t.orderFlow.frameTitle}</legend>
          <FrameFields onPhotoRemove={() => setShowResult(false)} />
        </fieldset>
        <fieldset hidden={selected !== "flowers"} disabled={selected !== "flowers"} className="min-w-0 space-y-6">
          <legend className="sr-only">{t.orderFlow.flowersTitle}</legend>
          <FlowerFields />
        </fieldset>

        {selected && (
          <div className="space-y-5 border-t border-border pt-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField name="whatsapp" label={copy.whatsappLabel} type="tel" autoComplete="tel" maxLength={35} required />
              <TextField name="location" label={copy.locationLabel} autoComplete="address-level2" maxLength={120} required />
            </div>
            <div className="max-w-xs">
              <TextField name="eventDate" label={copy.eventDateLabel} type="date" />
            </div>
            <TextAreaField name="frameText" label={copy.frameTextLabel} hint={copy.frameTextHint} maxLength={120} rows={2} />
          </div>
        )}

        <div className="space-y-3 border-t border-border pt-5">
          <button type="submit" disabled={pending} className="shop-button w-full sm:w-auto">
            {pending ? t.wizard.preparing : t.wizard.prepareQuoteEmail}
          </button>
          <p className="text-sm leading-relaxed text-muted">{t.wizard.emailNote}</p>
        </div>

        {result.status === "error" && (
          <p role="alert" className="text-sm font-semibold text-rose-700 dark:text-rose-300">
            {result.message}
          </p>
        )}
        {result.status === "draft" && (
          <div className="space-y-3 rounded-2xl border border-border bg-background p-4 sm:p-5">
            <p role="status" className="font-semibold">{t.wizard.draftReadyTitle}</p>
            <p className="text-sm text-muted">
              {draftPhoto ? t.wizard.photoDraftHelp : t.wizard.draftReadyBody}
            </p>
            {draftPhoto && (
              <button
                type="button"
                className="shop-button w-full sm:w-auto"
                onClick={() => {
                  setPhotoDraftError(false);
                  void downloadPhotoDraft(result.emailUrl, draftPhoto).catch(() => setPhotoDraftError(true));
                }}
              >
                {t.wizard.downloadPhotoDraft}
              </button>
            )}
            {photoDraftError && (
              <p role="alert" className="text-sm text-rose-700 dark:text-rose-300">{t.wizard.photoDraftError}</p>
            )}
            <div>
              <a href={result.emailUrl} className="shop-text-link font-semibold">{t.wizard.openEmailDraft}</a>
            </div>
          </div>
        )}
      </form>
    </FieldErrorsContext>
  );
}
