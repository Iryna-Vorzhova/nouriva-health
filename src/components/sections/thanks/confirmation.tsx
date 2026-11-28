import { CheckItem } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { GridRow, GridSection, HLine, PaddingRow } from "@/components/ui/grid-lines";
import { Icon } from "@/components/ui/icon";
import { TextLink } from "@/components/ui/text-link";

type ConfirmationProps = {
  /** Decoration above the eyebrow: the lime check badge or the big "404". */
  mark?: "check" | React.ReactNode;
  /** Small line above the <h1> (H6 style, not a heading). */
  eyebrow: React.ReactNode;
  /** The only <h1> of the page. */
  title: React.ReactNode;
  /** Body Large text under the title. */
  lead: React.ReactNode;
  /** Items of the "What happens next" box. */
  checklist?: readonly React.ReactNode[];
  /** Body Large line above the actions. */
  note?: React.ReactNode;
  /** Dark button (Primary). */
  action: { label: string; href: string };
  /** Text link next to the button. Include the "→" in the label. */
  link: { label: string; href: string };
  /** Small line at the end (Caption, secondary colour). */
  caption?: React.ReactNode;
};

/** Lime round badge with a check: 60px on mobile, 84px on desktop (Figma "Badge"). */
function CheckBadge() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex size-[60px] items-center justify-center rounded-pill bg-bg-accent text-text-brand lg:size-[84px]"
    >
      <span className="flex lg:hidden">
        <Icon name="check" size={40} />
      </span>
      <span className="hidden lg:flex">
        <Icon name="check" size={56} />
      </span>
    </span>
  );
}

/**
 * "Section thank you" (Podziękowanie — przewodnik 2769:34355, wynik quizu 2770:34616)
 * and "Section 404" (2772:34877). Desktop: one centred tag line cell, then the
 * confirmation content. Mobile: left-aligned cells; the lead gets its own cell.
 * No top padding: the first grid row touches the nav.
 */
export function Confirmation({
  mark,
  eyebrow,
  title,
  lead,
  checklist,
  note,
  action,
  link,
  caption,
}: ConfirmationProps) {
  return (
    <GridSection>
      <GridRow index={1}>
        <div data-grid-reveal="" className="flex flex-col lg:items-center lg:text-center">
          <div className="flex flex-col gap-s p-s uppercase lg:items-center lg:px-m lg:pt-4xl lg:pb-0">
            {mark === "check" ? <CheckBadge /> : mark}
            <p className="type-h6 text-text-secondary">{eyebrow}</p>
            <h1 className="type-h1 text-text-primary">{title}</h1>
          </div>
          <HLine index={2} className="lg:hidden" />
          <p className="p-s type-body-l text-text-primary lg:max-w-[730px] lg:px-m lg:pt-s lg:pb-4xl">
            {lead}
          </p>
        </div>
      </GridRow>
      <HLine index={2} />

      <GridRow index={3}>
        <div
          data-grid-reveal=""
          className="flex flex-col items-center gap-l px-s py-l lg:px-3xl lg:py-4xl"
        >
          <div className="flex w-full flex-col items-center gap-l lg:w-[640px]">
            {checklist && checklist.length > 0 && (
              <ul className="flex w-full flex-col gap-xs rounded-s border border-border-default bg-bg-accent-subtle p-l">
                {checklist.map((item, i) => (
                  <CheckItem key={i}>{item}</CheckItem>
                ))}
              </ul>
            )}
            {note && <p className="text-center type-body-l text-text-primary">{note}</p>}
            <div className="flex w-full flex-col items-center gap-l lg:w-auto lg:flex-row">
              <Button href={action.href} variant="primary" size="lg" className="w-full lg:w-auto">
                {action.label}
              </Button>
              <TextLink href={link.href}>{link.label}</TextLink>
            </div>
            {caption && <p className="text-center type-caption text-text-secondary">{caption}</p>}
          </div>
        </div>
      </GridRow>
      <HLine index={4} />

      <div className="lg:hidden">
        <GridRow index={5} className="h-10" aria-hidden="true" />
      </div>
      <div className="hidden lg:block">
        <PaddingRow index={5} />
      </div>
    </GridSection>
  );
}
