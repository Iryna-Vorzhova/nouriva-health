import { GridRow, GridSection, HLine, PaddingRow } from "@/components/ui/grid-lines";
import { TextLink } from "@/components/ui/text-link";
import { cn } from "@/lib/cn";
import { crisisLine, routes } from "@/lib/site";

// TODO: verify phone numbers before launch. The numbers come from `crisisLine` in
// src/lib/site.ts (the same numbers as in Figma). The captions are from this Figma section.
const [helpline, trustLine] = crisisLine.numbers;
const phones = [
  { label: helpline.label, tel: helpline.tel, caption: "całodobowo, bezpłatnie", dark: true },
  { label: trustLine.label, tel: trustLine.tel, caption: "telefon zaufania dla dorosłych" },
  {
    label: crisisLine.emergency.label,
    tel: crisisLine.emergency.tel,
    caption: "w zagrożeniu życia",
  },
];

const intro =
  "Sesje nie zastępują pomocy medycznej. Jeśli przeżywasz ostry stan zaburzeń odżywiania lub myślisz o zrobieniu sobie krzywdy — nie czekaj na konsultację. Zadzwoń, rozmowa jest bezpłatna.";

/** Home — "Section safety" (desktop 2656:11, mobile 2659:212). */
export function HomeSafety() {
  return (
    <GridSection className="bg-bg-accent-subtle">
      <div className="hidden lg:block">
        <PaddingRow index={0} />
      </div>
      <HLine index={1} />

      {/* Tag line. On the phone the intro text is here too. */}
      <GridRow index={1}>
        <div
          data-grid-reveal=""
          className="flex flex-col gap-s p-s text-text-primary lg:px-m lg:py-3xl lg:text-center"
        >
          <h2 className="type-h2">Jeśli jesteś w kryzysie</h2>
          <p className="type-body-l lg:hidden">{intro}</p>
        </div>
      </GridRow>
      <HLine index={2} />

      <GridRow index={2}>
        <div className="flex flex-col gap-gap-3xl lg:px-3xl lg:py-4xl xl:flex-row xl:items-start xl:gap-gap-5xl">
          {/* Desktop text column */}
          <div
            data-grid-reveal=""
            className="hidden min-w-0 flex-1 flex-col items-start gap-l lg:flex"
          >
            <p className="type-body-l text-text-primary">{intro}</p>
            <TextLink href={routes.help} arrow>
              Gdzie szukać pomocy
            </TextLink>
          </div>

          {/* Phone numbers: rows on the phone, three cards from lg */}
          <ul className="flex flex-col lg:flex-row lg:gap-3xs">
            {phones.map((phone, i) => (
              <li key={phone.tel} className="contents">
                {i > 0 && <HLine index={3 + i} className="lg:hidden" />}
                <div className="p-3xs lg:p-0">
                  <a
                    href={`tel:${phone.tel}`}
                    data-grid-reveal=""
                    style={{ "--i": i } as React.CSSProperties}
                    className={cn(
                      "group/phone flex items-center justify-between gap-s p-s lg:w-[250px] lg:flex-col lg:items-start lg:justify-start lg:gap-2xs lg:p-l",
                      phone.dark ? "bg-bg-inverse" : "bg-bg-surface",
                    )}
                  >
                    <span
                      className={cn(
                        "type-title-m whitespace-nowrap underline-offset-4 group-hover/phone:underline",
                        phone.dark ? "text-text-accent" : "text-text-primary",
                      )}
                    >
                      {phone.label}
                    </span>
                    <span
                      className={cn(
                        "w-[130px] text-right type-caption lg:w-auto lg:text-left",
                        phone.dark ? "text-text-inverse" : "text-text-brand",
                      )}
                    >
                      {phone.caption}
                    </span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </GridRow>
      <HLine index={6} />

      {/* Phone: the link has its own row */}
      <div className="lg:hidden">
        <GridRow index={6} className="p-s">
          <TextLink href={routes.help} arrow>
            Gdzie szukać pomocy
          </TextLink>
        </GridRow>
        <HLine index={7} />
        <GridRow index={7} className="h-10" aria-hidden="true" />
      </div>
      <div className="hidden lg:block">
        <PaddingRow index={7} />
      </div>
    </GridSection>
  );
}
