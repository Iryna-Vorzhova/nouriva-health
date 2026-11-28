import { Card, CardNumber, CardText } from "@/components/ui/card";
import { GridRow, GridSection, HLine, VLine } from "@/components/ui/grid-lines";

const principles = [
  {
    number: "/01/",
    title: "Antydieta",
    text: "Nie dzielę jedzenia na dobre i złe. Nie dostaniesz ode mnie jadłospisu ani listy zakazów.",
  },
  {
    number: "/02/",
    title: "Body-inclusive",
    text: "Każde ciało jest tu mile widziane. Rozmiar, kształt czy wiek nie decydują o tym, czy zasługujesz na wsparcie.",
  },
  {
    number: "/03/",
    title: "Bez oceniania",
    text: "Cokolwiek cię tu sprowadziło, jest w porządku. Pracujemy w twoim tempie — nie ma mety, do której musisz zdążyć.",
  },
  {
    number: "/04/",
    title: "Wolność zamiast kontroli",
    text: "Pracujemy z przyczyną — nie tylko z tym, co jesz, ale dlaczego. Celem jest spokój, a nie kolejne zasady.",
  },
];

/**
 * O mnie — "Section my approach" (desktop 2747:12253, mobile 2748:14510).
 * Four "Card problem" cards (UI KIT) without the eyebrow. The principle name is the <h3>.
 */
export function AboutApproach() {
  return (
    <GridSection className="bg-bg-brand" aria-labelledby="about-approach-title">
      <GridRow index={1} className="h-10 lg:h-row" aria-hidden="true" />
      <HLine index={1} />

      <GridRow index={2}>
        <div
          data-grid-reveal=""
          className="flex flex-col gap-s px-s py-l text-text-inverse lg:flex-row lg:items-end lg:gap-gap-5xl lg:p-3xl"
        >
          <h2 id="about-approach-title" className="type-h2 lg:flex-1">
            Moje podejście
          </h2>
          <p className="type-body-l lg:w-[420px] lg:shrink-0">
            Cztery zasady, na których opiera się każda nasza rozmowa.
          </p>
        </div>
      </GridRow>
      <HLine index={3} />

      <GridRow index={3}>
        <div className="flex flex-col lg:grid lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
          {principles.map((item, i) => (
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
                <CardText className="lg:mt-2xs">{item.text}</CardText>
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
