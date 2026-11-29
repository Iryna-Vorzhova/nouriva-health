import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { GridRow, HLine, VLine } from "@/components/ui/grid-lines";
import type { ArticleMeta } from "@/lib/articles";
import { routes } from "@/lib/site";

/** Data the card needs (plain JSON, so a client component can pass it on). */
export type ArticleCardData = Pick<
  ArticleMeta,
  "slug" | "title" | "lead" | "category" | "readingTime" | "image" | "imageAlt"
>;

/** Query parameter of the active category: /artykuly?kategoria=relacja-z-cialem */
export const CATEGORY_PARAM = "kategoria";

export function articleHref(slug: string) {
  return `${routes.articles}/${slug}`;
}

export function categoryHref(categorySlug: string) {
  return `${routes.articles}?${CATEGORY_PARAM}=${categorySlug}`;
}

/**
 * "Article card" from the UI KIT (2751:1067). Desktop: 380px photo, mobile: 220px.
 * The title link covers the whole card (stretched link), so there is one link per card.
 */
export function ArticleCard({
  article,
  priority = false,
}: {
  article: ArticleCardData;
  /** The first cards on the list page are the LCP image: load them eagerly. */
  priority?: boolean;
}) {
  return (
    <article
      data-grid-reveal=""
      className="group/card relative flex h-full flex-col gap-l px-3xs pt-3xs pb-l lg:px-2xs lg:pt-2xs lg:pb-3xl"
    >
      <div className="relative h-[220px] overflow-hidden lg:h-[380px]">
        <Image
          src={article.image}
          alt={article.imageAlt}
          fill
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          sizes="(min-width: 1440px) 683px, (min-width: 1024px) calc(50vw - 37px), calc(100vw - 50px)"
          className="object-cover transition-transform duration-500 ease-out group-hover/card:scale-[1.03]"
        />
      </div>
      <div className="flex flex-col gap-xs px-xs lg:px-xl">
        <p className="flex flex-wrap gap-x-2xs type-eyebrow">
          <span className="text-text-brand">{article.category}</span>
          <span aria-hidden="true" className="text-text-secondary">
            ·
          </span>
          <span className="text-text-secondary">{article.readingTime} min czytania</span>
        </p>
        <h3 className="type-h4 text-text-primary">
          <Link
            href={articleHref(article.slug)}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:shadow-none focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-[-2px] focus-visible:after:outline-border-default"
          >
            {article.title}
          </Link>
        </h3>
        <p className="type-body text-text-primary">{article.lead}</p>
        <p
          aria-hidden="true"
          className="type-body-strong text-text-brand underline decoration-transparent underline-offset-4 transition-colors group-hover/card:decoration-border-default"
        >
          Czytaj artykuł →
        </p>
      </div>
    </article>
  );
}

/**
 * Cards on the grid: 2 per row on desktop (with a Vline between), 1 per row on mobile.
 * Each row ends with an Hline.
 */
export function ArticleCardRows({
  articles,
  startIndex = 1,
  priorityFirstRow = false,
}: {
  articles: readonly ArticleCardData[];
  /** Load the first row eagerly (when the list is near the top of the page). */
  priorityFirstRow?: boolean;
  /** Draw order of the first line. */
  startIndex?: number;
}) {
  const rows: ArticleCardData[][] = [];
  for (let i = 0; i < articles.length; i += 2) rows.push(articles.slice(i, i + 2));

  return rows.map((row, r) => (
    <Fragment key={row[0].slug}>
      <GridRow index={startIndex + r}>
        <div className="grid lg:grid-cols-[1fr_auto_1fr]">
          <ArticleCard article={row[0]} priority={priorityFirstRow && r === 0} />
          {row[1] ? <HLine index={startIndex + r} className="lg:hidden" /> : null}
          <VLine index={startIndex + r} className="hidden lg:block" />
          {row[1] ? (
            <ArticleCard article={row[1]} priority={priorityFirstRow && r === 0} />
          ) : (
            <div aria-hidden="true" />
          )}
        </div>
      </GridRow>
      <HLine index={startIndex + r + 1} />
    </Fragment>
  ));
}
