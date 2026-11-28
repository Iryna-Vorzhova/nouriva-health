"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { GridRow, HLine, VLine } from "@/components/ui/grid-lines";
import { Input } from "@/components/ui/input";
import { submitForm } from "@/lib/forms/client";
import { bookingSchema, honeypotField, validateForm } from "@/lib/forms/schemas";
import { routes } from "@/lib/site";
import { BookingCalendar } from "./booking-calendar";
import { ChoiceGroup, RadioCard, Textarea } from "./booking-fields";
import { BookingSummary } from "./booking-summary";
import {
  bookingFieldOrder,
  bookingFields,
  confirmationHref,
  defaultProgram,
  emptyBookingValues,
  isProgramSlug,
  type BookingErrors,
  type BookingField,
  type BookingFormValues,
  type BookingProgramOption,
} from "./booking-types";

type BookingFormProps = {
  programs: BookingProgramOption[];
  initialProgram?: BookingFormValues["program"];
};

/** Reads `?program=` and preselects it. Must be inside <Suspense> (see the page). */
export function BookingFormFromQuery({ programs }: Pick<BookingFormProps, "programs">) {
  const param = useSearchParams().get("program");
  const program = isProgramSlug(param) ? param : defaultProgram;
  // key: a new ?program= (e.g. from a program card link) resets the form to that program.
  return <BookingForm key={program} programs={programs} initialProgram={program} />;
}

/**
 * Booking form: program, day and hour (left summary | calendar), then contact data and consents.
 * Checks the fields with `bookingSchema` (the same Zod schema as the server), sends them to
 * POST /api/booking and opens the confirmation page after a successful response.
 */
