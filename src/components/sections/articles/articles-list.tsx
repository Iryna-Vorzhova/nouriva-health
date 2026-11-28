import { Suspense } from "react";
import { GridRow, GridSection, HLine, PaddingRow } from "@/components/ui/grid-lines";
import { articleCategories, getAllArticles } from "@/lib/articles";
import { ArticlesBrowser, ArticlesListView, type BrowserArticle } from "./articles-browser";

/**
 * Artykuły — "Section articles" (desktop 2752:15848, mobile 2753:18021):
 * category chips, 2×2 article cards and the „load more” row.
 */
export async function ArticlesList() {
  const articles: BrowserArticle[] = (await getAllArticles()).map((a) => ({
    slug: a.slug,
    title: a.title,
    lead: a.lead,
    category: a.category,
    categorySlug: a.categorySlug,
    readingTime: a.readingTime,
    image: a.image,
    imageAlt: a.imageAlt,
  }));

  return (
    <GridSection className="bg-bg-accent-subtle" aria-labelledby="lista-artykulow">
      <h2 id="lista-artykulow" className="sr-only">
        Lista artykułów
      </h2>
      <div className="lg:hidden">
        <GridRow index={1} className="h-10" aria-hidden="true" />
      </div>
      <div className="hidden lg:block">
        <PaddingRow index={1} />
      </div>
      <HLine index={2} />

      {/* useSearchParams needs Suspense. The fallback (= the HTML without JS) shows all articles. */}
      <Suspense
        fallback={
          <ArticlesListView
            articles={articles}
            categories={articleCategories}
            active={null}
            visible={articles.length}
          />
        }
      >
        <ArticlesBrowser articles={articles} categories={articleCategories} />
      </Suspense>

      <div className="lg:hidden">
        <GridRow index={8} className="h-6" aria-hidden="true" />
      </div>
      <div className="hidden lg:block">
        <PaddingRow index={8} />
      </div>
    </GridSection>
  );
}
