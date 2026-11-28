import { Button } from "@/components/ui/button";
import { GridRow, GridSection, HLine, PaddingRow } from "@/components/ui/grid-lines";
import type { ArticleMeta } from "@/lib/articles";
import { routes } from "@/lib/site";
import { ArticleCardRows } from "./article-card";

/**
 * Article — "Section related" (desktop 2756:19678, mobile 2757:21897):
 * heading + lead, two article cards, „Zobacz wszystkie artykuły”.
 */
export function RelatedArticles({ articles }: { articles: readonly ArticleMeta[] }) {
  if (articles.length === 0) return null;
  return (
    <GridSection className="bg-bg-accent-subtle" aria-labelledby="powiazane-artykuly">
      <div className="lg:hidden">
        <GridRow index={1} className="h-10" aria-hidden="true" />
      </div>
      <div className="hidden lg:block">
        <PaddingRow index={1} />
      </div>
      <HLine index={2} />

      <GridRow index={2}>
        <div
          data-grid-reveal=""
          className="flex flex-col gap-s p-s text-text-primary lg:flex-row lg:items-start lg:justify-between lg:gap-gap-5xl lg:p-3xl"
        >
          <h2 id="powiazane-artykuly" className="type-h2 lg:max-w-[818px]">
            Może cię też zainteresować
          </h2>
          <p className="type-body-l lg:w-[420px] lg:shrink-0">
            Jeśli coś tu z tobą zostało — te teksty idą o krok dalej.
          </p>
        </div>
      </GridRow>
      <HLine index={3} />

      <ArticleCardRows articles={articles} startIndex={3} />

      <GridRow index={5}>
        <div className="p-s lg:p-3xl">
          <Button href={routes.articles} variant="secondary" size="lg" className="w-full lg:w-auto">
            Zobacz wszystkie artykuły
          </Button>
        </div>
      </GridRow>
      <HLine index={6} />

      <div className="lg:hidden">
        <GridRow index={7} className="h-6" aria-hidden="true" />
      </div>
      <div className="hidden lg:block">
        <PaddingRow index={7} />
      </div>
    </GridSection>
  );
}
