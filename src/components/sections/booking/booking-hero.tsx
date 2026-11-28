import { GridRow, GridSection, HLine, PaddingRow } from "@/components/ui/grid-lines";

type BookingHeroProps = {
  eyebrow: React.ReactNode;
  /** The only <h1> of the page. */
  title: React.ReactNode;
  text: React.ReactNode;
  /** Optional element above the eyebrow (the check badge on the confirmation page). */
  badge?: React.ReactNode;
};

/**
 * Rows of the text-only hero (Umów konsultację 2765:30802 / 2766:33130,
 * Potwierdzenie 2768:34734 / 2768:35136). Desktop: one centred cell. Phone: eyebrow + h1,
 * a line, then the text in its own cell. Ends with a line.
 * No top padding: the first row touches the nav (client request for all pages).
 */
export function BookingHeroRows({ eyebrow, title, text, badge }: BookingHeroProps) {
  return (
    <>
      <GridRow index={1}>
        <div
          data-grid-reveal=""
          className="flex flex-col gap-s p-s lg:items-center lg:px-m lg:py-4xl lg:text-center"
        >
          {badge}
          <p className="type-h6 text-text-secondary">{eyebrow}</p>
          <h1 className="type-h1 text-text-primary">{title}</h1>
          <p className="hidden type-body-l text-text-primary lg:block lg:max-w-[680px]">{text}</p>
        </div>
      </GridRow>
      <HLine index={2} />

      {/* Phone: the text has its own cell (the desktop copy above is display:none here). */}
      <div className="lg:hidden">
        <GridRow index={2}>
          <p data-grid-reveal="" className="p-s type-body-l text-text-primary">
            {text}
          </p>
        </GridRow>
        <HLine index={3} />
      </div>
    </>
  );
}

/** Hero section of /umow-konsultacje: hero rows + padding row (40px phone, 78px desktop). */
export function BookingHero(props: BookingHeroProps) {
  return (
    <GridSection>
      <BookingHeroRows {...props} />
      <div className="lg:hidden">
        <GridRow index={3} className="h-10" aria-hidden="true" />
      </div>
      <div className="hidden lg:block">
        <PaddingRow index={3} />
      </div>
    </GridSection>
  );
}
