import type { Metadata } from "next";
import { HomeCta } from "@/components/sections/home/cta-star";
import { HomeFaq } from "@/components/sections/home/faq";
import { HomeProgramsTeaser } from "@/components/sections/home/programs-teaser";
import { HomeQuiz } from "@/components/sections/home/quiz-ticker";
import { ProgramsHowWeWork } from "@/components/sections/programs/how-we-work";
import { pricingPrograms } from "@/components/sections/programs/pricing-data";
import { ProgramsWhatCanChange } from "@/components/sections/programs/what-can-change";
import { PageHero } from "@/components/sections/shared/page-hero";
import type { AccordionItem } from "@/components/ui/accordion";
import { contact } from "@/lib/site";
import heroImage from "../../../../public/videos/programy-hero-poster.webp";
import { JsonLd } from "@/components/seo/json-ld";
import { pageMetadata, programsJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Programy i cennik",
  description:
    "Trzy sposoby, by zacząć pracę nad relacją z jedzeniem: pierwsza konsultacja (270 zł), Start — 4 sesje (760 zł) i Program 8-tygodniowy (1 390 zł). Wszystko online.",
  path: "/programy",
});

// Structured data: the programs with the prices shown on this page.
const programsLd = programsJsonLd(
  pricingPrograms.map((program) => ({
    name: program.name,
    price: program.price,
    // Skip the price note when the duration says the same („jednorazowo”).
    description: program.duration.includes(program.priceNote)
      ? program.duration
      : `${program.duration} · ${program.priceNote}`,
    url: program.href,
  })),
);

/** Id of the programs section (target of the hero button). */
const PROGRAMS_ID = "programy";

// Questions and answers 1, 2, 6, 7: copied from Figma (2736:8758).
// Answers 3, 4 and 5 were „[Odpowiedź do uzupełnienia]” in Figma; written for the portfolio
// project, consistent with the rest of the site (24 h rule from the booking page).
const programsFaq: AccordionItem[] = [
  {
    question: "Co jest w cenie?",
    answer: "Każda karta powyżej pokazuje dokładnie, co zawiera pakiet. Bez ukrytych dopłat.",
  },
  {
    question: "Ile trwa jedna sesja?",
    answer:
      "Pierwsza sesja trwa do 90 minut, kolejne 50 minut. Spotykamy się co tydzień, online — przez Zoom lub Google Meet.",
  },
  {
    question: "Czy mogę zmienić pakiet w trakcie?",
    answer: [
      "Tak. Jeśli zaczęłaś od pierwszej konsultacji i chcesz kontynuować, jej koszt odliczę od ceny pakietu Start albo Programu 8-tygodniowego.",
      "Możesz też w trakcie przejść ze Startu na Program 8-tygodniowy — zapłacisz tylko różnicę. Napisz do mnie, a ustalimy szczegóły.",
    ],
  },
  {
    question: "Jak przełożyć lub odwołać sesję?",
    answer:
      "Napisz do mnie mailem albo skorzystaj z linku w potwierdzeniu rezerwacji. Sesję możesz bezpłatnie przełożyć lub odwołać, jeśli dasz znać najpóźniej 24 godziny wcześniej. Przy późniejszym odwołaniu sesja przepada — chyba że wydarzyło się coś nagłego, wtedy zawsze porozmawiamy.",
  },
  {
    question: "Co, jeśli nie poczuję, że to dla mnie?",
    answer: [
      "To w porządku — dobra współpraca wymaga zaufania. Właśnie dlatego możesz zacząć od jednej konsultacji, bez zobowiązań.",
      "Jeśli po kilku sesjach pakietu uznasz, że to nie jest twoja droga, możesz zakończyć współpracę. Zwrócę koszt sesji, które się jeszcze nie odbyły. Jeśli zobaczę, że lepiej pomoże ci inny specjalista, powiem ci o tym otwarcie.",
    ],
  },
  {
    question: "Jak płacę? Czy można w ratach?",
    answer: "Płacisz BLIK-iem, kartą lub przelewem. Pakiety można opłacić w 2 ratach.",
  },
  {
    question: "Z czym nie pracuję?",
    answer:
      "Jestem dietetyczką kliniczną i psychodietetyczką — pracuję na styku żywienia i psychologii. Nie prowadzę psychoterapii. Jeśli w trakcie współpracy okaże się, że wsparcie terapeutyczne byłoby pomocne, powiem ci o tym otwarcie i pomogę znaleźć odpowiednią osobę.",
  },
];

/** „Programy i cennik” — Figma desktop 2736:8029, mobile 2739:9773. */
export default function ProgramsPage() {
  return (
    <>
      <JsonLd data={programsLd} />
      <PageHero
        video="/videos/programy-hero"
        eyebrow="Programy i cennik"
        title="Trzy sposoby, by zacząć pracę nad relacją z jedzeniem"
        image={heroImage}
        imageAlt="Kobieta na kanapie, widziana od tyłu, rozmawia z dietetyczką przez laptopa podczas sesji online"
        text="Każda droga wygląda inaczej. Możesz zacząć od jednej rozmowy — albo wybrać pełny program. Jeśli nie wiesz, zacznij od quizu."
        cta={{ label: "Zobacz programy", href: `#${PROGRAMS_ID}` }}
      />
      <HomeProgramsTeaser
        id={PROGRAMS_ID}
        title="Wybierz głębokość pracy"
        lead={
          <>
            Nie wiesz, który format jest dla ciebie? Napisz — każdą wiadomość czytam sama:{" "}
            <a
              href={`mailto:${contact.email}`}
              className="underline decoration-1 underline-offset-4 transition-colors hover:text-text-accent"
            >
              {contact.email}
            </a>
          </>
        }
        items={pricingPrograms}
        helperText="Nie wiesz, który format jest dla ciebie? Quiz pomoże to ustalić — 2 minuty, bez rejestracji."
        helperNote="Ceny w zł · płatność BLIK-iem, kartą lub przelewem · pakiety można opłacić w 2 ratach"
      />
      <ProgramsHowWeWork />
      <ProgramsWhatCanChange />
      <HomeFaq
        title="Zanim zdecydujesz"
        mailTitle="Nadal nie wiesz?"
        mailText="Napisz — każdą wiadomość czytam sama."
        tone="dark"
        items={programsFaq}
        lead="Pytania, które często padają przed rezerwacją. Jeśli twojego tu nie ma — napisz."
      />
      <HomeQuiz
        title="Nie wiesz, który pakiet wybrać?"
        lead="Zrób 2-minutowy quiz — 8 pytań, wynik od razu, bez rejestracji i bez oceniania."
      />
      <HomeCta />
    </>
  );
}
