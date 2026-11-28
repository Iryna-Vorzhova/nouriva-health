import { Suspense } from "react";
import { CheckItem } from "@/components/ui/checkbox";
import { GridRow, GridSection, HLine, PaddingRow } from "@/components/ui/grid-lines";
import { Icon } from "@/components/ui/icon";
import Link from "next/link";
import { routes } from "@/lib/site";
import { AddToCalendar } from "./add-to-calendar";
import { BookingHeroRows } from "./booking-hero";
import { bookingPrograms } from "./booking-programs";
import { formatLongDate, parseConfirmationQuery } from "./booking-types";
import { EXPECTATIONS_ID } from "./expectations";

type Query = Record<string, string | string[] | undefined>;

const nextSteps = [
  "Potwierdzenie i link do spotkania (Zoom lub Google Meet) są w twojej skrzynce",
  "Przypomnienia dostaniesz 24 godziny i 1 godzinę przed sesją",
  "Przed sesją wyślę krótką ankietę — wypełnienie jest opcjonalne",
];

/**
 * "Section confirmation" (desktop 2768:34730, mobile 2768:35134).
 * The booking details come from the query string (?program=&date=&time=). Reading it makes
 * the page dynamic, so only that part is inside <Suspense>; the rest is the static shell.
 */
export function BookingConfirmation({ searchParams }: { searchParams: Promise<Query> }) {
  return (
    <GridSection>
      <BookingHeroRows
        badge={
          <span
            aria-hidden="true"
            className="inline-flex size-[60px] items-center justify-center rounded-pill bg-bg-accent text-text-brand lg:size-[84px] lg:self-center"
          >
            <span className="flex lg:hidden">
              <Icon name="check" size={40} />
            </span>
            <span className="hidden lg:flex">
              <Icon name="check" size={56} />
            </span>
          </span>
        }
        eyebrow="Rezerwacja potwierdzona"
        title="Cieszę się, że zrobiłaś ten krok."
        text="Twoja sesja jest zarezerwowana. Wysłałam potwierdzenie z linkiem do spotkania na twój e-mail — znajdziesz tam wszystko, czego potrzebujesz."
      />

      {/* Desktop: this block has no side rails (Figma). Phone: it keeps them. */}
      <div className="flex w-full">
        <span aria-hidden="true" className="gridline-v self-stretch lg:hidden" />
        <div
          data-grid-reveal=""
          className="flex min-w-0 flex-1 flex-col items-center gap-l px-s py-l lg:px-3xl lg:py-4xl"
        >
          <div className="flex w-full max-w-[640px] flex-col items-center gap-l">
            <Suspense fallback={<ConfirmationDetails />}>
              <ConfirmationDetailsFromQuery searchParams={searchParams} />
            </Suspense>

            <ul className="flex w-full flex-col gap-xs rounded-s border border-border-default bg-bg-accent-subtle p-l">
              {nextSteps.map((step) => (
                <CheckItem key={step}>{step}</CheckItem>
              ))}
            </ul>

            <p className="text-center type-body-l text-text-primary">
              Nie musisz się specjalnie przygotowywać. Po prostu przyjdź taka, jaka jesteś.
            </p>

            <div className="flex w-full flex-col items-center gap-l lg:w-auto lg:flex-row">
              <Suspense fallback={<AddToCalendar className="w-full lg:w-auto" />}>
                <AddToCalendarFromQuery searchParams={searchParams} />
              </Suspense>
              <Link
                href={`${routes.booking}#${EXPECTATIONS_ID}`}
                className="type-body-strong text-text-brand underline-offset-4 hover:underline"
              >
                Czego się spodziewać →
              </Link>
            </div>

            <p className="text-center type-caption text-text-secondary">
              Coś się zmieniło? Termin możesz bezpłatnie przełożyć przez link w mailu (do 24 h przed
              sesją).
            </p>
          </div>
        </div>
        <span aria-hidden="true" className="gridline-v self-stretch lg:hidden" />
      </div>
      <HLine index={5} />

      <div className="lg:hidden">
        <GridRow index={5} className="h-10" aria-hidden="true" />
      </div>
      <div className="hidden lg:block">
        <PaddingRow index={5} />
      </div>
    </GridSection>
  );
}

async function ConfirmationDetailsFromQuery({ searchParams }: { searchParams: Promise<Query> }) {
  const details = parseConfirmationQuery(await searchParams);
  const program = bookingPrograms.find((p) => p.slug === details.program);
  return (
    <ConfirmationDetails
      program={program?.name}
      date={details.date ? formatLongDate(details.date) : undefined}
      time={details.time}
    />
  );
}

async function AddToCalendarFromQuery({ searchParams }: { searchParams: Promise<Query> }) {
  const details = parseConfirmationQuery(await searchParams);
  const program = bookingPrograms.find((p) => p.slug === details.program);
  return (
    <AddToCalendar
      title={program?.name}
      date={details.date}
      time={details.time}
      className="w-full lg:w-auto"
    />
  );
}

/**
 * Booking details (not in Figma: the task asks to show the chosen program, day and hour).
 * Without data (no query string, or the static fallback) it shows nothing.
 */
function ConfirmationDetails({
  program,
  date,
  time,
}: {
  program?: string;
  date?: string;
  time?: string;
}) {
  if (!program && !date && !time) return null;
  return (
    <dl className="grid w-full grid-cols-[auto_1fr] gap-x-l gap-y-2xs rounded-s border border-border-default bg-bg-white p-l type-body text-text-primary">
      {program && (
        <>
          <dt className="text-text-secondary">Program</dt>
          <dd className="font-medium">{program}</dd>
        </>
      )}
      <dt className="text-text-secondary">Termin</dt>
      <dd className="font-medium">
        {date && time
          ? `${date}, godz. ${time}`
          : (date ?? (time ? `godz. ${time}` : "szczegóły w mailu z potwierdzeniem"))}
        {(date || time) && (
          <span className="block type-caption font-normal text-text-secondary">
            Czas polski (Europa/Warszawa)
          </span>
        )}
      </dd>
    </dl>
  );
}
