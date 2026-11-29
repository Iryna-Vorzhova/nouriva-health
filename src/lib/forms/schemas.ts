import { honeypotField } from "./constants";
/**
 * Zod schemas for the site forms. The same schemas run in the browser (before sending)
 * and in the API routes (`/api/newsletter`, `/api/booking`). Error messages are in Polish.
 * Keep this file free of React and server-only code.
 */

import { z } from "zod";
import {
  bookingFields,
  isoDatePattern,
  isValidIsoDate,
  phonePattern,
  programSlugs,
  timePattern,
} from "@/components/sections/booking/booking-types";
import type { PersonaId } from "@/components/sections/home/quiz-ticker";

/* ---------- Shared parts ---------- */

// TODO: error messages are not in Figma. Ask the client to confirm them.
const emailMessages = {
  required: bookingFields.email.requiredMessage ?? "Wpisz adres e-mail.",
  invalid: bookingFields.email.invalidMessage ?? "Wpisz poprawny adres e-mail.",
  tooLong: "Adres e-mail jest za długi.",
};

/** Trimmed, required, valid e-mail (max 120 characters). */
const emailField = z
  .string({ error: emailMessages.required })
  .trim()
  .min(1, { error: emailMessages.required })
  .max(120, { error: emailMessages.tooLong })
  .pipe(z.email({ error: emailMessages.invalid }));

/** The quiz personas (the same ids as `PersonaId` in quiz-ticker.tsx). */
export const personaIds = [
  "jedzenie-na-emocje",
  "na-rozdrozu",
  "weteranka-diet",
  "na-wojnie-z-cialem",
  "a-moze-ty",
] as const satisfies readonly PersonaId[];

/* ---------- Newsletter (mail guide bar, quiz e-mail step) ---------- */

export const newsletterSources = ["mail-bar", "quiz"] as const;

export const newsletterSchema = z.object({
  email: emailField,
  consent: z.literal(true, { error: "Zaznacz zgodę, żeby otrzymać przewodnik." }),
  source: z.enum(newsletterSources, { error: "Nieznane źródło formularza." }),
  persona: z.enum(personaIds, { error: "Nieznany wynik quizu." }).optional(),
});

export type NewsletterData = z.infer<typeof newsletterSchema>;
export type NewsletterInput = z.input<typeof newsletterSchema>;

/* ---------- Booking (/umow-konsultacje) ---------- */

const f = bookingFields;

export const bookingSchema = z.object({
  program: z.enum(programSlugs, { error: f.program.requiredMessage }),
  date: z
    .string({ error: f.date.requiredMessage })
    .regex(isoDatePattern, { error: f.date.requiredMessage })
    .refine(isValidIsoDate, { error: f.date.requiredMessage }),
  time: z
    .string({ error: f.time.requiredMessage })
    .regex(timePattern, { error: f.time.requiredMessage }),
  name: z
    .string({ error: f.name.requiredMessage })
    .trim()
    .min(1, { error: f.name.requiredMessage })
    .max(f.name.maxLength ?? 80, { error: "Imię jest za długie." }),
  email: emailField,
  phone: z
    .string({ error: f.phone.requiredMessage })
    .trim()
    .min(1, { error: f.phone.requiredMessage })
    .max(f.phone.maxLength ?? 20, { error: f.phone.invalidMessage })
    .regex(phonePattern, { error: f.phone.invalidMessage })
    .refine(
      (phone) => {
        const digits = phone.replace(/\D/g, "").length;
        return digits >= 9 && digits <= 15;
      },
      { error: f.phone.invalidMessage },
    ),
  message: z
    .string({ error: f.message.invalidMessage })
    .max(f.message.maxLength ?? 1000, { error: f.message.invalidMessage })
    .optional(),
  consentRodo: z.literal(true, { error: f.consentRodo.requiredMessage }),
  consentTerms: z.literal(true, { error: f.consentTerms.requiredMessage }),
});

export type BookingData = z.infer<typeof bookingSchema>;
export type BookingInput = z.input<typeof bookingSchema>;

/* ---------- Helpers ---------- */

/**
 * Name of the hidden anti-spam field. People never fill it; bots often do.
 * The API routes reject a request where it is not empty. It is not part of the schemas.
 */
export { honeypotField };

/** Field name → first error message for that field. Errors without a field use "_form". */
export type FieldErrors = Record<string, string>;

export function toFieldErrors(error: z.ZodError): FieldErrors {
  const errors: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path.length > 0 ? String(issue.path[0]) : "_form";
    if (!(key in errors)) errors[key] = issue.message;
  }
  return errors;
}

export type ValidationResult<T> =
  | { success: true; data: T; errors?: undefined }
  | { success: false; data?: undefined; errors: FieldErrors };

/** `safeParse` + field errors in one call. Use it in forms and in the API routes. */
export function validateForm<S extends z.ZodType>(
  schema: S,
  data: unknown,
): ValidationResult<z.output<S>> {
  const result = schema.safeParse(data);
  return result.success
    ? { success: true, data: result.data }
    : { success: false, errors: toFieldErrors(result.error) };
}
