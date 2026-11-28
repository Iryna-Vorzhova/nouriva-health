import { Suspense } from "react";
import { GridRow, GridSection, HLine } from "@/components/ui/grid-lines";
import { BookingForm, BookingFormFromQuery } from "./booking-form";
import { bookingPrograms } from "./booking-programs";

/** Id of the booking section (target of the „Wybierz termin” button). */
export const BOOKING_SECTION_ID = "termin";

/**
 * "Section booking" (desktop 2765:32920, mobile 2766:34861): summary | calendar,
 * contact data (not in Figma, see the report), then the „Coś się zmieniło?” notice.
 */
export function BookingSection() {
  return (
    <GridSection id={BOOKING_SECTION_ID} className="bg-bg-accent-subtle">
      <GridRow index={0} className="h-10 lg:h-row" aria-hidden="true" />
      <HLine index={1} />

      {/*
        The form reads ?program= with useSearchParams, so it renders on the client.
        The fallback is the same form with the default program: it is in the static HTML.
      */}
      <Suspense fallback={<BookingForm programs={bookingPrograms} />}>
        <BookingFormFromQuery programs={bookingPrograms} />
      </Suspense>
      <HLine index={6} />

      {/* Notice: Article callout, type Notice, without the link */}
      <GridRow index={6}>
        <div data-grid-reveal="" className="p-s lg:p-3xl">
          <aside
            aria-labelledby="booking-notice-title"
            className="flex flex-col gap-s rounded-s border-l-4 border-border-accent bg-bg-inverse p-l"
          >
            <p id="booking-notice-title" className="type-eyebrow text-text-accent">
              Coś się zmieniło?
            </p>
            <p className="type-body text-text-inverse">
              Możesz bezpłatnie przełożyć lub odwołać sesję — daj znać najpóźniej 24 godziny
              wcześniej. Życie bywa nieprzewidywalne.
            </p>
          </aside>
        </div>
      </GridRow>
      <HLine index={7} />
      <GridRow index={7} className="h-6 lg:h-row" aria-hidden="true" />
    </GridSection>
  );
}
