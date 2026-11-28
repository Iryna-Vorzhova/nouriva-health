/**
 * Booking form: field definitions, types and simple client checks.
 * Phase 6 reuses this file for the Zod schema and the /api/booking route,
 * so keep it free of React code.
 */

import type { ProgramSlug } from "@/components/sections/home/programs-teaser";
import { routes } from "@/lib/site";

export const programSlugs = [
  "konsultacja",
  "start-4",
  "program-8",
] as const satisfies readonly ProgramSlug[];

export function isProgramSlug(value: unknown): value is ProgramSlug {
  return typeof value === "string" && (programSlugs as readonly string[]).includes(value);
}

/** The program that is selected when the URL has no valid `?program=`. */
export const defaultProgram: ProgramSlug = "konsultacja";

/** One program as the booking form shows it (summary + radio card). */
export type BookingProgramOption = {
  slug: ProgramSlug;
  name: string;
  /** Short duration line in the summary, e.g. "do 90 minut". */
  duration: string;
  price: string;
  priceNote: string;
  description: string;
};

/** Values of the booking form. Dates are ISO (YYYY-MM-DD), times HH:MM (Europe/Warsaw). */
export type BookingFormValues = {
  program: ProgramSlug | "";
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  consentRodo: boolean;
  consentTerms: boolean;
};

export type BookingField = keyof BookingFormValues;
export type BookingErrors = Partial<Record<BookingField, string>>;

type FieldDefinition = {
  label: string;
  required: boolean;
  maxLength?: number;
  /** Message when a required field is empty. */
  requiredMessage?: string;
  /** Message when the value has a wrong format. */
  invalidMessage?: string;
};

// TODO: labels, error messages and consent texts are not in Figma. Ask the client to confirm them.
export const bookingFields: Record<BookingField, FieldDefinition> = {
  program: {
    label: "Wybierz program",
    required: true,
    requiredMessage: "Wybierz program.",
  },
  date: {
    label: "Dzień",
    required: true,
    requiredMessage: "Wybierz dzień w kalendarzu.",
  },
  time: {
    label: "Godzina",
    required: true,
    requiredMessage: "Wybierz godzinę.",
  },
  name: {
    label: "Imię",
    required: true,
    maxLength: 80,
    requiredMessage: "Wpisz swoje imię.",
  },
  email: {
    label: "E-mail",
    required: true,
    maxLength: 120,
    requiredMessage: "Wpisz adres e-mail.",
    invalidMessage: "Wpisz poprawny adres e-mail, np. imie@domena.pl.",
  },
  phone: {
    label: "Telefon",
    required: true,
    maxLength: 20,
    requiredMessage: "Wpisz numer telefonu.",
    invalidMessage: "Wpisz poprawny numer telefonu (min. 9 cyfr).",
  },
  message: {
    label: "Wiadomość (opcjonalnie)",
    required: false,
    maxLength: 1000,
    invalidMessage: "Wiadomość może mieć najwyżej 1000 znaków.",
  },
  consentRodo: {
    label: "Zgoda na przetwarzanie danych (RODO)",
    required: true,
    requiredMessage: "Ta zgoda jest potrzebna, żeby umówić sesję.",
  },
  consentTerms: {
    label: "Akceptacja Regulaminu",
    required: true,
    requiredMessage: "Zaakceptuj Regulamin, żeby umówić sesję.",
  },
};

/** Order of the fields in the form (first error gets the focus). */
export const bookingFieldOrder: BookingField[] = [
  "program",
  "date",
  "time",
  "name",
  "email",
  "phone",
  "message",
  "consentRodo",
  "consentTerms",
];

export const emptyBookingValues: BookingFormValues = {
  program: "",
  date: "",
  time: "",
  name: "",
  email: "",
  phone: "",
  message: "",
  // RODO and Terms consents are never checked by default.
  consentRodo: false,
  consentTerms: false,
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phonePattern = /^\+?[\d\s()-]+$/;
export const isoDatePattern = /^\d{4}-\d{2}-\d{2}$/;
export const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/;

/** Simple client checks. Phase 6 replaces them with the same rules in Zod. */
export function validateBooking(values: BookingFormValues): BookingErrors {
  const errors: BookingErrors = {};
  const f = bookingFields;

  if (!isProgramSlug(values.program)) errors.program = f.program.requiredMessage;
  if (!isoDatePattern.test(values.date)) errors.date = f.date.requiredMessage;
  if (!timePattern.test(values.time)) errors.time = f.time.requiredMessage;

  if (!values.name.trim()) errors.name = f.name.requiredMessage;

  const email = values.email.trim();
  if (!email) errors.email = f.email.requiredMessage;
  else if (!emailPattern.test(email)) errors.email = f.email.invalidMessage;

  const phone = values.phone.trim();
  const digits = phone.replace(/\D/g, "");
  if (!phone) errors.phone = f.phone.requiredMessage;
  else if (!phonePattern.test(phone) || digits.length < 9 || digits.length > 15)
    errors.phone = f.phone.invalidMessage;

  if (values.message.length > (f.message.maxLength ?? Infinity))
    errors.message = f.message.invalidMessage;

  if (!values.consentRodo) errors.consentRodo = f.consentRodo.requiredMessage;
  if (!values.consentTerms) errors.consentTerms = f.consentTerms.requiredMessage;

  return errors;
}

/* ---------- Confirmation page query string (mock mode) ---------- */

export const confirmationPath = routes.bookingConfirmation;

/**
 * URL of the confirmation page. Only the program, date and time go into the URL —
 * never personal data (name, e-mail, phone).
 */
export function confirmationHref({
  program,
  date,
  time,
}: Pick<BookingFormValues, "program" | "date" | "time">) {
  const query = new URLSearchParams({ program, date, time });
  return `${confirmationPath}?${query.toString()}`;
}

export type ConfirmationDetails = {
  program?: ProgramSlug;
  date?: string;
  time?: string;
};

/** Reads and checks the confirmation query. Wrong or missing values are left out. */
export function parseConfirmationQuery(
  query: Record<string, string | string[] | undefined>,
): ConfirmationDetails {
  const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);
  const program = first(query.program);
  const date = first(query.date);
  const time = first(query.time);
  return {
    program: isProgramSlug(program) ? program : undefined,
    date: date && isoDatePattern.test(date) && isValidIsoDate(date) ? date : undefined,
    time: time && timePattern.test(time) ? time : undefined,
  };
}

function isValidIsoDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

/* ---------- Date formatting (same result on server and client) ---------- */

function isoToUtcDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

/** "środa, 2 grudnia 2026" */
export function formatLongDate(iso: string) {
  return new Intl.DateTimeFormat("pl-PL", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(isoToUtcDate(iso));
}
