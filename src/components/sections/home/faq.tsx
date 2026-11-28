import { Accordion, type AccordionItem } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { GridRow, GridSection, HLine, VLine } from "@/components/ui/grid-lines";
import { contact } from "@/lib/site";

// Questions and the first answer: copied from Figma.
// TODO: Figma has text only for the first answer (the other answer layers are empty
// and hidden). Ask the client for answers 2–6.
const homeFaq: AccordionItem[] = [
  {
    question: "Czy mój problem jest wystarczająco poważny, żeby szukać pomocy?",
    answer:
      "Tak. Nie musisz być w kryzysie, żeby zasługiwać na wsparcie. Jeśli relacja z jedzeniem zajmuje dużo miejsca w twojej głowie i trudno sobie z nią poradzić — to wystarczający powód, żeby o tym porozmawiać.",
  },
  { question: "Jak wygląda pierwsza sesja?", answer: "" },
  { question: "Czy będę musiała liczyć kalorie albo trzymać się jadłospisu?", answer: "" },
  { question: "Ile to kosztuje?", answer: "" },
  { question: "Jak długo będziemy pracować?", answer: "" },
  { question: "Czym różnisz się od psychologa? Z czym nie pracujesz?", answer: "" },
];

type HomeFaqProps = {
  /** Questions and answers. Default: the Home questions. */
  items?: AccordionItem[];
  /** Text next to the heading. */
  lead?: React.ReactNode;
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
          <h2 className="type-h2 lg:min-w-[280px] lg:flex-1">O co często pytacie</h2>
          <p className="type-body lg:w-[420px] lg:type-body-l">{lead}</p>
        </div>
      </GridRow>
      <HLine index={2} />

      {/* Phone: accordion, line, mail box. Desktop: mail box | accordion. */}
      <GridRow index={2}>
        <div className="flex flex-col lg:grid lg:grid-cols-[354px_auto_1fr]">
          <div data-grid-reveal="" className="p-3xs lg:order-3 lg:p-0">
            <Accordion items={items} defaultOpen={0} headingLevel="h3" tone="light" />
          </div>
          <HLine index={3} className="lg:hidden" />
          <VLine index={3} className="hidden lg:order-2 lg:block" />
          <div className="p-3xs lg:order-1">
            <div
              data-grid-reveal=""
              className="flex flex-col gap-8 rounded-xs bg-bg-inverse p-m text-text-inverse"
            >
              <div className="flex flex-col gap-s">
                <p className="type-h5">Masz inne pytanie?</p>
                <p className="type-body">Napisz — odpowiem w ciągu 48 godzin.</p>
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
