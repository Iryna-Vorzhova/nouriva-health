import { Fragment } from "react";
import { GridRow, GridSection, HLine } from "@/components/ui/grid-lines";

const stages = [
  {
    number: "/01/",
    title: "Początek",
    text: "Od najmłodszych lat nie lubiłam swojego ciała. Pierwsze słowa, które przychodziły mi do głowy, gdy myślałam o sobie, nie były życzliwe. W ostatniej klasie gimnazjum zaczęłam się odchudzać — i w ciągu roku zamieniło się to w zaburzenie odżywiania.",
  },
  {
    number: "/02/",
    title: "Błędne koło",
    text: "Od poniedziałku do piątku trzymałam restrykcyjną dietę, a w weekendy traciłam kontrolę. Co tydzień obiecywałam sobie, że „od poniedziałku” będzie inaczej. Zajadałam stres i emocje, których nie umiałam rozpoznać.",
  },
  {
    number: "/03/",
    title: "Dno",
    text: "Po latach nieprzepracowane problemy dały o sobie znać — najpierw kłopoty hormonalne, potem poważne problemy z jelitami. Wizyty u lekarzy kończyły się bez diagnozy albo komentarzem, że „to tylko stres”. Traciłam nadzieję.",
  },
  {
    number: "/04/",
    title: "Punkt zwrotny",
    text: "Przełom przyszedł, gdy zdiagnozowano u mnie niedobór oksydazy diaminowej (DAO). Zmieniłam dietę, zaczęłam terapię i przez kilka miesięcy powoli wracałam do siebie. Najtrudniejsze nie było jedzenie — tylko przyznanie się, że mam zaburzenie odżywiania.",
  },
  {
    number: "/05/",
    title: "Dziś",
    text: "Wygrałam tę walkę, pracując nad przyczynami — z terapeutką oraz dzięki wiedzy ze studiów, książek i szkoleń. Dziś zamieniam własne doświadczenie w pomoc dla innych. Wiem, z czym się zmagasz — nie z podręcznika, ale z życia.",
  },
];

/**
 * O mnie — "Section my journey" (desktop 2747:15686, mobile 2748:17203).
 * Five "Timeline item" rows: two columns on desktop, one on mobile.
 */
export function AboutJourney() {
  return (
    <GridSection aria-labelledby="about-journey-title">
      <GridRow index={1} className="h-10 lg:h-row" aria-hidden="true" />
      <HLine index={1} />

      <GridRow index={2}>
        <div
          data-grid-reveal=""
          className="flex flex-col gap-s p-s text-text-primary lg:flex-row lg:items-end lg:gap-gap-5xl lg:p-3xl"
        >
          <h2 id="about-journey-title" className="type-h2 lg:flex-1">
            Moja droga
          </h2>
          <p className="type-body-l lg:w-[420px] lg:shrink-0">
            Pełna historia — od pierwszej diety do miejsca, w którym jestem dziś.
          </p>
        </div>
      </GridRow>
      <HLine index={3} />

      {stages.map((stage, i) => (
        <Fragment key={stage.number}>
          <GridRow index={3 + i}>
            <div
              data-grid-reveal=""
              className="flex flex-col gap-2xs px-s py-l text-text-primary lg:flex-row lg:gap-gap-5xl lg:p-3xl"
            >
              <div className="flex flex-col gap-2xs lg:w-[420px] lg:shrink-0">
                <p className="type-label text-text-brand">{stage.number}</p>
                <h3 className="type-h3">{stage.title}</h3>
              </div>
              <p className="type-body lg:type-body-l lg:flex-1">{stage.text}</p>
            </div>
          </GridRow>
          <HLine index={4 + i} />
        </Fragment>
      ))}

      {/* Desktop: the promise section follows right after the line. */}
      <div className="lg:hidden">
        <GridRow index={9} className="h-10" aria-hidden="true" />
      </div>
    </GridSection>
  );
}
