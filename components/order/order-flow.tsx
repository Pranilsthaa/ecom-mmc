"use client";

import { useLanguage } from "@/components/i18n/use-language";
import {
  isService,
  validateQuote,
  type OrderFields,
} from "@/lib/order-validation";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Toaster, toast } from "sonner";
import {
  ChoiceGroup,
  FieldErrorsContext,
  TextAreaField,
  TextField,
} from "./fields";
import FlowerFields from "./flower-form";
import FrameFields from "./frame-form";

const toastId = "order-quote";

export default function OrderFlow() {
  const { locale, t } = useLanguage();
  const type = useSearchParams().get("type");
  const selected = isService(type) ? type : null;
  const copy = t.orderFlow;
  const [photos, setPhotos] = useState<File[]>([]);
  const photosRef = useRef<File[]>([]);
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    resetField,
    reset,
    clearErrors,
    setError,
    formState: { errors, isSubmitting: pending },
  } = useForm<OrderFields>({
    defaultValues: { service: selected ?? "", arrival: "" },
    resolver: (fields) => {
      const values = { ...fields, service: selected ?? "" };
      const messages = validateQuote(
        values,
        t,
        selected === "frame" ? photosRef.current : [],
      );
      const errors = Object.fromEntries(
        Object.entries(messages).map(([name, message]) => [
          name,
          { type: "validate", message },
        ]),
      );
      return Object.keys(errors).length
        ? { values: {}, errors }
        : { values, errors: {} };
    },
  });
  const fieldErrors = Object.fromEntries(
    Object.entries(errors).map(([name, error]) => [name, error?.message ?? ""]),
  );

  function updatePhotos(next: File[]) {
    photosRef.current = next;
    setPhotos(next);
    clearErrors("photos" as keyof OrderFields);
  }

  async function submit(fields: OrderFields) {
    const { service } = fields;
    if (!isService(service)) return;
    const data = new FormData();
    data.set("locale", locale);
    data.set("service", service);
    data.set("whatsapp", fields.whatsapp);
    data.set("location", fields.location);
    data.set("eventDate", fields.eventDate);
    data.set("frameText", fields.frameText);
    if (service === "flowers") data.set("arrival", fields.arrival);
    if (service === "frame") {
      for (const photo of photosRef.current) data.append("images", photo);
    }

    try {
      const response = await fetch("/api/order", { method: "POST", body: data });
      const result = (await response.json().catch(() => null)) as {
        status?: string;
        message?: string;
        fieldErrors?: Record<string, string>;
      } | null;
      if (!response.ok || result?.status !== "sent") {
        for (const [name, message] of Object.entries(result?.fieldErrors ?? {})) {
          setError(name as keyof OrderFields, { type: "server", message });
        }
        toast.error(result?.message ?? t.wizard.sendError, { id: toastId });
        return;
      }
      toast.success(t.wizard.sentTitle, { id: toastId });
      reset({ service, arrival: "" });
      updatePhotos([]);
      setSent(true);
    } catch {
      toast.error(t.wizard.sendError, { id: toastId });
    }
  }

  function choose(service: string) {
    if (!isService(service) || service === selected) return;
    clearErrors();
    setSent(false);
    resetField("arrival");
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
        onChange={() => setSent(false)}
        onSubmit={(event) => {
          void handleSubmit(submit, () => {
            toast.error(t.quoteAction.formError, { id: toastId });
          })(event);
        }}
      >
        <ChoiceGroup
          name="service"
          registration={register("service")}
          legend={copy.groupAriaLabel}
          required
          value={selected ?? ""}
          onValueChange={choose}
          options={[
            { value: "frame", label: copy.frameTitle },
            { value: "flowers", label: copy.flowersTitle },
          ]}
        />

        {selected === "frame" && (
          <FrameFields
            photos={photos}
            onChange={updatePhotos}
            disabled={pending}
          />
        )}
        <fieldset
          hidden={selected !== "flowers"}
          disabled={selected !== "flowers"}
          className="min-w-0 space-y-6"
        >
          <legend className="sr-only">{copy.flowersTitle}</legend>
          <FlowerFields register={register} />
        </fieldset>

        {selected && (
          <div className="space-y-5 border-t border-border pt-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                {...register("whatsapp")}
                label={copy.whatsappLabel}
                type="tel"
                autoComplete="tel"
                maxLength={35}
                required
              />
              <TextField
                {...register("location")}
                label={copy.locationLabel}
                autoComplete="address-level2"
                maxLength={120}
                required
              />
            </div>
            <div className="max-w-xs">
              <TextField
                {...register("eventDate")}
                label={copy.eventDateLabel}
                type="date"
              />
            </div>
            <TextAreaField
              {...register("frameText")}
              label={copy.frameTextLabel}
              hint={copy.frameTextHint}
              maxLength={120}
              rows={2}
            />
          </div>
        )}

        <div className="space-y-3 border-t border-border pt-5">
          <button
            type="submit"
            disabled={pending || !selected}
            className="shop-button w-full sm:w-auto"
          >
            {pending ? t.wizard.sending : t.wizard.sendRequest}
          </button>
          <p className="text-sm leading-relaxed text-muted">
            {t.wizard.emailNote}
          </p>
        </div>

        {sent && (
          <div
            role="status"
            className="space-y-1 rounded-2xl border border-border bg-background p-4 sm:p-5"
          >
            <p className="font-semibold">{t.wizard.sentTitle}</p>
            <p className="text-sm text-muted">{t.wizard.sentBody}</p>
          </div>
        )}
      </form>
    </FieldErrorsContext>
  );
}
