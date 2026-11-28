/* eslint-disable @next/next/no-img-element -- SVG illustrations */
import { Button } from "@/components/ui/button";
import { GridRow, GridSection, HLine, PaddingRow, VLine } from "@/components/ui/grid-lines";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/site";

export type PersonaId =
  "jedzenie-na-emocje" | "na-rozdrozu" | "weteranka-diet" | "na-wojnie-z-cialem" | "a-moze-ty";

export type Persona = {
  id: PersonaId;
  name: string;
  /** Short description for the quiz result page. */
  text: string;
  /** SVG illustration, 233×260 (the "Ilustration" frame of the Figma card). */
  illustration: string;
  /** "accent" = lime card ("A może ty?"), "dark" = the other cards. */
  tone: "dark" | "accent";
};

/**
 * The quiz personas (Figma UI KIT component "Card persona", 2729:4301).
 * Order = the mobile ticker order. The quiz result page reuses this list.
 * TODO: the short text for each persona is not in Figma yet. Ask the client.
 */
export const personas: readonly Persona[] = [
  {
    id: "jedzenie-na-emocje",
    name: "Jedzenie na emocje",
    text: "",
    illustration: "/images/personas/jedzenie-na-emocje.svg",
    tone: "dark",
  },
  {
    id: "na-rozdrozu",
    name: "Na rozdrożu",
    text: "",
    illustration: "/images/personas/na-rozdrozu.svg",
    tone: "dark",
  },
  {
    id: "weteranka-diet",
    name: "Weteranka diet",
    text: "",
    illustration: "/images/personas/weteranka-diet.svg",
    tone: "dark",
  },
  {
    id: "na-wojnie-z-cialem",
    name: "Na wojnie z ciałem",
    text: "",
    illustration: "/images/personas/na-wojnie-z-cialem.svg",
    tone: "dark",
  },
  {
    id: "a-moze-ty",
    name: "A może ty?",
    text: "",
    illustration: "/images/personas/a-moze-ty.svg",
    tone: "accent",
  },
];

const byId = (id: PersonaId) => personas.find((p) => p.id === id)!;

/** Desktop columns, as in the mockup. */
const columnUp = (["na-rozdrozu", "weteranka-diet", "a-moze-ty"] as const).map(byId);
const columnDown = (["jedzenie-na-emocje", "na-wojnie-z-cialem"] as const).map(byId);

/**
 * Persona card. Mobile 203×238, desktop 265×340 (scales down in narrow columns).
 * The name is a <p>: cards are decoration, not headings.
 */
export function PersonaCard({ persona, className }: { persona: Persona; className?: string }) {
  const accent = persona.tone === "accent";
  return (
    <div
      className={cn(
        "flex h-[238px] w-[203px] flex-col justify-between overflow-hidden p-xs",
        "lg:aspect-[265/340] lg:h-auto lg:w-full lg:px-s lg:pt-s lg:pb-m",
        accent ? "bg-bg-accent" : "bg-bg-inverse",
        className,
      )}
    >
      <div className="flex h-[182px] justify-center lg:aspect-[233/260] lg:h-auto lg:w-full">
        <img
          src={persona.illustration}
          alt=""
          width={233}
          height={260}
          loading="lazy"
          className="h-full w-auto max-w-none"
        />
      </div>
      <p
        className={cn(
          "type-title-s whitespace-nowrap",
          accent ? "text-text-on-accent" : "text-text-accent",
        )}
      >
        {persona.name}
      </p>
    </div>
  );
}

/** Track with the list twice, so translate(-50%) loops without a jump. */
function TickerTrack({
  items,
  direction,
  className,
}: {
  items: readonly Persona[];
  direction: "left" | "up" | "down";
  className?: string;
}) {
  const vertical = direction !== "left";
  return (
    <div
      data-direction={direction}
      className={cn("quiz-ticker-track flex", vertical ? "flex-col" : "w-max", className)}
    >
      {[0, 1].map((copy) =>
        items.map((persona) => (
          <div key={`${copy}-${persona.id}`} className={vertical ? "pb-s" : "pr-2xs"}>
            <PersonaCard persona={persona} />
          </div>
        )),
      )}
    </div>
  );
}

function QuizCta({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col items-start gap-xs pt-2xs", className)}>
      {/* CTA ladder: a quiz button is allowed in this section. */}
      <Button href={routes.quiz} variant="secondary" size="md" className="w-full lg:w-[197px]">
        Zrób quiz
      </Button>
      <p className="type-caption text-text-inverse">Żadna odpowiedź nie jest zła.</p>
    </div>
  );
}

type HomeQuizProps = {
  /** Section heading. Home: „Sprawdź, czy to dla ciebie”. */
  title?: React.ReactNode;
  /** Text under the heading. */
  lead?: React.ReactNode;
};

/**
 * "Section quiz" with the persona ticker (Home 2652:812, mobile 2659:238).
 * Subpages reuse it with their own title and lead.
 */
export function HomeQuiz({
  title = "Sprawdź, czy to dla ciebie",
  lead = "8 pytań · 2 minuty · wynik od razu, bez rejestracji i bez oceniania.",
}: HomeQuizProps = {}) {
  return (
    <GridSection className="bg-bg-brand">
      <div className="lg:hidden">
        <GridRow index={1} className="h-10" aria-hidden="true" />
      </div>
      <div className="hidden lg:block">
        <PaddingRow index={1} />
      </div>
      <HLine index={2} />

      <GridRow index={2}>
        <div className="flex flex-col lg:grid lg:h-[640px] lg:grid-cols-[777fr_auto_620fr]">
          <div
            data-grid-reveal=""
            className="flex flex-col justify-center gap-s px-s py-l lg:gap-l lg:pr-5xl lg:pl-4xl lg:py-[56px]"
          >
            <h2 className="type-h2 text-text-inverse">{title}</h2>
            <p className="type-body-l text-text-inverse">{lead}</p>
            <QuizCta className="hidden lg:flex" />
          </div>

          <HLine index={3} className="lg:hidden" />
          <VLine index={3} className="hidden lg:block" />

          {/* Decoration: hidden from screen readers, cards are not links. */}
          <div
            aria-hidden="true"
            className="quiz-ticker h-[246px] overflow-hidden p-3xs lg:grid lg:h-full lg:grid-cols-[minmax(0,265px)_minmax(0,265px)] lg:gap-x-[41px] lg:p-0 lg:pl-xs"
          >
            <TickerTrack items={personas} direction="left" className="lg:hidden" />
            <TickerTrack items={columnUp} direction="up" className="hidden lg:flex" />
            <TickerTrack items={columnDown} direction="down" className="hidden lg:flex" />
          </div>

          <HLine index={4} className="lg:hidden" />
          <div className="px-s pt-s pb-l lg:hidden">
            <QuizCta />
          </div>
        </div>
      </GridRow>
      {/* Mobile: line, then padding. Desktop: padding, then line. */}
      <HLine index={5} className="lg:hidden" />
      <div className="lg:hidden">
        <GridRow index={5} className="h-10" aria-hidden="true" />
      </div>
      <div className="hidden lg:block">
        <PaddingRow index={5} />
      </div>
      <HLine index={6} className="hidden lg:block" />
    </GridSection>
  );
}
