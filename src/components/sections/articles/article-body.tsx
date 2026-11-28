import { GridRow, GridSection, HLine, PaddingRow, VLine } from "@/components/ui/grid-lines";
import type { ArticleHeading } from "@/lib/articles";
import { ArticleToc } from "./article-toc";
import { AuthorBox } from "./author-box";

/**
 * Article — "Section article body" (desktop 2756:22669, mobile 2757:24414):
 * TOC (466 | 931 columns on desktop, above the text on mobile), MDX text, author box.
 * The text styles come from src/mdx-components.tsx.
 */
export function ArticleBody({
  headings,
  children,
}: {
  headings: readonly ArticleHeading[];
  /** The MDX content of the article. */
  children: React.ReactNode;
}) {
  const hasToc = headings.length > 0;
  return (
    <GridSection className="bg-bg-accent-subtle">
      <div className="lg:hidden">
        <GridRow index={1} className="h-10" aria-hidden="true" />
      </div>
      <div className="hidden lg:block">
        <PaddingRow index={1} />
      </div>
      <HLine index={2} />

      <GridRow index={2}>
        <div className={hasToc ? "grid lg:grid-cols-[466fr_auto_931fr]" : "grid"}>
          {hasToc && (
            <>
              <div>
                <ArticleToc headings={headings} />
              </div>
              <HLine index={3} className="lg:hidden" />
              <VLine index={3} className="hidden lg:block" />
            </>
          )}
          <div data-grid-reveal="" className="min-w-0 p-s lg:p-3xl">
            {children}
            <AuthorBox />
          </div>
        </div>
      </GridRow>
      <HLine index={4} />

      <div className="lg:hidden">
        <GridRow index={5} className="h-6" aria-hidden="true" />
      </div>
      <div className="hidden lg:block">
        <PaddingRow index={5} />
      </div>
    </GridSection>
  );
}
