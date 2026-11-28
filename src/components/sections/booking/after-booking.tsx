import { Card, CardNumber, CardText } from "@/components/ui/card";
import { GridRow, GridSection, HLine, VLine } from "@/components/ui/grid-lines";

const steps = [
  {
    number: "/01/",
    title: "Potwierdzenie",
    text: "Dostajesz mail z potwierdzeniem, linkiem do spotkania (Zoom lub Google Meet) i krótką ankietą — opcjonalną.",
  },
  {
    number: "/02/",
    title: "Przypomnienia",
    text: "Automatyczne przypomnienia 24 godziny i 1 godzinę przed sesją.",
  },
  {
    number: "/03/",
    title: "Sesja",
    text: "Spotykamy się online. Rozmawiamy. Bez testów, bez ważenia, bez oceniania.",
  },
];

/** "Section after booking" (desktop 2765:29848, mobile 2766:32889): three steps on brand green. */
export function BookingAfter() {
  return (
    <GridSection className="bg-bg-brand">
      <GridRow index={0} className="h-10 lg:h-row" aria-hidden="true" />
      <HLine index={1} />

      <GridRow index={1}>
        <div
          data-grid-reveal=""
          className="flex flex-col gap-s px-s py-l text-text-inverse lg:flex-row lg:items-end lg:gap-gap-5xl lg:p-3xl"
        >
          <h2 className="type-h2 lg:flex-1">Co dzieje się po rezerwacji</h2>
          <p className="type-body-l lg:w-[420px] lg:shrink-0">
            Od rezerwacji do pierwszej rozmowy — wszystko jest proste i przewidywalne.
          </p>
        </div>
      </GridRow>
      <HLine index={2} />

      <GridRow index={2}>
        <div className="flex flex-col lg:grid lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
          {steps.map((step, i) => (
            <div key={step.number} className="contents">
              {i > 0 && (
                <>
                  <HLine index={3 + i} className="lg:hidden" />
                  <VLine index={3} className="hidden lg:block" />
                </>
              )}
              <Card
                data-grid-reveal=""
                style={{ "--i": 3 + i } as React.CSSProperties}
                className="h-full"
              >
                <CardNumber>{step.number}</CardNumber>
                <h3 className="type-h3 text-text-inverse">{step.title}</h3>
                <CardText className="lg:mt-2xs">{step.text}</CardText>
              </Card>
            </div>
          ))}
        </div>
      </GridRow>
      <HLine index={6} />
      <GridRow index={6} className="h-10 lg:h-row" aria-hidden="true" />
    </GridSection>
  );
}
