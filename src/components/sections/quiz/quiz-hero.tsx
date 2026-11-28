/* eslint-disable @next/next/no-img-element -- SVG illustration */
import { Button } from "@/components/ui/button";
import { GridRow, GridSection, HLine, PaddingRow, VLine } from "@/components/ui/grid-lines";
import { quizStartHref } from "./quiz-data";

/**
 * Quiz — "Section hero" (desktop 2759:27267, mobile 2759:32246).
 * Tag line with the only <h1>, then the quiz strip (same grid as the Home hero strip).
 */
export function QuizHero() {
  return (
    <GridSection>
      <GridRow index={1}>
        <div
          data-grid-reveal=""
          className="flex flex-col gap-s p-s uppercase lg:items-center lg:px-m lg:py-4xl lg:text-center"
        >
          <p className="type-h6 text-text-secondary">2 minuty. Bez oceniania.</p>
          <h1 className="type-h1 text-text-primary">Zobacz, gdzie jesteś teraz.</h1>
        </div>
      </GridRow>
      <HLine index={2} />

      <GridRow index={2}>
        <div className="flex flex-col p-3xs lg:grid lg:grid-cols-[1fr_auto_333px] lg:p-0">
          <div
            data-grid-reveal=""
            className="flex flex-col justify-center gap-m bg-bg-inverse px-l py-3xl lg:order-1 lg:gap-l lg:px-4xl lg:py-[56px]"
          >
            <h2 className="type-h2 text-text-inverse">Poznaj swój schemat</h2>
            <p className="type-body text-text-inverse lg:max-w-[620px] lg:type-body-l">
              Kilka pytań, żeby lepiej zrozumieć twoją relację z jedzeniem — i zobaczyć, jaka forma
              wsparcia może być dla ciebie.
            </p>
            <div className="flex flex-col gap-m lg:flex-row lg:items-center lg:gap-l lg:pt-2xs">
              {/* CTA ladder: a quiz button is allowed on the quiz page. */}
              <Button
                href={quizStartHref}
                variant="secondary"
                size="lg"
                className="w-full lg:h-11 lg:w-[240px]"
              >
                Zaczynam
              </Button>
              <p className="type-caption text-text-inverse">
                8 pytań · 2 minuty · wynik od razu, bez e-maila · to nie jest diagnoza
              </p>
            </div>
          </div>
          <VLine index={3} className="hidden lg:order-2 lg:block" />
          <div className="-order-1 flex h-[292px] items-end justify-center overflow-hidden bg-bg-accent px-l pt-2xl lg:order-3 lg:h-auto">
            <img
              src="/images/personas/hero-woman.svg"
              alt=""
              width={203}
              height={330}
              className="h-[260px] w-auto lg:h-[330px]"
            />
          </div>
        </div>
      </GridRow>
      <HLine index={4} />

      <div className="lg:hidden">
        <GridRow index={5} className="h-10" aria-hidden="true" />
      </div>
      <div className="hidden lg:block">
        <PaddingRow index={5} />
      </div>
    </GridSection>
  );
}
