"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { HLine, VLine } from "@/components/ui/grid-lines";
import { Input } from "@/components/ui/input";
import { submitForm } from "@/lib/forms/client";
import { honeypotField } from "@/lib/forms/constants";
import { routes } from "@/lib/site";

type BarField = "email" | "consent";
type BarErrors = Partial<Record<BarField, string>>;

const fieldOrder: BarField[] = ["email", "consent"];

/**
 * "Pasek — przewodnik mailowy": the mail guide bar above the footer.
 * CTA level 3 from the "drabina" note (for people who are "not now").
 * Checks the fields with `newsletterSchema`, sends them to POST /api/newsletter
 * and opens the thank-you page.
 */
export function EmailGuideBar() {
  const router = useRouter();
  const uid = useId();
  const [email, setEmail] = useState("");
  // Consent is never checked by default.
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<BarErrors>({});
  /** Text for the live region. `visible`: a form-level error that has no field. */
  const [notice, setNotice] = useState<{ text: string; visible: boolean }>({
    text: "",
    visible: false,
  });
  const [submitting, setSubmitting] = useState(false);

  const fieldId = (field: BarField) => `${uid}-mail-bar-${field}`;

  function clearError(field: BarField) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  /** Shows field errors, announces them and focuses the first one. False if there are none. */
  function showFieldErrors(all: Record<string, string>) {
    const found: BarErrors = {};
    for (const field of fieldOrder) if (all[field]) found[field] = all[field];
    const invalid = fieldOrder.filter((field) => found[field]);
    if (invalid.length === 0) return false;

    setErrors(found);
    setNotice({
      text: `Nie udało się wysłać: ${invalid.map((field) => found[field]).join(" ")}`,
      visible: false,
    });
    const first = invalid[0];
    requestAnimationFrame(() => document.getElementById(fieldId(first))?.focus());
    return true;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    // Read the honeypot before any await (the event target is reset after it).
    const honeypot = new FormData(event.currentTarget).get(honeypotField);
    // Zod is loaded only when someone sends the form: the bar is on every page.
    const { newsletterSchema, validateForm } = await import("@/lib/forms/schemas");
    const input = { email, consent, source: "mail-bar" };
    const checked = validateForm(newsletterSchema, input);
    if (!checked.success) {
      showFieldErrors(checked.errors);
      return;
    }

    setErrors({});
    setNotice({ text: "Wysyłanie…", visible: false });
    setSubmitting(true);

    const result = await submitForm("/api/newsletter", {
      ...checked.data,
      [honeypotField]: typeof honeypot === "string" ? honeypot : "",
    });

    if (result.ok) {
      // Keep the button disabled until the thank-you page opens.
      router.push(routes.guideThanks);
      return;
    }

    setSubmitting(false);
    // The form stays filled, so the person can try again.
    if (!showFieldErrors(result.errors)) setNotice({ text: result.message, visible: true });
  }

  return (
    <section
      data-grid-section=""
      suppressHydrationWarning
      aria-labelledby="email-guide-title"
      className="bg-bg-footer"
    >
      <div className="mx-auto w-full max-w-[1440px] lg:px-5">
        <div className="relative flex flex-col gap-xs px-l py-3xl lg:flex-row lg:items-center lg:gap-4xl lg:p-3xl">
          <VLine className="absolute inset-y-0 left-0 hidden lg:block" />
          <VLine className="absolute inset-y-0 right-0 hidden lg:block" />

          <div
            data-grid-reveal=""
            className="flex flex-col gap-xs text-text-inverse lg:flex-1 lg:gap-2xs"
          >
            <h2 id="email-guide-title" className="type-h4">
              Jeszcze nie teraz? Przewodnik mailowy za darmo
            </h2>
            <p className="type-body">7 maili · jeden dziennie · zero spamu</p>
          </div>

          <form
            data-grid-reveal=""
            noValidate
            onSubmit={handleSubmit}
            aria-labelledby="email-guide-title"
            aria-busy={submitting || undefined}
            className="grid grid-cols-1 gap-xs lg:w-[560px] lg:grid-cols-[1fr_220px] lg:gap-2xs"
          >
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

            <Input
              id={fieldId("email")}
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              maxLength={120}
              aria-required="true"
              label="Twój e-mail"
              hideLabel
              placeholder="Twój e-mail"
              variant="solid"
              tone="light"
              fieldSize="lg"
              wrapperClassName="order-1"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearError("email");
              }}
              error={errors.email}
            />
            <Checkbox
              id={fieldId("consent")}
              name="consent"
              aria-required="true"
              tone="light"
              className="order-2 lg:order-3 lg:col-span-2"
              label="Zgadzam się na przetwarzanie e-maila w celu wysyłki przewodnika. Polityka prywatności (RODO)."
              checked={consent}
              onChange={(e) => {
                setConsent(e.target.checked);
                clearError("consent");
              }}
              error={errors.consent}
            />
            <Button
              type="submit"
              variant="accent"
              disabled={submitting}
              aria-busy={submitting || undefined}
              className="order-3 h-12 w-full lg:order-2 lg:h-[50px]"
            >
              {submitting ? "Wysyłanie…" : "Wyślij mi dzień 01"}
            </Button>
            <p
              role="status"
              aria-live="polite"
              aria-atomic="true"
              className={
                notice.visible ? "order-4 type-body-s text-text-inverse lg:col-span-2" : "sr-only"
              }
            >
              {notice.text}
            </p>
          </form>
          <HLine className="absolute bottom-0 left-0" />
        </div>
      </div>
    </section>
  );
}
