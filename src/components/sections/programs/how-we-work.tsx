import { Fragment } from "react";
import { GridRow, GridSection, HLine, VLine } from "@/components/ui/grid-lines";

const steps = [
  {
    number: "/01/",
    title: "Rezerwacja",
    detail: "Wybierasz termin w kalendarzu. Potwierdzenie dostajesz mailem.",
  },
  {
    number: "/02/",
    title: "Krótka ankieta",
    detail: "Opcjonalnie — kilka pytań, żebym mogła się przygotować.",
  },
  {
    number: "/03/",
    title: "Pierwsza sesja",
    detail: "Do 90 minut: poznajemy się, rozmawiamy o twojej sytuacji, wyznaczamy kierunek.",
  },
  {
    number: "/04/",
    title: "Kolejne sesje",
    detail: "50 minut co tydzień. Pracujemy razem, w twoim tempie.",
  },
  {
    number: "/05/",
    title: "Podsumowanie",
    detail: "Na koniec programu: podsumowanie i rekomendacje na dalej.",
  },
];

/** Programy — "Section how we work together" (desktop 2738:10386, mobile 2740:12440). */
export function ProgramsHowWeWork() {
  return (
    <GridSection className="bg-bg-accent-subtle" aria-labelledby="how-we-work-title">
      <GridRow index={1} className="h-10 lg:h-row" aria-hidden="true" />
      <HLine index={1} />

      {/* Tag line: <h2> + lead */}
      <GridRow index={2}>
        <div
          data-grid-reveal=""
          className="flex flex-col gap-s p-s text-text-primary lg:flex-row lg:flex-wrap lg:items-end lg:gap-x-gap-5xl lg:gap-y-l lg:p-3xl"
        >
          <h2 id="how-we-work-title" className="type-h2 lg:min-w-[280px] lg:flex-1">
            Jak wygląda współpraca
          </h2>
          <p className="type-body lg:w-[420px] lg:type-body-l">
            Krok po kroku, bez pośpiechu. Wszystko online, przez Zoom lub Google Meet — wystarczy
            laptop albo telefon. Pierwsza sesja trwa do 90 minut, kolejne 50 minut, spotykamy się co
            tydzień.
          </p>
        </div>
      </GridRow>
      <HLine index={3} />

      {/* Five steps: one column on Phone, a row of five from lg */}
      <GridRow index={3}>
        <ol className="flex flex-col lg:grid lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr]">
          {steps.map((step, i) => (
            <Fragment key={step.number}>
              {i > 0 && (
                <>
                  <HLine index={4 + i} className="lg:hidden" />
                  <VLine index={4} className="hidden lg:block" />
                </>
              )}
              <li
                data-grid-reveal=""
                className="flex flex-col gap-3xs p-s lg:min-h-[180px] lg:gap-2xs lg:py-l lg:pr-l lg:pl-l xl:pl-4xl"
                style={{ "--i": i } as React.CSSProperties}
              >
                <p className="type-label text-text-secondary">{step.number}</p>
                <h3 className="type-h5 text-text-primary lg:type-h4">{step.title}</h3>
                <p className="type-body-s text-text-brand lg:type-caption">{step.detail}</p>
              </li>
            </Fragment>
          ))}
        </ol>
      </GridRow>
      <HLine index={9} />
      <GridRow index={9} className="h-6 lg:h-row" aria-hidden="true" />
    </GridSection>
  );
}
