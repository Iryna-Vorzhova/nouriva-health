import { GridRow, GridSection, HLine } from "@/components/ui/grid-lines";
import { ApproachPile } from "./approach-pile";

/** Home — "Section approach" (desktop 2671:240, mobile 2671:309). */
export function HomeApproach() {
  return (
    <GridSection className="bg-bg-accent-subtle">
      <GridRow index={1} className="h-10 lg:h-row" aria-hidden="true" />
      <HLine index={1} />

      {/* Tag line: <h2> + lead */}
      <GridRow index={2}>
        <div
          data-grid-reveal=""
          className="flex flex-col gap-s px-s py-l text-text-primary lg:flex-row lg:items-end lg:gap-gap-5xl lg:p-3xl"
        >
          <h2 className="type-h2 lg:flex-1">To nie jest plan dietetyczny</h2>
          <p className="type-body-l lg:w-[420px] lg:shrink-0">
            Zamiast zasad — zrozumienie. Pracujemy nad tym, co napędza twoje jedzenie. W twoim
            tempie.
          </p>
        </div>
      </GridRow>
      <HLine index={3} />

      {/* Falling "Bez…" pills (client component) */}
      <GridRow index={3}>
        <ApproachPile />
      </GridRow>
      <HLine index={4} />
      <GridRow index={4} className="h-10 lg:h-row" aria-hidden="true" />
    </GridSection>
  );
}
