import Image from "next/image";
import Link from "next/link";
import { GridRow, GridSection, HLine, PaddingRow } from "@/components/ui/grid-lines";
import { formatArticleDate, type ArticleMeta } from "@/lib/articles";
import { routes } from "@/lib/site";
import { categoryHref } from "./article-card";

/** Author of all articles (Figma meta line and author box). */
export const ARTICLE_AUTHOR = "Liana Bury";

function ArticleMetaLine({ meta, className }: { meta: ArticleMeta; className?: string }) {
  return (
    <p className={`type-caption whitespace-pre-wrap text-text-secondary ${className ?? ""}`}>
      {ARTICLE_AUTHOR}
      {"  ·  "}
      <time dateTime={meta.date}>{formatArticleDate(meta.date)}</time>
      {"  ·  "}
      {meta.readingTime} min czytania
    </p>
  );
}

/**
 * Article — "Section article header" (desktop 2756:19663, mobile 2757:21887):
 * breadcrumb eyebrow, meta (author · date · reading time), H1, lead, photo.
 * Desktop: one centred cell. Mobile: H1 cell | meta + lead cell | photo cell.
 */
export function ArticleHeader({ meta }: { meta: ArticleMeta }) {
  const linkClass =
    "underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current";
  return (
    <GridSection>
      <GridRow index={1}>
        <div
          data-grid-reveal=""
          className="flex flex-col lg:items-center lg:gap-s lg:px-m lg:py-4xl lg:text-center"
        >
          <div className="flex flex-col gap-s p-s lg:items-center lg:p-0">
            <p className="type-h6 whitespace-pre-wrap text-text-secondary uppercase">
              <Link href={routes.articles} className={linkClass}>
                Artykuły
              </Link>
              <span aria-hidden="true">{"  →  "}</span>
              <span className="sr-only">, kategoria: </span>
              <Link href={categoryHref(meta.categorySlug)} className={linkClass}>
                {meta.category}
              </Link>
            </p>
            <ArticleMetaLine meta={meta} className="hidden lg:block" />
            <h1 className="type-h1 text-text-primary">{meta.title}</h1>
          </div>
          <HLine index={2} className="lg:hidden" />
          <div className="flex flex-col gap-s p-s lg:p-0">
            <ArticleMetaLine meta={meta} className="lg:hidden" />
            <p className="type-body-l text-text-primary lg:w-[680px] lg:max-w-full">{meta.lead}</p>
          </div>
        </div>
      </GridRow>
      <HLine index={3} />

      <GridRow index={3}>
        <div className="p-3xs">
          <Image
            src={meta.image}
            alt={meta.imageAlt}
            width={1390}
            height={640}
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1440px) 1390px, calc(100vw - 50px)"
            className="aspect-[340/260] w-full object-cover lg:aspect-[1390/640]"
          />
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
