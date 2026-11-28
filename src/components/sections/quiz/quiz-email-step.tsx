"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { submitForm } from "@/lib/forms/client";
import { honeypotField, newsletterSchema, validateForm } from "@/lib/forms/schemas";
import { routes } from "@/lib/site";
import type { QuizPersonaId } from "./scoring";

type EmailField = "email" | "consent";
type EmailErrors = Partial<Record<EmailField, string>>;

const fieldOrder: EmailField[] = ["email", "consent"];

/**
 * E-mail step of the quiz (desktop 2776:42869, mobile 2776:44539).
 * Validates with `newsletterSchema`, sends `{ email, consent, source: "quiz", persona }`
 * to POST /api/newsletter and opens /quiz/dziekujemy.
 */
export function QuizEmailStep({
  persona,
  headingRef,
  headingId,
}: {
  persona: QuizPersonaId;
  headingRef: React.Ref<HTMLHeadingElement>;
  headingId: string;
}) {
  const router = useRouter();
  const uid = useId();
  const [email, setEmail] = useState("");
  // Consent is never checked by default.
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<EmailErrors>({});
  /** Live region text. `visible`: a form-level error without a field. */
  const [notice, setNotice] = useState({ text: "", visible: false });
  const [submitting, setSubmitting] = useState(false);

  const fieldId = (field: EmailField) => `${uid}-quiz-${field}`;

  function clearError(field: EmailField) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  /** Shows field errors, announces them and focuses the first one. False if there are none. */
  function showFieldErrors(all: Record<string, string>) {
    const found: EmailErrors = {};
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

    const checked = validateForm(newsletterSchema, { email, consent, source: "quiz", persona });
    if (!checked.success) {
      showFieldErrors(checked.errors);
      return;
    }

    setErrors({});
    setNotice({ text: "Wysyłanie…", visible: false });
    setSubmitting(true);

    const honeypot = new FormData(event.currentTarget).get(honeypotField);
    const result = await submitForm("/api/newsletter", {
      ...checked.data,
      [honeypotField]: typeof honeypot === "string" ? honeypot : "",
    });

    if (result.ok) {
      // Keep the button disabled until the thank-you page opens.
      router.push(routes.quizThanks);
      return;
    }

    setSubmitting(false);
    // The form stays filled, so the person can try again.
    if (!showFieldErrors(result.errors)) setNotice({ text: result.message, visible: true });
  }

  return (
    <div className="flex flex-col gap-gap-2xl lg:gap-gap-3xl">
      <div className="flex flex-col gap-s">
        <p className="type-h6 text-text-brand">Wynik + przewodnik</p>
        <h1
          id={headingId}
          ref={headingRef}
          tabIndex={-1}
          className="type-h3 text-text-primary outline-none"
        >
          Gdzie wysłać wynik i przewodnik?
        </h1>
        <p className="type-body text-text-secondary">
          Twój wynik + 7 krótkich maili, jeden dziennie. Konkretnie, bez spamu — wypiszesz się w
          każdej chwili.
        </p>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit}
        aria-labelledby={headingId}
        aria-busy={submitting || undefined}
        className="grid grid-cols-1 gap-s lg:grid-cols-[1fr_auto] lg:gap-x-xs"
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
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            clearError("email");
          }}
          error={errors.email}
        />
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={submitting}
          aria-busy={submitting || undefined}
          className="w-full lg:w-auto lg:self-start"
        >
          {submitting ? "Wysyłanie…" : "Wyślij"}
        </Button>
        <Checkbox
          id={fieldId("consent")}
          name="consent"
          aria-required="true"
          className="lg:col-span-2"
          label={
            <span className="text-text-secondary">
              Zgadzam się na przetwarzanie e-maila w celu wysyłki wyniku i przewodnika —{" "}
              {/* Opens in a new tab, so the quiz answers are not lost. */}
              <Link
                href={routes.privacy}
                target="_blank"
                rel="noopener"
                className="underline underline-offset-2 hover:text-text-brand"
              >
                Polityka prywatności (RODO)
              </Link>
              .
            </span>
          }
          checked={consent}
          onChange={(e) => {
            setConsent(e.target.checked);
            clearError("consent");
          }}
          error={errors.consent}
        />
        <p
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className={notice.visible ? "type-body-s text-text-negative lg:col-span-2" : "sr-only"}
        >
          {notice.text}
        </p>
      </form>

      <p className="type-caption text-text-muted">
        To nie jest diagnoza medyczna. Quiz ma pomóc ci zrozumieć sytuację i wybrać pierwszy krok —
        nie zastępuje konsultacji ze specjalistką.
      </p>
    </div>
  );
}
