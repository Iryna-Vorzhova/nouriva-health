"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { HLine, VLine } from "@/components/ui/grid-lines";
import { Input } from "@/components/ui/input";

/**
 * "Pasek — przewodnik mailowy": the mail guide bar above the footer.
 * CTA level 3 from the "drabina" note (for people who are "not now").
 */
export function EmailGuideBar() {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    // TODO (Phase 6): send to /api/newsletter with Zod validation,
    // then go to /przewodnik/dziekujemy.
    event.preventDefault();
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
            onSubmit={handleSubmit}
            className="grid grid-cols-1 gap-xs lg:w-[560px] lg:grid-cols-[1fr_220px] lg:gap-2xs"
          >
            <Input
              name="email"
              type="email"
              autoComplete="email"
              required
              label="Twój e-mail"
              hideLabel
              placeholder="Twój e-mail"
              variant="solid"
              fieldSize="lg"
              wrapperClassName="order-1"
            />
            <Checkbox
              name="consent"
              required
              tone="light"
              className="order-2 lg:order-3 lg:col-span-2"
              label="Zgadzam się na przetwarzanie e-maila w celu wysyłki przewodnika. Polityka prywatności (RODO)."
            />
            <Button
              type="submit"
              variant="accent"
              className="order-3 h-12 w-full lg:order-2 lg:h-[50px]"
            >
              Wyślij mi dzień 01
            </Button>
          </form>
          <HLine className="absolute bottom-0 left-0" />
        </div>
      </div>
    </section>
  );
}
