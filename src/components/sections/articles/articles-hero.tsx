import { GridRow, GridSection, HLine, PaddingRow } from "@/components/ui/grid-lines";

/**
 * Artykuły — "Section hero" (desktop 2752:15733, mobile 2753:17946).
 * Desktop: eyebrow, H1 and lead centred in one cell. Mobile: the lead has its own cell.
 */
export function ArticlesHero() {
  return (
    <GridSection>
      <GridRow index={1}>
        <div
          data-grid-reveal=""
          className="flex flex-col lg:items-center lg:gap-s lg:px-m lg:py-4xl lg:text-center"
        >
          <div className="flex flex-col gap-s p-s uppercase lg:p-0">
            <p className="type-h6 text-text-secondary">Artykuły</p>
            <h1 className="type-h1 text-text-primary">Artykuły o jedzeniu, emocjach i ciele</h1>
          </div>
          <HLine index={2} className="lg:hidden" />
          <p className="p-s type-body-l text-text-primary lg:w-[680px] lg:max-w-full lg:p-0">
            Rzetelna wiedza prostym językiem — o tym, jak działa twoja relacja z jedzeniem i jak
            może się zmienić. Bez kultury diet, bez straszenia.
          </p>
        </div>
      </GridRow>
      <HLine index={3} />

      <div className="lg:hidden">
        <GridRow index={4} className="h-10" aria-hidden="true" />
      </div>
      <div className="hidden lg:block">
        <PaddingRow index={4} />
      </div>
    </GridSection>
  );
}
