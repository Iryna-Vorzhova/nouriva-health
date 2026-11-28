import { Card, CardNumber } from "@/components/ui/card";
import { GridRow, GridSection, HLine, VLine } from "@/components/ui/grid-lines";

/**
 * The four changes. `area` is the matching problem from the Home section
 * „Nie jesteś zepsuta” (Figma shows it as the lime label under each change).
 */
const changes = [
  {
    number: "/01/",
    title: "Mniej lęku wokół jedzenia i posiłków",
    area: "Błędne koło diet",
  },
  {
    number: "/02/",
    title: "Ciało, którego możesz słuchać, zamiast z nim walczyć",
    area: "Jedzenie jako ucieczka",
  },
  {
    number: "/03/",
    title: "Swoboda w codziennych wyborach — restauracje, imprezy, podróże",
    area: "Ciało jako wróg",
  },
  {
    number: "/04/",
    title: "Energia i uwaga wracają tam, gdzie ich miejsce — do twojego życia",
    area: "Trening jak dług",
  },
];

/** Programy — "Section what can change" (desktop 2736:8556, mobile 2739:10279). */
export function ProgramsWhatCanChange() {
  return (
    <GridSection className="bg-bg-brand" aria-labelledby="what-can-change-title">
      <GridRow index={1} className="h-10 lg:h-row" aria-hidden="true" />
      <HLine index={1} />

      {/* Tag line: <h2> + lead */}
      <GridRow index={2}>
        <div
          data-grid-reveal=""
          className="flex flex-col gap-s px-s py-l text-text-inverse lg:flex-row lg:items-end lg:gap-gap-5xl lg:p-3xl"
        >
          <h2 id="what-can-change-title" className="type-h2 lg:flex-1">
            Co może się zmienić
          </h2>
          <p className="type-body-l lg:w-[420px] lg:shrink-0">
            Każda droga jest inna. Nie obiecuję zmiany wagi — obiecuję coś lepszego.
          </p>
        </div>
      </GridRow>
      <HLine index={3} />

      {/* Four cards: one column on Phone, four from lg */}
      <GridRow index={3}>
        <div className="flex flex-col lg:grid lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
          {changes.map((item, i) => (
            <div key={item.number} className="contents">
              {i > 0 && (
                <>
                  <HLine index={4 + i} className="lg:hidden" />
                  <VLine index={4} className="hidden lg:block" />
                </>
              )}
              <Card data-grid-reveal="" style={{ "--i": 4 + i } as React.CSSProperties}>
                <CardNumber>{item.number}</CardNumber>
                <h3 className="type-h3 text-text-inverse">{item.title}</h3>
                <p className="type-eyebrow text-text-accent">{item.area}</p>
              </Card>
            </div>
          ))}
        </div>
      </GridRow>
      <HLine index={8} />
      <GridRow index={8} className="h-10 lg:h-row" aria-hidden="true" />
    </GridSection>
  );
}
