"use client";

import { useLanguage } from "@/components/i18n/use-language";
import type { LucideIcon } from "lucide-react";
import SkeletonImage from "@/components/skeleton-image";
import type { UseFormRegisterReturn } from "react-hook-form";
import { createContext, useContext, useId, type ComponentPropsWithRef, type ReactNode } from "react";

/** Validation messages keyed by input name. */
export const FieldErrorsContext = createContext<Record<string, string>>({});

function useFieldError(name: string) {
  return useContext(FieldErrorsContext)[name];
}

const inputClass =
  "block w-full min-w-0 rounded-lg border border-muted/50 bg-background px-3 py-2.5 text-base text-foreground aria-[invalid=true]:border-rose-600 dark:aria-[invalid=true]:border-rose-400";

type FieldShellProps = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
};

function FieldShell({ id, label, hint, error, optional, children }: FieldShellProps) {
  const { t } = useLanguage();
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="flex items-baseline justify-between gap-2 text-sm font-semibold text-foreground">
        <span>{label}</span>
        {optional && <span className="text-xs font-normal text-muted">{t.common.optional}</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-sm text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-sm font-semibold text-rose-600 dark:text-rose-400">
          {error}
        </p>
      )}
    </div>
  );
}

type TextFieldProps = Omit<ComponentPropsWithRef<"input">, "name"> & {
  name: string;
  label: string;
  hint?: string;
};

export function TextField({ name, label, hint, required, className, ...rest }: TextFieldProps) {
  const id = useId();
  const error = useFieldError(name);
  return (
    <FieldShell id={id} label={label} hint={hint} error={error} optional={!required}>
      <input
        id={id}
        name={name}
        required={required}
        data-label={label}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={`${inputClass} ${className ?? ""}`}
        {...rest}
      />
    </FieldShell>
  );
}

type TextAreaFieldProps = Omit<ComponentPropsWithRef<"textarea">, "name"> & {
  name: string;
  label: string;
  hint?: string;
};

export function TextAreaField({ name, label, hint, required, ...rest }: TextAreaFieldProps) {
  const id = useId();
  const error = useFieldError(name);
  return (
    <FieldShell id={id} label={label} hint={hint} error={error} optional={!required}>
      <textarea
        id={id}
        name={name}
        required={required}
        rows={3}
        data-label={label}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={`${inputClass} resize-y`}
        {...rest}
      />
    </FieldShell>
  );
}

export type ChoiceOption = {
  value: string;
  label: string;
  description?: string;
  icon?: LucideIcon;
  image?: string;
};

type ChoiceGroupProps = {
  name: string;
  legend: string;
  hint?: string;
  options: ChoiceOption[];
  /** "radio" = pick one, "checkbox" = pick any. */
  type?: "radio" | "checkbox";
  required?: boolean;
  defaultValue?: string | string[];
  value?: string;
  columns?: 2 | 3 | 4;
  onValueChange?: (value: string, checked: boolean) => void;
  registration?: UseFormRegisterReturn;
};

const gridCols = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "grid-cols-2 sm:grid-cols-4",
};

/** Compact, tappable rows with native radio and checkbox inputs. */
export function ChoiceGroup({
  name,
  legend,
  hint,
  options,
  type = "radio",
  required,
  defaultValue,
  value,
  columns = 2,
  onValueChange,
  registration,
}: ChoiceGroupProps) {
  const { t } = useLanguage();
  const id = useId();
  const error = useFieldError(name);
  const hasImages = options.some((option) => option.image);
  const defaults = Array.isArray(defaultValue) ? defaultValue : defaultValue ? [defaultValue] : [];

  return (
    <fieldset
      className="min-w-0 space-y-2"
      aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
    >
      <legend className="flex w-full items-baseline justify-between gap-2 text-sm font-semibold text-foreground">
        <span>{legend}</span>
        {!required && <span className="text-xs font-normal text-muted">{t.common.optional}</span>}
      </legend>
      {hint && !error && (
        <p id={`${id}-hint`} className="-mt-1 text-sm text-muted">
          {hint}
        </p>
      )}
      <div className={`grid gap-2 ${hasImages ? "grid-cols-2" : gridCols[columns]}`}>
        {options.map((option) => {
          const Icon = option.icon;
          return (
            <label
              key={option.value}
              className="block min-h-11 cursor-pointer overflow-hidden rounded-lg border border-border bg-background hover:border-shop-link has-[:checked]:border-shop-link"
            >
              {option.image && (
                <SkeletonImage
                  src={option.image}
                  alt=""
                  width={360}
                  height={240}
                  sizes="(max-width: 639px) 42vw, 320px"
                  className="aspect-[4/3] max-h-48 w-full object-cover"
                />
              )}
              <span className="flex min-w-0 items-start gap-2.5 px-3 py-2.5">
                <input
                  type={type}
                  {...registration}
                  name={name}
                  value={option.value}
                  required={type === "radio" ? required : undefined}
                  {...(value === undefined
                    ? { defaultChecked: defaults.includes(option.value) }
                    : { checked: value === option.value })}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? `${id}-error` : undefined}
                  onChange={(event) => {
                    onValueChange?.(option.value, event.currentTarget.checked);
                    void registration?.onChange(event);
                  }}
                  className="mt-0.5 size-4 shrink-0 accent-shop-accent"
                />
                {Icon && <Icon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />}
                <span className="min-w-0">
                  <span className="block text-sm font-semibold leading-snug">{option.label}</span>
                  {option.description && (
                    <span className="mt-1 block text-sm leading-snug text-muted">{option.description}</span>
                  )}
                </span>
              </span>
            </label>
          );
        })}
      </div>
      {error && (
        <p id={`${id}-error`} className="text-sm font-semibold text-rose-600 dark:text-rose-400">
          {error}
        </p>
      )}
    </fieldset>
  );
}

export function Tip({ icon: Icon, children, tone = "info" }: { icon: LucideIcon; children: ReactNode; tone?: "info" | "warn" }) {
  const toneClass =
    tone === "warn"
      ? "border-amber-300/60 bg-amber-50 text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-100"
      : "border-rose-200/60 bg-rose-50/60 text-rose-900 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-100";
  return (
    <div className={`flex gap-3 rounded-2xl border p-4 text-sm leading-relaxed ${toneClass}`}>
      <Icon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}
