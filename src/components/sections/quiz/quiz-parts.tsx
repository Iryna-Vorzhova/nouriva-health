/* eslint-disable @next/next/no-img-element -- SVG decoration */
import { PersonaCard, personas, type PersonaId } from "@/components/sections/home/quiz-ticker";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";

/* ---------- Quiz progress (UI KIT 2775:3832) ---------- */

/** 8 segments + „Pytanie N z 8”. The segments are decoration; the text says the step. */
export function QuizProgress({
  step,
  total,
  className,
}: {
  step: number;
  total: number;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-xs", className)}>
      <div aria-hidden="true" className="flex gap-3xs">
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className={cn(
              "h-1 flex-1 rounded-pill transition-colors duration-300",
              i < step ? "bg-bg-brand" : "bg-border-grid",
            )}
          />
        ))}
      </div>
      <p className="type-caption text-text-secondary">
        Pytanie {step} z {total}
      </p>
    </div>
  );
}

/* ---------- Quiz answer (UI KIT 2775:3687: Default / Hover / Selected) ---------- */

type QuizAnswerOptionProps = Omit<React.ComponentProps<"button">, "children"> & {
  label: string;
  selected: boolean;
};

/**
 * One answer. A `role="radio"` button inside a `role="radiogroup"`:
 * the group handles arrow keys (roving tabindex), Enter/Space choose.
 */
export function QuizAnswerOption({ label, selected, className, ...props }: QuizAnswerOptionProps) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      className={cn(
        "group/answer flex min-h-16 w-full items-center gap-s rounded-l border px-l py-2xs text-left type-body-m transition-colors duration-200",
        selected
          ? "border-bg-brand bg-bg-brand text-text-inverse"
          : "border-border-default bg-bg-page text-text-primary hover:border-text-primary hover:bg-bg-surface",
        className,
      )}
      {...props}
    >
      <span className="min-w-0 flex-1">{label}</span>
      <span
        aria-hidden="true"
        className={cn(
          "size-5 shrink-0 rounded-pill transition-colors duration-200",
          selected
            ? "bg-bg-accent"
            : "border-[1.5px] border-border-default group-hover/answer:border-text-primary",
        )}
      />
    </button>
  );
}

/* ---------- Close (×) ---------- */

/**
 * 24px cross in a 44px hit area (Figma "Close"). Figma uses bg/placeholder (1.5:1);
 * we use the ink colour for WCAG 3:1, as in the mobile menu.
 */
export function QuizCloseButton({ className, ...props }: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      aria-label="Zamknij quiz"
      className={cn(
        "group/close relative -m-2.5 inline-flex size-11 shrink-0 items-center justify-center rounded-pill",
        className,
      )}
      {...props}
    >
      {["rotate-45", "-rotate-45"].map((rotate) => (
        <span
          key={rotate}
          aria-hidden="true"
          className={cn(
            "absolute h-[1.5px] w-4 bg-icon-primary transition-colors group-hover/close:bg-text-brand",
            rotate,
          )}
        />
      ))}
    </button>
  );
}

/* ---------- Visuals ---------- */

const personaById = (id: PersonaId) => personas.find((p) => p.id === id)!;

/**
 * The Home "Card persona", scaled up like in the quiz frames:
 * mobile card 203×238 → 240 wide (result screen), desktop card 265×340 → 424×544
 * (318×408 between 1024 and 1279 px). Question screens hide the name.
 */
export function QuizPersonaVisual({
  persona,
  showName,
  className,
}: {
  persona: PersonaId;
  showName: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "h-[281px] w-[240px] shrink-0 lg:h-[408px] lg:w-[318px] xl:h-[544px] xl:w-[424px]",
        className,
      )}
    >
      <div
        className={cn(
          "origin-top-left scale-[1.1823] lg:w-[265px] lg:scale-[1.2] xl:scale-[1.6]",
          !showName && "[&_p]:invisible",
        )}
      >
        <PersonaCard persona={personaById(persona)} />
      </div>
    </div>
  );
}

/**
 * Mail preview from the e-mail step (desktop 2776:43049). Built at 1× from tokens,
 * then scaled to 0.85 like in Figma (0.7 between 1024 and 1279 px). Decoration only.
 */
export function QuizMailPreview({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("h-[264px] w-[374px] shrink-0 xl:h-[320px] xl:w-[454px]", className)}
    >
      <div className="relative h-[377px] w-[534px] origin-top-left scale-[0.7] overflow-hidden rounded-[21px] border border-border-default bg-bg-page xl:scale-[0.85]">
        <img
          src="/images/quiz/mail-window-bar.svg"
          alt=""
          width={534}
          height={43}
          className="absolute top-0 left-0"
        />
        <div className="absolute top-[61px] left-[56px] flex w-[390px] flex-col gap-2xs text-text-primary">
          <p className="type-h6">Od: Iryna · Nouriva Health</p>
          <p className="type-h4">Dzień 1: Pytanie, którego nie zadała ci żadna dieta.</p>
        </div>
        <div className="absolute top-[175px] left-[53px] flex w-[449px] flex-col gap-[11px]">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="h-[21px] rounded-xs bg-bg-accent-subtle" />
          ))}
        </div>
        <span className="absolute top-[302px] left-[32px] inline-flex h-12 items-center gap-2xs pr-m pl-l type-button text-text-brand">
          Przeczytaj dzisiejszy mail
          <Icon name="arrow-right" />
        </span>
      </div>
    </div>
  );
}
