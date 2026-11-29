"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { GridRow, HLine } from "@/components/ui/grid-lines";
import { Tag } from "@/components/ui/tag";
import type { ArticleCategory } from "@/lib/articles";
import { ArticleCardRows, CATEGORY_PARAM, type ArticleCardData } from "./article-card";

/** Cards per „Załaduj więcej artykułów” step (2 rows of 2 on desktop). */
const PAGE_SIZE = 4;

export type BrowserArticle = ArticleCardData & { categorySlug: string };

type ViewProps = {
  articles: readonly BrowserArticle[];
  categories: readonly ArticleCategory[];
  /** Active category slug, or null for „Wszystkie”. */
  active: string | null;
  /** How many cards to show. */
  visible: number;
  onSelect?: (slug: string | null) => void;
  onMore?: () => void;
};

/** Filters row + card rows + „load more” row (Figma 2752:15855 … 2752:18910). */
export function ArticlesListView({
  articles,
  categories,
  active,
  visible,
  onSelect,
  onMore,
}: ViewProps) {
  const filtered = active ? articles.filter((a) => a.categorySlug === active) : articles;
  const shown = filtered.slice(0, visible);
  const hasMore = filtered.length > shown.length;
  const chips = [{ slug: null, label: "Wszystkie" }, ...categories];

  return (
    <>
      <GridRow index={2}>
        <div
          data-grid-reveal=""
          role="group"
          aria-label="Kategorie artykułów"
          className="flex flex-wrap gap-2xs p-s lg:gap-xs lg:p-3xl"
        >
          {chips.map((chip) => (
            <Tag
              key={chip.label}
              active={chip.slug === active}
              onClick={onSelect ? () => onSelect(chip.slug) : undefined}
            >
              {chip.label}
            </Tag>
          ))}
        </div>
      </GridRow>
      <HLine index={3} />

      <p aria-live="polite" className="sr-only">
        {onSelect ? `Liczba artykułów: ${filtered.length}` : ""}
      </p>

      {shown.length > 0 ? (
        <ArticleCardRows articles={shown} startIndex={3} priorityFirstRow />
      ) : (
        <>
          <GridRow index={4}>
            {/* TODO: the empty state is not in Figma. Ask the designer for the text. */}
            <p className="p-s type-body-l text-text-primary lg:p-3xl">
              W tej kategorii nie ma jeszcze artykułów.
            </p>
          </GridRow>
          <HLine index={5} />
        </>
      )}

      {hasMore && (
        <>
          <GridRow index={6}>
            <div className="p-s lg:p-3xl">
              <Button variant="secondary" size="lg" className="w-full lg:w-auto" onClick={onMore}>
                Załaduj więcej artykułów
              </Button>
            </div>
          </GridRow>
          <HLine index={7} />
        </>
      )}
    </>
  );
}

/**
 * Client-side filter. The active category lives in the URL (?kategoria=…), so a filtered
 * list can be shared. Without JS the server HTML (Suspense fallback) shows all articles.
 */
export function ArticlesBrowser({
  articles,
  categories,
}: Pick<ViewProps, "articles" | "categories">) {
  const searchParams = useSearchParams();
  const param = searchParams.get(CATEGORY_PARAM);
  const active = categories.some((c) => c.slug === param) ? param : null;
  const [paging, setPaging] = useState({ category: active, visible: PAGE_SIZE });
  // Start again with one page when the category changes (also on back/forward).
  const visible = paging.category === active ? paging.visible : PAGE_SIZE;

  function select(slug: string | null) {
    const params = new URLSearchParams(searchParams.toString());
    if (slug) params.set(CATEGORY_PARAM, slug);
    else params.delete(CATEGORY_PARAM);
    const query = params.toString();
    // Native history API: Next.js syncs useSearchParams, no server round trip.
    window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
    setPaging({ category: slug, visible: PAGE_SIZE });
  }

  return (
    <ArticlesListView
      articles={articles}
      categories={categories}
      active={active}
      visible={visible}
      onSelect={select}
      onMore={() => setPaging({ category: active, visible: visible + PAGE_SIZE })}
    />
  );
}
