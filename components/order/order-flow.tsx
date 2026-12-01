"use client";

import { prepareQuote } from "@/app/order/actions";
import { useLanguage } from "@/components/i18n/use-language";
import { isService, validateQuote, type OrderFields } from "@/lib/order-validation";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Toaster, toast } from "sonner";
import { ChoiceGroup, FieldErrorsContext, TextAreaField, TextField } from "./fields";
import FlowerFields from "./flower-form";
import FrameFields from "./frame-form";
import { downloadPhotoDraft, isValidPhoto } from "./photo-draft";

const quoteToastId = "order-quote";

export default function OrderFlow() {
  const { locale, t } = useLanguage();
  const type = useSearchParams().get("type");
  const selected = isService(type) ? type : null;
  const copy = t.orderFlow;
  const formVersion = useRef(0);
  const [draft, setDraft] = useState<{ emailUrl: string; photo?: File } | null>(null);
  const {
    register, control, handleSubmit, resetField, clearErrors, setFocus, setError,
    formState: { errors, isSubmitting: pending },
  } = useForm<OrderFields>({
    defaultValues: {
      service: selected ?? "",
      design: "",
      frameSize: "8 × 10 in",
      finish: "Natural Oak",
      quantity: "1",
    },
    resolver: (fields) => {
      const values = { ...fields, service: selected ?? "" };
      const messages = validateQuote(values, t);
      const photo = values.photo?.[0];
      if (selected === "frame" && photo && !isValidPhoto(photo)) {
        messages.photo = copy.photoError;
      }
      const errors = Object.fromEntries(
        Object.entries(messages).map(([name, message]) => [name, { type: "validate", message }]),
      );
      return Object.keys(errors).length ? { values: {}, errors } : { values, errors: {} };
    },
  });
  const photoSelected = Boolean(useWatch({ control, name: "photo" })?.length);
  const fieldErrors = Object.fromEntries(
    Object.entries(errors).map(([name, error]) => [name, error?.message ?? ""]),
  );

  function clearDraft() {
    formVersion.current += 1;
    if (draft) toast.dismiss(quoteToastId);
    setDraft(null);
  }

  async function submit(fields: OrderFields) {
    const { service } = fields;
    if (!isService(service)) return;
    const version = formVersion.current;
    const data = new FormData();
    data.set("locale", locale);
    data.set("service", service);
    const labels = { ...t.quoteAction.sharedFields, ...t.quoteAction.fields[service] };
    for (const name of Object.keys(labels) as (keyof OrderFields)[]) {
      const value = fields[name];
      if (typeof value === "string") data.set(name, value);
    }

    try {
      const result = await prepareQuote(data);
      if (version !== formVersion.current) return;
      if (result.status === "error") {
        for (const [name, message] of Object.entries(result.fieldErrors)) {
          setError(name as keyof OrderFields, { type: "server", message });
        }
        toast.error(result.message, { id: quoteToastId });
        return;
      }

      const photo = service === "frame" ? fields.photo?.[0] : undefined;
      setDraft({ emailUrl: result.emailUrl, photo });
      toast.success(t.wizard.draftReadyTitle, { id: quoteToastId });
    } catch {
      if (version === formVersion.current) {
        toast.error(t.wizard.prepareError, { id: quoteToastId });
      }
    }
  }

  function choose(service: string) {
    if (!isService(service) || service === selected) return;
    resetField("design");
    clearErrors();
    const url = new URL(window.location.href);
    url.searchParams.set("type", service);
    window.history.replaceState(null, "", url);
  }

  return (
    <FieldErrorsContext value={fieldErrors}>
      <Toaster
        position="bottom-center"
        containerAriaLabel={t.wizard.notifications}
        toastOptions={{
          style: {
            background: "var(--surface)",
            color: "var(--foreground)",
            borderColor: "var(--border)",
            pointerEvents: "none",
          },
        }}
      />
      <form
        id="order-form"
        aria-label={t.orderPage.heading}
        aria-busy={pending}
        className="space-y-7 rounded-3xl border border-border bg-surface p-5 sm:p-8"
        noValidate
        onChange={clearDraft}
        onSubmit={(event) => {
          void handleSubmit(submit, () => {
            toast.error(t.quoteAction.formError, { id: quoteToastId });
          })(event);
        }}
      >
        <ChoiceGroup
          name="service"
          registration={register("service")}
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
            registration={register("design")}
            legend={copy.designLabel}
            hint={copy.designHint}
            required
            options={copy.designs[selected]}
          />
        )}

        <fieldset hidden={selected !== "frame"} disabled={selected !== "frame"} className="min-w-0 space-y-6">
          <legend className="sr-only">{t.orderFlow.frameTitle}</legend>
          <FrameFields
            register={register}
            photoSelected={photoSelected}
            onPhotoRemove={() => {
              resetField("photo");
              clearDraft();
              setFocus("photo");
            }}
          />
        </fieldset>
        <fieldset hidden={selected !== "flowers"} disabled={selected !== "flowers"} className="min-w-0 space-y-6">
          <legend className="sr-only">{t.orderFlow.flowersTitle}</legend>
          <FlowerFields register={register} />
        </fieldset>

        {selected && (
          <div className="space-y-5 border-t border-border pt-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField {...register("whatsapp")} label={copy.whatsappLabel} type="tel" autoComplete="tel" maxLength={35} required />
              <TextField {...register("location")} label={copy.locationLabel} autoComplete="address-level2" maxLength={120} required />
            </div>
            <div className="max-w-xs">
              <TextField {...register("eventDate")} label={copy.eventDateLabel} type="date" />
            </div>
            <TextAreaField {...register("frameText")} label={copy.frameTextLabel} hint={copy.frameTextHint} maxLength={120} rows={2} />
          </div>
        )}

        <div className="space-y-3 border-t border-border pt-5">
          <button type="submit" disabled={pending} className="shop-button w-full sm:w-auto">
            {pending ? t.wizard.preparing : t.wizard.prepareQuoteEmail}
          </button>
          <p className="text-sm leading-relaxed text-muted">{t.wizard.emailNote}</p>
        </div>

        {draft && (
          <div className="space-y-3 rounded-2xl border border-border bg-background p-4 sm:p-5">
            <p className="font-semibold">{t.wizard.draftReadyTitle}</p>
            <p className="text-sm text-muted">
              {draft.photo ? t.wizard.photoDraftHelp : t.wizard.draftReadyBody}
            </p>
            {draft.photo && (
              <button
                type="button"
                className="shop-button w-full sm:w-auto"
                onClick={() => {
                  if (!draft.photo) return;
                  void downloadPhotoDraft(draft.emailUrl, draft.photo).catch(() => {
                    toast.error(t.wizard.photoDraftError, { id: quoteToastId });
                  });
                }}
              >
                {t.wizard.downloadPhotoDraft}
              </button>
            )}
            <div>
              <a href={draft.emailUrl} className="shop-text-link font-semibold">{t.wizard.openEmailDraft}</a>
            </div>
          </div>
        )}
      </form>
    </FieldErrorsContext>
  );
}
