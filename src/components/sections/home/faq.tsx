import Link from "next/link";
import { Accordion, type AccordionItem } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { GridRow, GridSection, HLine, VLine } from "@/components/ui/grid-lines";
import { contact, routes } from "@/lib/site";

// Questions from Figma (2652:795); answers 2–6 given by the client.
const linkClass =
  "font-medium text-text-brand underline underline-offset-4 hover:text-text-secondary";

const homeFaq: AccordionItem[] = [
  {
    question: "Czy mój problem jest wystarczająco poważny, żeby szukać pomocy?",
    answer:
      "Tak. Nie musisz być w kryzysie, żeby zasługiwać na wsparcie. Jeśli relacja z jedzeniem zajmuje dużo miejsca w twojej głowie i trudno sobie z nią poradzić — to wystarczający powód, żeby o tym porozmawiać.",
  },
  {
    question: "Jak wygląda pierwsza sesja?",
    answer:
      "To przede wszystkim rozmowa — do 90 minut, online przez Zoom lub Google Meet. Opowiadasz o sobie tyle, ile chcesz, w swoim tempie. Bez testów, bez ważenia, bez oceniania. Moim celem jest zrozumieć, gdzie jesteś i co jest dla ciebie najważniejsze.",
  },
  {
    question: "Czy będę musiała liczyć kalorie albo trzymać się jadłospisu?",
    answer:
      "Nie. Moje podejście nie opiera się na ograniczeniach ani gotowych planach. Pracujemy nad zrozumieniem twojej relacji z jedzeniem — a nie nad kontrolowaniem tego, co jesz.",
  },
  {
    question: "Ile to kosztuje?",
    answer: (
      <>
        Pierwsza konsultacja (do 90 minut) kosztuje 270 zł. Ceny pakietów znajdziesz na stronie{" "}
        <Link href={routes.programs} className={linkClass}>
          Programy i cennik
        </Link>
        .
      </>
    ),
  },
  {
    question: "Jak długo będziemy pracować?",
    answer:
      "To zależy od twoich potrzeb. Możemy zacząć od jednej sesji i sprawdzić, czy to dla ciebie, albo wybrać pakiet 4 lub 8 sesji na głębszą pracę. Nie ma minimalnego zobowiązania.",
  },
  {
    question: "Czym różnisz się od psychologa? Z czym nie pracujesz?",
    answer: (
      <>
        Jestem dietetyczką kliniczną i psychodietetyczką — pracuję na styku żywienia i psychologii.
        Nie prowadzę psychoterapii ani leczenia stanów, które wymagają opieki lekarskiej. Jeśli w
        trakcie pracy okaże się, że potrzebujesz takiego wsparcia, powiem ci o tym otwarcie i pomogę
        znaleźć odpowiednią osobę lub miejsce (zobacz:{" "}
        <Link href={routes.help} className={linkClass}>
          Gdzie szukać pomocy
        </Link>
        ).
      </>
    ),
  },
];

type HomeFaqProps = {
  /** Questions and answers. Default: the Home questions. */
  items?: AccordionItem[];
  /** Text next to the heading. */
  lead?: React.ReactNode;
  /** Section heading. */
  title?: React.ReactNode;
  /** Mail box texts. */
  mailTitle?: React.ReactNode;
  mailText?: React.ReactNode;
  /** Accordion colours: "dark" (Figma 2652:795: closed items brand, open item light). */
  tone?: "light" | "dark";
};

/**
 * "Section FAQ" (Home 2652:778, mobile 2659:64): heading, mail box and accordion.
 * Subpages (e.g. /programy) reuse it with their own questions.
 */
export function HomeFaq({
  items = homeFaq,
  lead = (
    <>
      <span className="hidden lg:inline">Najczęstsze pytania przed pierwszą sesją. </span>
      Jeśli nie znajdziesz tu odpowiedzi — napisz, chętnie pomogę.
    </>
  ),
  title = "O co często pytacie",
  mailTitle = "Masz inne pytanie?",
  mailText = "Napisz — odpowiem w ciągu 48 godzin.",
  tone = "dark",
}: HomeFaqProps = {}) {
  return (
    <GridSection className="bg-bg-accent-subtle">
      <GridRow index={0} className="h-10 lg:h-row" aria-hidden="true" />
      <HLine index={1} />

      {/* Tag line: h2 + lead */}
      <GridRow index={1}>
        <div
          data-grid-reveal=""
          className="flex flex-col gap-s p-s text-text-primary lg:flex-row lg:flex-wrap lg:items-end lg:gap-x-gap-5xl lg:gap-y-l lg:p-3xl"
        >
          <h2 className="type-h2 lg:min-w-[280px] lg:flex-1">{title}</h2>
          <p className="type-body lg:w-[420px] lg:type-body-l">{lead}</p>
        </div>
      </GridRow>
      <HLine index={2} />

      {/* Phone: accordion, line, mail box. Desktop: mail box | accordion. */}
      <GridRow index={2}>
        <div className="flex flex-col lg:grid lg:grid-cols-[354px_auto_1fr]">
          <div data-grid-reveal="" className="p-3xs lg:order-3 lg:p-0">
            <Accordion items={items} defaultOpen={0} headingLevel="h3" tone={tone} />
          </div>
          <HLine index={3} className="lg:hidden" />
          <VLine index={3} className="hidden lg:order-2 lg:block" />
          <div className="p-3xs lg:order-1">
            <div
              data-grid-reveal=""
              className="flex flex-col gap-8 rounded-xs bg-bg-inverse p-m text-text-inverse"
            >
              <div className="flex flex-col gap-s">
                <p className="type-h5">{mailTitle}</p>
                <p className="type-body">{mailText}</p>
              </div>
              <Button href={`mailto:${contact.email}`} variant="secondary" className="w-full">
                {contact.email}
              </Button>
            </div>
          </div>
        </div>
      </GridRow>
      <HLine index={4} />

      <GridRow index={4} className="h-6 lg:h-row" aria-hidden="true" />
    </GridSection>
  );
}