export function BookingForm({ programs, initialProgram = defaultProgram }: BookingFormProps) {
  const router = useRouter();
  const uid = useId();
  const [values, setValues] = useState<BookingFormValues>({
    ...emptyBookingValues,
    program: initialProgram,
  });
  const [errors, setErrors] = useState<BookingErrors>({});
  const [status, setStatus] = useState("");
  const [statusIsError, setStatusIsError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const fieldId = (field: BookingField) => `booking-${field}`;
  const errorId = (field: BookingField) => `${fieldId(field)}-error`;

  const selected = programs.find((p) => p.slug === values.program) ?? programs[0];

  function update<K extends BookingField>(field: K, value: BookingFormValues[K]) {
    setValues((prev) => {
      const next = { ...prev, [field]: value };
      // A new day clears the hour (the hours differ per day).
      if (field === "date" && value !== prev.date) next.time = "";
      return next;
    });
    setErrors((prev) => {
      if (!prev[field] && !(field === "date" && prev.time)) return prev;
      const next = { ...prev };
      delete next[field];
      if (field === "date") delete next.time;
      return next;
    });
  }

  /** Shows field errors, announces them and focuses the first one. False if there are none. */
  function showFieldErrors(form: HTMLFormElement, all: Record<string, string>) {
    const found: BookingErrors = {};
    for (const field of bookingFieldOrder) if (all[field]) found[field] = all[field];
    // Without a day there are no hours to choose: show only the day error.
    if (found.date) delete found.time;
    const invalid = bookingFieldOrder.filter((field) => found[field]);
    if (invalid.length === 0) return false;

    setErrors(found);
    const count = invalid.length;
    setStatus(
      `Nie udało się wysłać formularza: ${count} ${plural(count, "pole wymaga", "pola wymagają", "pól wymaga")} poprawy. ${found[invalid[0]]}`,
    );
    setStatusIsError(true);
    focusField(form, invalid[0]);
    return true;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    const form = event.currentTarget;

    const checked = validateForm(bookingSchema, values);
    if (!checked.success) {
      showFieldErrors(form, checked.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    setStatusIsError(false);
    setStatus("Wysyłanie…");

    const honeypot = new FormData(form).get(honeypotField);
    const result = await submitForm("/api/booking", {
      ...checked.data,
      [honeypotField]: typeof honeypot === "string" ? honeypot : "",
    });

    if (result.ok) {
      // Keep the button disabled until the confirmation page opens.
      setStatus("Rezerwuję termin…");
      router.push(confirmationHref(checked.data));
      return;
    }

    setSubmitting(false);
    if (!showFieldErrors(form, result.errors)) {
      // The form stays filled, so the person can try again.
      setStatus(result.message);
      setStatusIsError(true);
    }
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby={`${uid}-title`}
      aria-busy={submitting || undefined}
    >
      <h2 id={`${uid}-title`} className="sr-only">
        Formularz rezerwacji pierwszej rozmowy
      </h2>

      {/* Anti-spam field: hidden from people and screen readers, bots often fill it. */}
      <div aria-hidden="true" className="sr-only">
        <label htmlFor={`${uid}-${honeypotField}`}>Strona www (nie wypełniaj)</label>
        <input
          id={`${uid}-${honeypotField}`}
          name={honeypotField}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      {/* Booking row: summary + program | calendar + hours */}
      <GridRow index={2}>
        <div className="flex flex-col lg:grid lg:grid-cols-[466px_auto_1fr]">
          <div data-grid-reveal="" className="flex flex-col gap-gap-3xl p-s lg:p-3xl">
            <BookingSummary program={selected} />
            <ChoiceGroup
              legend={bookingFields.program.label}
              legendClassName="type-h5 text-text-primary"
              error={errors.program}
              errorId={errorId("program")}
              className="gap-2xs"
            >
              {programs.map((program) => (
                <RadioCard
                  key={program.slug}
                  id={program.slug === programs[0].slug ? fieldId("program") : undefined}
                  name="program"
                  value={program.slug}
                  checked={values.program === program.slug}
                  onChange={() => update("program", program.slug)}
                  invalid={Boolean(errors.program)}
                  title={program.name}
                  meta={`${program.price} · ${program.priceNote}`}
                />
              ))}
            </ChoiceGroup>
          </div>

          <HLine index={3} className="lg:hidden" />
          <VLine index={3} className="hidden lg:block" />

          <div data-grid-reveal="" className="p-s lg:p-3xl">
            <BookingCalendar
              date={values.date}
              time={values.time}
              onDateChange={(date) => update("date", date)}
              onTimeChange={(time) => update("time", time)}
              dateError={errors.date}
              timeError={errors.time}
              dateErrorId={errorId("date")}
              timeErrorId={errorId("time")}
              dateId={fieldId("date")}
              timeId={fieldId("time")}
            />
          </div>
        </div>
      </GridRow>
      <HLine index={4} />

      {/* Contact data, message, consents, submit */}
      <GridRow index={4}>
        <div className="flex flex-col lg:grid lg:grid-cols-[466px_auto_1fr]">
          <div data-grid-reveal="" className="flex flex-col gap-2xs p-s lg:p-3xl">
            <h3 className="type-h5 text-text-primary">Twoje dane</h3>
            <p className="type-body-s text-text-primary">
              Potrzebuję ich, żeby wysłać ci potwierdzenie i link do spotkania.
            </p>
          </div>

          <HLine index={5} className="lg:hidden" />
          <VLine index={5} className="hidden lg:block" />

          <div data-grid-reveal="" className="flex flex-col gap-l p-s lg:p-3xl">
            <div className="grid gap-s lg:grid-cols-2">
              <Input
                id={fieldId("name")}
                name="name"
                label={bookingFields.name.label}
                icon={null}
                autoComplete="given-name"
                maxLength={bookingFields.name.maxLength}
                aria-required="true"
                value={values.name}
                onChange={(e) => update("name", e.target.value)}
                error={errors.name}
                wrapperClassName="lg:col-span-2"
              />
              <Input
                id={fieldId("email")}
                name="email"
                type="email"
                label={bookingFields.email.label}
                icon="envelope"
                autoComplete="email"
                inputMode="email"
                maxLength={bookingFields.email.maxLength}
                aria-required="true"
                value={values.email}
                onChange={(e) => update("email", e.target.value)}
                error={errors.email}
              />
              <Input
                id={fieldId("phone")}
                name="phone"
                type="tel"
                label={bookingFields.phone.label}
                icon="phone"
                autoComplete="tel"
                inputMode="tel"
                maxLength={bookingFields.phone.maxLength}
                aria-required="true"
                value={values.phone}
                onChange={(e) => update("phone", e.target.value)}
                error={errors.phone}
              />
            </div>

            <Textarea
              id={fieldId("message")}
              name="message"
              label={bookingFields.message.label}
              hint="Jeśli chcesz, napisz w kilku słowach, co cię sprowadza. Nie musisz."
              maxLength={bookingFields.message.maxLength}
              value={values.message}
              onChange={(e) => update("message", e.target.value)}
              error={errors.message}
            />

            <div className="flex flex-col gap-xs">
              <Checkbox
                id={fieldId("consentRodo")}
                name="consentRodo"
                aria-required="true"
                checked={values.consentRodo}
                onChange={(e) => update("consentRodo", e.target.checked)}
                error={errors.consentRodo}
                label={
                  <>
                    Zgadzam się na przetwarzanie moich danych w celu umówienia i przeprowadzenia
                    konsultacji.{" "}
                    <Link href={routes.privacy} className={consentLink}>
                      Polityka prywatności (RODO)
                    </Link>
                    .
                  </>
                }
              />
              <Checkbox
                id={fieldId("consentTerms")}
                name="consentTerms"
                aria-required="true"
                checked={values.consentTerms}
                onChange={(e) => update("consentTerms", e.target.checked)}
                error={errors.consentTerms}
                label={
                  <>
                    Akceptuję{" "}
                    <Link href={routes.terms} className={consentLink}>
                      Regulamin
                    </Link>
                    .
                  </>
                }
              />
            </div>

            <div className="flex flex-col items-start gap-s">
              <Button
                type="submit"
                variant="accent"
                size="lg"
                disabled={submitting}
                aria-busy={submitting || undefined}
              >
                {submitting ? "Wysyłanie…" : "Umów konsultację"}
              </Button>
              <div
                role="status"
                aria-live="polite"
                aria-atomic="true"
                className={
                  statusIsError
                    ? "type-body-s text-text-negative"
                    : "type-body-s text-text-secondary"
                }
              >
                {status}
              </div>
            </div>
          </div>
        </div>
      </GridRow>
    </form>
  );
}

const consentLink = "underline underline-offset-2 hover:text-text-brand";

/** Polish plural: 1 pole, 2–4 pola, 5+ pól. */
function plural(n: number, one: string, few: string, many: string) {
  if (n === 1) return one;
  const lastTwo = n % 100;
  const last = n % 10;
  return last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14) ? few : many;
}

/**
 * Focus the first invalid field. Radio groups: the checked radio, else the first one
 * that is not disabled.
 */
function focusField(form: HTMLFormElement, field: BookingField) {
  requestAnimationFrame(() => {
    const radios = form.querySelectorAll<HTMLInputElement>(
      `input[type="radio"][name="${field}"]:not(:disabled)`,
    );
    const target =
      radios.length > 0
        ? (Array.from(radios).find((r) => r.checked) ?? radios[0])
        : form.querySelector<HTMLElement>(`#booking-${field}`);
    target?.focus();
  });
}
