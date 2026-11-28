/**
 * Form providers (server only). The API routes call `getNewsletterProvider()` and
 * `getBookingProvider()`; they never know which service is behind them.
 *
 * Now: MOCK MODE. The mock providers log the data (e-mail masked, no name, phone or message)
 * and return ok.
 *
 * To add a real provider (e.g. Brevo / Resend for the newsletter, Cal.com for bookings):
 * 1. Write an object that implements the interface below in THIS file (use `fetch` and read
 *    the API key from `process.env`, never from `NEXT_PUBLIC_*`).
 * 2. Add it to `newsletterProviders` / `bookingProviders`.
 * 3. Set `NEWSLETTER_PROVIDER` / `BOOKING_PROVIDER` (and the provider's keys) in the env.
 * See `.env.example`.
 */

import type { BookingData, NewsletterData } from "./schemas";

export type ProviderResult = { ok: true } | { ok: false; message?: string };

export interface NewsletterProvider {
  readonly name: string;
  subscribe(data: NewsletterData): Promise<ProviderResult>;
}

export interface BookingProvider {
  readonly name: string;
  book(data: BookingData): Promise<ProviderResult>;
}

/** "anna.kowalska@domena.pl" → "a***@domena.pl". Use it for every log line with an e-mail. */
export function maskEmail(email: string) {
  const at = email.lastIndexOf("@");
  if (at < 1) return "***";
  return `${email[0]}***${email.slice(at)}`;
}

/* ---------- Mock providers ---------- */

const mockNewsletterProvider: NewsletterProvider = {
  name: "mock",
  async subscribe(data) {
    console.info(
      `[newsletter:mock] subscribe email=${maskEmail(data.email)} source=${data.source}` +
        (data.persona ? ` persona=${data.persona}` : ""),
    );
    return { ok: true };
  },
};

const mockBookingProvider: BookingProvider = {
  name: "mock",
  async book(data) {
    // No name, phone or message in the log (personal data).
    console.info(
      `[booking:mock] book program=${data.program} date=${data.date} time=${data.time} ` +
        `email=${maskEmail(data.email)} message=${data.message ? "yes" : "no"}`,
    );
    return { ok: true };
  },
};

/* ---------- Registry ---------- */

const newsletterProviders: Record<string, NewsletterProvider> = {
  mock: mockNewsletterProvider,
  // brevo: brevoNewsletterProvider,
};

const bookingProviders: Record<string, BookingProvider> = {
  mock: mockBookingProvider,
  // calcom: calcomBookingProvider,
};

function pick<T>(kind: string, envName: string, registry: Record<string, T>): T {
  const key = (process.env[envName] ?? "mock").trim().toLowerCase() || "mock";
  const provider = registry[key];
  if (!provider) {
    throw new Error(
      `Unknown ${kind} provider "${key}" in ${envName}. Known: ${Object.keys(registry).join(", ")}.`,
    );
  }
  return provider;
}

/** Reads `NEWSLETTER_PROVIDER` (default "mock"). Throws for an unknown name. */
export function getNewsletterProvider(): NewsletterProvider {
  return pick("newsletter", "NEWSLETTER_PROVIDER", newsletterProviders);
}

/** Reads `BOOKING_PROVIDER` (default "mock"). Throws for an unknown name. */
export function getBookingProvider(): BookingProvider {
  return pick("booking", "BOOKING_PROVIDER", bookingProviders);
}
