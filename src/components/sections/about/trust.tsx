import { Fragment } from "react";
import { GridRow, GridSection, HLine, VLine } from "@/components/ui/grid-lines";
import { TextLink } from "@/components/ui/text-link";

type TrustItem =
  | { number: string; type: "stat"; value: string; label: string }
  | { number: string; type: "text"; text: string };

const items: TrustItem[] = [
  { number: "/01/", type: "stat", value: "3", label: "lata praktyki klinicznej" },
  {
    number: "/02/",
    type: "stat",
    value: "120+",
    label: "klientek i klientów, z którymi pracowałam",
  },
  {
    number: "/03/",
    type: "text",
    text: "Łączę wiedzę kliniczną z własnym doświadczeniem wychodzenia z zaburzenia odżywiania.",
  },
  {
    number: "/04/",
    type: "text",
    text: "Pracuję metodami opartymi na dowodach — nie modnymi dietami. Rozumiem wstyd i lęk przed sięgnięciem po pomoc, bo sama je czułam.",
  },
];

// TODO: the URL of the ZnanyLekarz profile is not in Figma. Ask the client.
const reviewsHref = "#";

/**
 * O mnie — "Section trust" (desktop 2747:12420, mobile 2748:14613).
 * Rating + four "Trust item"s (Type=Stat or Type=Text).
 */
export function AboutTrust() {
  return (
    <GridSection className="bg-bg-brand" aria-labelledby="about-trust-title">
      <GridRow index={1} className="h-10 lg:h-row" aria-hidden="true" />
      <HLine index={1} />

      <GridRow index={2}>
        <div
          data-grid-reveal=""
          className="flex flex-col gap-s p-s text-text-inverse lg:flex-row lg:flex-wrap lg:items-end lg:gap-x-gap-5xl lg:gap-y-l lg:p-3xl"
        >
          <h2 id="about-trust-title" className="type-h2 lg:min-w-[280px] lg:flex-1">
            Dlaczego możesz mi zaufać
          </h2>
          <div className="flex flex-col items-start gap-s lg:w-[420px] lg:gap-xs">
            <p className="flex items-center gap-2xs lg:gap-xs">
              <span className="type-title-m shrink-0 text-text-accent">4,9</span>
              <span className="type-body lg:w-[340px]">
                / 5 · ZnanyLekarz i Google · 120+ klientek i klientów
              </span>
            </p>
            <TextLink href={reviewsHref} tone="light" className="text-text-accent!">
              Opinie klientek na ZnanyLekarz →
            </TextLink>
          </div>
        </div>
      </GridRow>
      <HLine index={3} />

      <GridRow index={3}>
        <div className="flex flex-col lg:grid lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
          {items.map((item, i) => (
            <Fragment key={item.number}>
              {i > 0 && (
                <>
                  <HLine index={4 + i} className="lg:hidden" />
                  <VLine index={4} className="hidden lg:block" />
                </>
              )}
              <div
                data-grid-reveal=""
                className="flex flex-col gap-s px-s py-l lg:min-h-[262px] lg:px-xl lg:py-2xl"
              >
                <p className="type-label text-text-accent">{item.number}</p>
                {item.type === "stat" ? (
                  <>
                    <p className="type-h1 text-text-accent">{item.value}</p>
                    <p className="type-body-l text-text-inverse">{item.label}</p>
                  </>
                ) : (
                  <p className="type-body-l text-text-inverse">{item.text}</p>
                )}
              </div>
            </Fragment>
          ))}
        </div>
      </GridRow>
      <HLine index={8} />
      <GridRow index={8} className="h-10 lg:h-row" aria-hidden="true" />
      <HLine index={9} className="hidden lg:block" />
    </GridSection>
  );
}
