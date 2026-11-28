import Link from "next/link";
import { programs } from "@/components/sections/home/programs-teaser";
import { personas } from "@/components/sections/home/quiz-ticker";
import { Button } from "@/components/ui/button";
import { HLine } from "@/components/ui/grid-lines";
import { routes } from "@/lib/site";
import { quizResults } from "./quiz-data";
import { QuizPersonaVisual } from "./quiz-parts";
import type { QuizPersonaId } from "./scoring";

/** „Quiz recommendation” (UI KIT 2775:3833). */
function QuizRecommendation({ title, text }: { title: string; text: string }) {
  return (
    <div className="flex flex-col gap-xs rounded-l border border-border-accent bg-bg-accent-subtle p-l">
      <p className="type-h6 text-text-brand">Polecane dla ciebie</p>
      <h2 className="type-h5 text-text-primary">{title}</h2>
      <p className="type-body text-text-secondary">{text}</p>
    </div>
  );
}

/** Result screen (desktop 2776:41843, mobile 2776:43659). */
export function QuizResultView({
  persona,
  headingRef,
  headingId,
  onEmail,
}: {
  persona: QuizPersonaId;
  headingRef: React.Ref<HTMLHeadingElement>;
  headingId: string;
  onEmail: () => void;
}) {
  const result = quizResults[persona];
  const name = personas.find((p) => p.id === persona)!.name;
  const program = programs.find((p) => p.slug === result.program)!;

  return (
    <div className="flex flex-col gap-gap-2xl">
      {/* Mobile: the persona card is part of the flow. Desktop: it is in the left panel. */}
      <QuizPersonaVisual persona={persona} showName className="lg:hidden" />

      <div className="flex flex-col gap-s">
        <p className="type-h6 text-text-brand">Twój wynik</p>
        <h1
          id={headingId}
          ref={headingRef}
          tabIndex={-1}
          className="type-h3 text-text-primary outline-none"
        >
          Twój typ relacji z jedzeniem — <span className="text-text-brand">{name}</span>
        </h1>
        <div className="flex flex-col gap-xs type-body text-text-secondary">
          <p>{result.paragraphs[0]}</p>
          <p>{result.paragraphs[1]}</p>
        </div>
      </div>

      <QuizRecommendation title={program.name} text={result.reason} />

      <div className="flex flex-col items-center gap-s lg:flex-row lg:gap-l">
        <Button
          href={`${routes.booking}?program=${program.slug}`}
          variant="primary"
          size="lg"
          className="w-full lg:w-auto"
        >
          Umów konsultację
        </Button>
        <Link
          href={`${routes.programs}#programy`}
          className="type-body-strong text-text-primary underline decoration-1 underline-offset-4 hover:text-text-brand"
        >
          Zobacz program →
        </Link>
      </div>

      <HLine />

      <div className="flex flex-col gap-s lg:flex-row lg:items-center lg:gap-l">
        <p className="type-body text-text-primary lg:flex-1">
          Chcesz dostać wynik mailem razem z 7-dniowym przewodnikiem?
        </p>
        <Button variant="secondary" size="lg" className="w-full lg:w-auto" onClick={onEmail}>
          Tak, wyślij
        </Button>
      </div>

      <p className="type-caption text-text-muted">
        To nie jest diagnoza. Quiz pomaga zrozumieć sytuację i wybrać pierwszy krok.
      </p>
    </div>
  );
}
