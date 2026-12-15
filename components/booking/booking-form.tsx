"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, CircleCheck } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useForm, type FieldError } from "react-hook-form";
import { siteConfig } from "@/config/site";
import { BrandIcon } from "@/components/shared/brand-icons";
import { Button, ButtonArrow } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  UNSURE_SERVICE,
  bookingDefaults,
  bookingSchema,
  bookingSummaryLines,
  toDateInputValue,
  type BookingInput,
} from "@/lib/booking-schema";
import { whatsappHref } from "@/lib/links";
import { fillTemplate } from "@/lib/utils";

const { booking, services, clinic } = siteConfig;
const { form } = booking;

type Status = "idle" | "success" | "error";

function FieldMessage({ id, error }: { id: string; error?: FieldError }) {
  if (!error?.message) return null;
  return (
    <p id={id} className="flex items-start gap-1.5 text-small text-error">
      <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      {error.message}
    </p>
  );
}

function Field({
  id,
  label,
  optional,
  hint,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  hint?: string;
  error?: FieldError;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <Label htmlFor={id} optionalText={optional ? form.optional : undefined}>
        {label}
      </Label>
      <div className="mt-2 space-y-2">
        {children}
        {hint && !error ? (
          <p id={`${id}-hint`} className="text-small text-muted">
            {hint}
          </p>
        ) : null}
        <FieldMessage id={`${id}-error`} error={error} />
      </div>
    </div>
  );
}

/** aria props tying a field to its hint/error text. */
function describe(id: string, error?: FieldError, hasHint = false) {
  return {
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : hasHint ? `${id}-hint` : undefined,
  };
}

export function BookingForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const successRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingInput>({
    resolver: zodResolver(bookingSchema),
    defaultValues: bookingDefaults,
    mode: "onTouched",
  });

  // Pre-select a service from ?service=slug (links from service pages), and
  // stop the date picker offering past days. Done after hydration so the
  // statically generated HTML stays identical for everyone.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("service");
    if (slug && services.some((service) => service.slug === slug)) {
      setValue("service", slug);
    }
    document.getElementById("booking-date")?.setAttribute("min", toDateInputValue(new Date()));
  }, [setValue]);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  async function onSubmit(data: BookingInput) {
    setStatus("idle");
    try {
      const response = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = (await response.json()) as {
        ok: boolean;
        message?: string;
        fieldErrors?: Partial<Record<keyof BookingInput, string>>;
      };

      if (!response.ok || !result.ok) {
        const fieldErrors = Object.entries(result.fieldErrors ?? {});
        if (fieldErrors.length > 0) {
          // Field problems are shown inline; no generic banner needed.
          for (const [field, message] of fieldErrors) {
            setError(field as keyof BookingInput, { message }, { shouldFocus: true });
          }
          return;
        }
        setServerMessage(result.message ?? booking.errors.generic);
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setServerMessage(booking.errors.generic);
      setStatus("error");
    }
  }

  function whatsappFromForm() {
    const intro = fillTemplate(form.whatsappIntro, { clinic: clinic.name });
    const lines = bookingSummaryLines(getValues());
    window.open(whatsappHref([intro, "", ...lines].join("\n")), "_blank", "noopener,noreferrer");
  }

  if (status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="flex flex-col items-start gap-5 py-6 outline-none"
      >
        <CircleCheck aria-hidden="true" className="size-10 text-success" strokeWidth={1.5} />
        <h2 className="text-h2 font-[450]">{booking.success.title}</h2>
        <p className="max-w-[52ch] text-body-lg text-muted">{booking.success.message}</p>
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline inline-flex items-center gap-2 font-medium text-primary"
        >
          <BrandIcon name="whatsapp" className="size-[18px]" />
          {booking.success.whatsappFollowUp}
        </a>
        <Button
          variant="secondary"
          className="mt-2"
          onClick={() => {
            reset(bookingDefaults);
            setStatus("idle");
          }}
        >
          {booking.success.again}
        </Button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-6 sm:grid-cols-2">
      <Field id="booking-name" label={form.nameLabel} error={errors.name}>
        <Input
          id="booking-name"
          autoComplete="name"
          {...describe("booking-name", errors.name)}
          {...register("name")}
        />
      </Field>

      <Field id="booking-phone" label={form.phoneLabel} hint={form.phoneHint} error={errors.phone}>
        <Input
          id="booking-phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          {...describe("booking-phone", errors.phone, true)}
          {...register("phone")}
        />
      </Field>

      <Field
        id="booking-email"
        label={form.emailLabel}
        optional
        error={errors.email}
        className="sm:col-span-2"
      >
        <Input
          id="booking-email"
          type="email"
          autoComplete="email"
          {...describe("booking-email", errors.email)}
          {...register("email")}
        />
      </Field>

      <Field id="booking-date" label={form.dateLabel} error={errors.date}>
        <Input
          id="booking-date"
          type="date"
          {...describe("booking-date", errors.date)}
          {...register("date")}
        />
      </Field>

      <Field id="booking-time" label={form.timeLabel} error={errors.timeSlot}>
        <Select
          id="booking-time"
          {...describe("booking-time", errors.timeSlot)}
          {...register("timeSlot")}
        >
          <option value="" disabled>
            {form.timeLabel}
          </option>
          {booking.timeSlots.map((slot) => (
            <option key={slot.value} value={slot.value}>
              {slot.label}
            </option>
          ))}
        </Select>
      </Field>

      <Field
        id="booking-service"
        label={form.serviceLabel}
        error={errors.service}
        className="sm:col-span-2"
      >
        <Select
          id="booking-service"
          {...describe("booking-service", errors.service)}
          {...register("service")}
        >
          <option value="" disabled>
            {form.servicePlaceholder}
          </option>
          {services.map((service) => (
            <option key={service.slug} value={service.slug}>
              {service.title}
            </option>
          ))}
          <option value={UNSURE_SERVICE}>{form.serviceUnsure}</option>
        </Select>
      </Field>

      <Field
        id="booking-message"
        label={form.messageLabel}
        optional
        error={errors.message}
        className="sm:col-span-2"
      >
        <Textarea
          id="booking-message"
          placeholder={form.messagePlaceholder}
          maxLength={1000}
          {...describe("booking-message", errors.message)}
          {...register("message")}
        />
      </Field>

      {/* Honeypot: invisible to people and screen readers. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="booking-website">Website</label>
        <input
          id="booking-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="sm:col-span-2">
        <div className="flex items-start gap-3">
          <Checkbox
            id="booking-consent"
            className="mt-0.5"
            {...describe("booking-consent", errors.consent)}
            {...register("consent")}
          />
          <Label htmlFor="booking-consent" className="font-normal text-muted">
            {form.consentLabel}
          </Label>
        </div>
        <div className="mt-2">
          <FieldMessage id="booking-consent-error" error={errors.consent} />
        </div>
      </div>

      {status === "error" ? (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-sm border border-error/30 bg-error/5 p-4 text-small text-error sm:col-span-2"
        >
          <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {serverMessage}
        </p>
      ) : null}

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:flex-wrap sm:items-center">
        <Button type="submit" size="lg" loading={isSubmitting}>
          {isSubmitting ? form.submitting : form.submit}
          {isSubmitting ? null : <ButtonArrow />}
        </Button>
        <Button
          variant="secondary"
          size="lg"
          onClick={whatsappFromForm}
          icon={<BrandIcon name="whatsapp" />}
        >
          {form.whatsappAlternative}
        </Button>
      </div>
    </form>
  );
}
