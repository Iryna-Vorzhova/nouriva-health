/* eslint-disable @next/next/no-img-element -- SVG illustrations */
import { Fragment } from "react";
import { personas, type PersonaId } from "@/components/sections/home/quiz-ticker";
import { Button } from "@/components/ui/button";
import { GridRow, GridSection, HLine, PaddingRow, VLine } from "@/components/ui/grid-lines";
import { cn } from "@/lib/cn";
import { quizArchetypes, quizStartHref } from "./quiz-data";

const personaById = (id: PersonaId) => personas.find((p) => p.id === id)!;

/**
 * "Archetype card" (UI KIT 2759:3617): persona illustration, <h3> name, description.
 * Type=CTA (the „A może ty?” card) is lime and has a button to the quiz.
 */
function ArchetypeCard({ persona, description }: { persona: PersonaId; description: string }) {
  const { name, illustration, tone } = personaById(persona);
  const cta = tone === "accent";
  return (
    <article className={cn("flex h-full flex-col gap-xs p-3xs", cta && "bg-bg-accent")}>
      <div
        className={cn(
          "flex h-[238px] w-[203px] justify-center overflow-hidden p-xs",
          "lg:h-[340px] lg:w-full lg:px-s lg:pt-s lg:pb-m",
          cta ? "bg-bg-accent" : "bg-bg-inverse",
        )}
      >
        <img
          src={illustration}
          alt=""
          width={233}
          height={260}
          loading="lazy"
          className="h-[182px] w-auto max-w-none lg:h-auto lg:max-h-[260px] lg:w-full lg:max-w-[233px] lg:self-end lg:object-contain"
        />
      </div>
      <div className="flex flex-col gap-2xs px-xs pt-xs pb-xl text-text-primary">
        <h3 className="type-h4">{name}</h3>
        <p className="type-body">{description}</p>
        {cta && (
          <Button
            href={quizStartHref}
            variant="primary"
            size="lg"
            className="h-auto min-h-12 w-full py-xs text-center whitespace-normal!"
          >
            Sprawdź swój wynik
          </Button>
        )}
      </div>
    </article>
  );
}

/** Quiz — "Section archetypes" (desktop 2759:26964, mobile 2759:32047). */
export function QuizArchetypes() {
  return (
    <GridSection className="bg-bg-accent-subtle">
      <div className="lg:hidden">
        <GridRow index={1} className="h-10" aria-hidden="true" />
      </div>
      <div className="hidden lg:block">
        <PaddingRow index={1} />
      </div>
      <HLine index={2} />

      <GridRow index={2}>
        <div data-grid-reveal="" className="flex flex-col gap-xs p-s uppercase lg:gap-s lg:p-3xl">
          <p className="type-h6 text-text-secondary">Archetypy</p>
          <h2 className="type-h2 text-text-primary">
            Cztery częste schematy. Może rozpoznasz w nich siebie.
          </h2>
        </div>
      </GridRow>
      <HLine index={3} />

      {/* Mobile: one card per row. Desktop: 5 equal columns with lines between. */}
      <GridRow index={3}>
        <ul className="flex flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)]">
          {quizArchetypes.map((item, i) => (
            <Fragment key={item.persona}>
              {i > 0 && (
                <li aria-hidden="true" className="contents">
                  <HLine index={4} className="lg:hidden" />
                  <VLine index={4} className="hidden lg:block" />
                </li>
              )}
              <li data-grid-reveal="">
                <ArchetypeCard persona={item.persona} description={item.description} />
              </li>
            </Fragment>
          ))}
        </ul>
      </GridRow>
      <HLine index={5} />

      <div className="lg:hidden">
        <GridRow index={6} className="h-6" aria-hidden="true" />
      </div>
      <div className="hidden lg:block">
        <PaddingRow index={6} />
      </div>
    </GridSection>
  );
}
