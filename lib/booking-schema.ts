import { z } from "zod";
import { siteConfig } from "@/config/site";

const { booking, services } = siteConfig;
const errors = booking.errors;

/** Value used when the visitor picks "Not sure yet". */
export const UNSURE_SERVICE = "unsure";

const timeSlotValues = booking.timeSlots.map((slot) => slot.value);
const serviceValues = [...services.map((service) => service.slug), UNSURE_SERVICE];

/** YYYY-MM-DD for a date, in the visitor's (or server's) local time. */
export function toDateInputValue(date: Date) {
  const offset = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 10);
}

/**
 * Shared by the form (client) and /api/book (server), so both validate
 * exactly the same way. Error messages come from config.
 */
export const bookingSchema = z.object({
  name: z.string().trim().min(2, errors.nameRequired).max(80, errors.nameRequired),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{7,20}$/, errors.phoneInvalid)
    .refine((value) => value.replace(/\D/g, "").length >= 7, errors.phoneInvalid),
  email: z
    .string()
    .trim()
    .max(120, errors.emailInvalid)
    .refine((value) => value === "" || z.email().safeParse(value).success, errors.emailInvalid),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, errors.dateRequired)
    .refine((value) => {
      // Allow "yesterday" in server time so visitors in earlier time zones aren't rejected.
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      return value >= toDateInputValue(yesterday);
    }, errors.datePast),
  timeSlot: z.string().refine((value) => timeSlotValues.includes(value), errors.timeRequired),
  service: z.string().refine((value) => serviceValues.includes(value), errors.serviceRequired),
  message: z.string().trim().max(1000, errors.messageTooLong),
  consent: z.boolean().refine((value) => value, errors.consentRequired),
  /** Honeypot: hidden from people, often filled in by bots. Checked in /api/book. */
  website: z.string().optional(),
});

export type BookingInput = z.infer<typeof bookingSchema>;

export const bookingDefaults: BookingInput = {
  name: "",
  phone: "",
  email: "",
  date: "",
  timeSlot: "",
  service: "",
  message: "",
  consent: false,
  website: "",
};

/** Readable label for a service slug or the "unsure" option. */
export function serviceLabel(value: string) {
  if (value === UNSURE_SERVICE) return booking.form.serviceUnsure;
  return services.find((service) => service.slug === value)?.title ?? value;
}

export function timeSlotLabel(value: string) {
  return booking.timeSlots.find((slot) => slot.value === value)?.label ?? value;
}

/** Plain-text summary of a request, used in the email and the WhatsApp message. */
export function bookingSummaryLines(data: Partial<BookingInput>) {
  const { form } = booking;
  const lines: [string, string | undefined][] = [
    [form.nameLabel, data.name],
    [form.phoneLabel, data.phone],
    [form.emailLabel, data.email],
    [form.dateLabel, data.date],
    [form.timeLabel, data.timeSlot ? timeSlotLabel(data.timeSlot) : undefined],
    [form.serviceLabel, data.service ? serviceLabel(data.service) : undefined],
    [form.messageLabel, data.message],
  ];
  return lines
    .filter((line): line is [string, string] => Boolean(line[1]?.trim()))
    .map(([label, value]) => `${label}: ${value.trim()}`);
}
