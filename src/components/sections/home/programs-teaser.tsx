/* eslint-disable @next/next/no-img-element -- SVG illustrations */
import { Fragment } from "react";
import { Button, type ButtonVariant } from "@/components/ui/button";
import { GridRow, GridSection, HLine, VLine } from "@/components/ui/grid-lines";
import { Icon } from "@/components/ui/icon";
import { TextLink } from "@/components/ui/text-link";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/site";

/* ---------- Program data (reuse it on /programy) ---------- */

export type ProgramSlug = "konsultacja" | "start-4" | "program-8";

export type Program = {
  slug: ProgramSlug;
  /** Small line above the card, e.g. "/01/ Jedna rozmowa. Bez zobowiązań". */
  tagline: string;
  name: string;
  /** Length and rhythm of the sessions. */
  duration: string;
  price: string;
  priceNote: string;
  /** Saving compared with single sessions (packages only). */
  saving?: string;
  features: string[];
  cta: { label: string; variant: ButtonVariant };
  /** Booking page with the program preselected. */
  href: string;
  illustration: { src: string; width: number; height: number };
  /** Card background (Figma "Card program" variants). */
  tone: "surface" | "accent" | "accent-subtle";
};

const bookingHref = (slug: ProgramSlug) => `${routes.booking}?program=${slug}`;

export const programs: Program[] = [
  {
    slug: "konsultacja",
    tagline: "/01/ Jedna rozmowa. Bez zobowiązań",
    name: "Pierwsza konsultacja",
    duration: "do 90 minut · jednorazowo",
    price: "270 zł",
    priceNote: "jednorazowo",
    features: [
      "Opowiedz, co cię tu sprowadza",
      "Zadaj wszystkie pytania",
      "Wyjdź z jasnym kolejnym krokiem",
    ],
    // CTA ladder (Figma note 2696:550): the only full lime button.
    cta: { label: "Umów konsultację", variant: "accent" },
    href: bookingHref("konsultacja"),
    illustration: { src: "/images/programs/program-1.svg", width: 45, height: 22 },
    tone: "surface",
  },
  {
    slug: "start-4",
    tagline: "/02/ Najczęściej wybierany",
    name: "Start — 4 sesje",
    duration: "pierwsza do 90 min, kolejne 50 min · co tydzień",
    price: "760 zł",
    priceNote: "za 4 sesje",
    saving: "80 zł mniej niż sesje kupowane osobno",
    features: [
      "Mapa twoich schematów jedzenia i emocji",
      "Praktyczne narzędzia do użycia od razu",
      "Wsparcie i materiały między sesjami",
    ],
    cta: { label: "Wybieram program", variant: "primary" },
    href: bookingHref("start-4"),
    illustration: { src: "/images/programs/program-2.svg", width: 45, height: 46 },
    tone: "accent",
  },
  {
    slug: "program-8",
    tagline: "/03/ Dla głębszej zmiany",
    name: "Program 8-tygodniowy",
    duration: "8 × 50 min · co tydzień",
    price: "1 390 zł",
    priceNote: "lub 2 raty po 695 zł",
    saving: "130 zł mniej niż sesje kupowane osobno",
    features: [
      "Pełna analiza: jedzenie, emocje, ciało, ruch",
      "Praca nad przyczynami, nie objawami",
      "Narzędzia behawioralne dopasowane do ciebie",
      "Materiały i ćwiczenia między sesjami",
      "Podsumowanie z planem na dalej",
    ],
    cta: { label: "Wybieram program", variant: "secondary" },
    href: bookingHref("program-8"),
    illustration: { src: "/images/programs/program-3.svg", width: 45, height: 63 },
    tone: "accent-subtle",
  },
];

const toneClass: Record<Program["tone"], string> = {
  surface: "bg-bg-surface",
  accent: "bg-bg-accent",
  "accent-subtle": "bg-bg-accent-subtle",
};

/* ---------- Card ---------- */

/** Figma "Card program" (2729:11204). */
export function ProgramCard({ program, className }: { program: Program; className?: string }) {
  return (
    <article
      className={cn(
        "flex w-full flex-col gap-gap-3xl rounded-xs p-m lg:min-h-[652px] lg:gap-gap-2xl",
        toneClass[program.tone],
        className,
      )}
    >
      <div className="flex flex-col gap-gap-4xl lg:gap-gap-3xl">
        <div className="flex items-start justify-between gap-s">
          <p className="type-h6 text-text-primary">{program.tagline}</p>
          <span className="flex size-16 shrink-0 items-center justify-center">
            <img
              src={program.illustration.src}
              alt=""
              width={program.illustration.width}
              height={program.illustration.height}
            />
          </span>
        </div>

        <div className="flex flex-col gap-s">
          <h3 className="type-h3 text-text-primary">{program.name}</h3>
          <p className="flex items-center gap-2xs type-body-s text-text-primary">
            <Icon name="clock" className="text-icon-brand" />
            <span className="flex-1">{program.duration}</span>
          </p>
          <div className="flex items-baseline gap-2xs whitespace-nowrap">
            <p className="type-h4 text-text-primary">{program.price}</p>
            <p className="type-caption text-text-brand">{program.priceNote}</p>
          </div>
          {program.saving && <p className="type-body-strong-s text-text-brand">{program.saving}</p>}
        </div>
      </div>

      <hr className="border-border-grid" />

      <ul className="flex flex-col gap-2xs lg:flex-1">
        {program.features.map((feature) => (
          <li key={feature} className="flex items-center gap-2xs">
            <span
              aria-hidden="true"
              className="inline-flex size-6 shrink-0 items-center justify-center rounded-pill bg-bg-brand text-icon-accent"
            >
              <Icon name="check" size={16} />
            </span>
            <span className="flex-1 type-body text-text-primary">{feature}</span>
          </li>
        ))}
      </ul>

      <Button href={program.href} variant={program.cta.variant} size="md" className="w-full">
        {program.cta.label}
      </Button>
    </article>
  );
}

