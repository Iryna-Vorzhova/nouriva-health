import { Card, CardNumber, CardQuote, CardText, CardTitle } from "@/components/ui/card";
import { GridRow, GridSection, HLine, VLine } from "@/components/ui/grid-lines";

const problems = [
  {
    number: "/01/",
    quote: "„Od poniedziałku zaczynam od nowa. Znowu.”",
    title: "Błędne koło diet",
    text: "Jesteś na diecie, odkąd pamiętasz. Schudłaś, przytyłaś, zaczęłaś od nowa. Każda kolejna próba wydaje się ostatnią — aż przestajesz wierzyć, że cokolwiek może się zmienić.",
  },
  {
    number: "/02/",
    quote: "„Jem, zanim zdążę pomyśleć. Potem przychodzi wstyd.”",
    title: "Jedzenie jako ucieczka",
    text: "Jedzenie pomaga przetrwać stres, nudę, napięcie. Mówisz sobie, że jutro będzie inaczej. Ale jutro wygląda tak samo.",
  },
  {
    number: "/03/",
    quote: "„Zanim wyjdę z domu, sprawdzam, co pomyślą inni.”",
    title: "Ciało jako wróg",
    text: "Unikasz luster, zdjęć, basenu. Ciało wydaje się obce — i nie pamiętasz, kiedy ostatnio czułaś się w nim swobodnie.",
  },
  {
    number: "/04/",
    quote: "„Muszę odpracować to, co zjadłam.”",
    title: "Trening jak dług",
    text: "Siłownia to nie przyjemność — to dług do spłacenia. I masz dość rachunku, który nigdy nie spada do zera.",
  },
];

/** Home — "Section problem" (desktop 2668:240, mobile 2668:338). */
export function HomeProblem() {
  return (
    <GridSection className="bg-bg-brand">
      <GridRow index={1} className="h-10 lg:h-row" aria-hidden="true" />
      <HLine index={1} />

      {/* Tag line: <h2> + lead */}
      <GridRow index={2}>
        <div
          data-grid-reveal=""
          className="flex flex-col gap-s px-s py-l text-text-inverse lg:flex-row lg:items-end lg:gap-gap-5xl lg:p-3xl"
        >
          <h2 className="type-h2 lg:flex-1">
            Nie jesteś „zepsuta”. <br />
            Jesteś zmęczona.
          </h2>
          <p className="type-body-l lg:w-[420px] lg:shrink-0">
            Te schematy są częstsze, niż myślisz — i nie mają nic wspólnego z silną wolą.
          </p>
        </div>
      </GridRow>
      <HLine index={3} />

      {/* Four problem cards: one column on mobile, four on desktop */}
      <GridRow index={3}>
        <div className="flex flex-col lg:grid lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
          {problems.map((item, i) => (
            <div key={item.number} className="contents">
              {i > 0 && (
                <>
                  <HLine index={4 + i} className="lg:hidden" />
                  <VLine index={4} className="hidden lg:block" />
                </>
              )}
              <Card data-grid-reveal="" style={{ "--i": 4 + i } as React.CSSProperties}>
                <CardNumber>{item.number}</CardNumber>
                <CardQuote>{item.quote}</CardQuote>
                <CardTitle>{item.title}</CardTitle>
                <CardText>{item.text}</CardText>
              </Card>
            </div>
          ))}
        </div>
      </GridRow>
      <HLine index={8} />

      {/* Bridge line */}
      <GridRow index={8}>
        <div className="bg-bg-inverse px-s py-l lg:py-xl lg:pr-xl lg:pl-3xl">
          <p data-grid-reveal="" className="type-body-m text-text-inverse lg:w-[520px]">
            To nie twoja wina — to schemat. A ze schematem da się pracować, krok po kroku.
          </p>
        </div>
      </GridRow>
      <HLine index={9} />
      <GridRow index={9} className="h-10 lg:h-row" aria-hidden="true" />
    </GridSection>
  );
}