/* ---------- Section ---------- */

type HomeProgramsTeaserProps = {
  /** Id of the <section> (anchor target, e.g. "Zobacz programy" on /programy). */
  id?: string;
  /** <h2> text. Default: the Home heading. */
  title?: React.ReactNode;
  /** Text next to the heading. Default: the Home lead (Phone and Desktop copy differ). */
  lead?: React.ReactNode;
  /** Cards to show. Default: `programs` (the Home cards). */
  items?: Program[];
  /** Main line of the quiz helper row. */
  helperText?: React.ReactNode;
  /** Small line about prices and payments in the quiz helper row. */
  helperNote?: React.ReactNode;
};

const homeLead = (
  <>
    {/* The copy differs between the Phone and Desktop mockups. */}
    <span className="lg:hidden">
      Od jednej konsultacji do 8-tygodniowego programu — wybierz to, co pasuje do twojego momentu.
    </span>
    <span className="hidden lg:inline">
      Od jednej rozmowy do 8-tygodniowego programu. Wybierz to, co pasuje do twojego momentu.
    </span>
  </>
);

/**
 * Home — "Section Programs Teaser" (desktop 2652:540, mobile 2658:483).
 * /programy reuses it (2736:8646) with its own heading, lead, cards and helper texts.
 */
export function HomeProgramsTeaser({
  id,
  title = "Trzy sposoby wspólnej pracy",
  lead = homeLead,
  items = programs,
  helperText = "Nie wiesz, która opcja jest dla ciebie? Quiz pomoże to ustalić — 2 minuty, bez rejestracji.",
  helperNote = "Ceny w zł · BLIK, karta lub przelew · pakiety można opłacić w ratach",
}: HomeProgramsTeaserProps = {}) {
  const titleId = id ? `${id}-title` : "programs-teaser-title";
  return (
    <GridSection id={id} className="bg-bg-brand" aria-labelledby={titleId}>
      <GridRow index={1} className="h-10 lg:h-row" aria-hidden="true" />
      <HLine index={1} />

      {/* Heading */}
      <GridRow index={2}>
        <div
          data-grid-reveal=""
          className="flex flex-col gap-s p-s text-text-inverse lg:flex-row lg:flex-wrap lg:items-end lg:justify-between lg:gap-x-gap-5xl lg:gap-y-l lg:p-3xl"
        >
          <h2 id={titleId} className="type-h2 lg:min-w-[280px] lg:flex-1">
            {title}
          </h2>
          <p className="type-body lg:w-[420px] lg:type-body-l">{lead}</p>
        </div>
      </GridRow>
      <HLine index={3} />

      {/* Cards: one column on Phone, three columns from lg */}
      <GridRow index={3}>
        <div className="flex flex-col lg:grid lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
          {items.map((program, i) => (
            <Fragment key={program.slug}>
              {i > 0 && (
                <>
                  <HLine index={4 + i} className="lg:hidden" />
                  <VLine index={4} className="hidden lg:block" />
                </>
              )}
              <div
                data-grid-reveal=""
                className="flex p-3xs"
                style={{ "--i": i } as React.CSSProperties}
              >
                <ProgramCard program={program} />
              </div>
            </Fragment>
          ))}
        </div>
      </GridRow>
      <HLine index={6} />

      {/* Quiz hint: CTA level 2 is a text link here (note 2696:550) */}
      <GridRow index={6}>
        <div
          data-grid-reveal=""
          className="flex flex-col gap-xs p-s lg:min-h-[110px] lg:flex-row lg:items-center lg:justify-between lg:gap-l lg:px-3xl lg:py-xl"
        >
          <div className="flex flex-col gap-xs text-text-inverse lg:gap-3xs">
            <p className="type-body-l">{helperText}</p>
            <p className="-order-1 type-caption lg:order-none">{helperNote}</p>
          </div>
          <TextLink
            href={routes.quiz}
            tone="light"
            arrow
            className="self-start text-text-accent! lg:self-auto"
          >
            Zrób quiz
          </TextLink>
        </div>
      </GridRow>
      <HLine index={7} />
      <GridRow index={7} className="h-10 lg:h-row" aria-hidden="true" />
    </GridSection>
  );
}
