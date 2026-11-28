import { readFile } from "node:fs/promises";
import path from "node:path";
import type { MDXProps } from "mdx/types";

/**
 * Article index. Articles are MDX files in src/content/articles/<slug>.mdx
 * with YAML frontmatter (exported as `frontmatter` by remark-mdx-frontmatter).
 *
 * To add an article: create the MDX file and add one line to `loaders` below.
 * Turbopack needs static import paths, so the map cannot be generated.
 */

type ArticleModule = {
  default: (props: MDXProps) => React.JSX.Element;
  frontmatter: Record<string, unknown>;
};

const loaders = {
  "dlaczego-diety-nie-dzialaja": () => import("@/content/articles/dlaczego-diety-nie-dzialaja.mdx"),
  "jedzenie-emocjonalne": () => import("@/content/articles/jedzenie-emocjonalne.mdx"),
  "zdrowe-jedzenie-problem": () => import("@/content/articles/zdrowe-jedzenie-problem.mdx"),
  "jak-przestac-wazyc-sie-codziennie": () =>
    import("@/content/articles/jak-przestac-wazyc-sie-codziennie.mdx"),
} satisfies Record<string, () => Promise<ArticleModule>>;

export type ArticleSlug = keyof typeof loaders;

/** Categories in the order of the filter chips (Figma 2752:15855). */
export const articleCategories = [
  { slug: "zaburzenia-odzywiania", label: "Zaburzenia odżywiania" },
  { slug: "nawyki-zywieniowe", label: "Nawyki żywieniowe" },
  { slug: "emocje-i-jedzenie", label: "Emocje i jedzenie" },
  { slug: "relacja-z-cialem", label: "Relacja z ciałem" },
  { slug: "podejscie-niedietetyczne", label: "Podejście niedietetyczne" },
] as const;

export type ArticleCategory = (typeof articleCategories)[number];

export type ArticleMeta = {
  title: string;
  slug: ArticleSlug;
  /** ISO date, e.g. "2026-01-11". */
  date: string;
  /** Category label, as in the filter chips. */
  category: ArticleCategory["label"];
  /** Slug of the category (for `?kategoria=`). */
  categorySlug: ArticleCategory["slug"];
  /** Path in /public, e.g. "/images/articles/x.webp". */
  image: string;
  imageAlt: string;
  lead: string;
  /** Reading time in minutes. */
  readingTime: number;
  /** Optional slugs for „Może cię też zainteresować”. */
  related?: ArticleSlug[];
};

export type ArticleHeading = { id: string; text: string };

export function isArticleSlug(slug: string): slug is ArticleSlug {
  return Object.hasOwn(loaders, slug);
}

/** Checks the frontmatter of one file. Throws at build time if a field is wrong. */
function parseFrontmatter(slug: ArticleSlug, data: Record<string, unknown>): ArticleMeta {
  const fail = (field: string): never => {
    throw new Error(`Article "${slug}": frontmatter field "${field}" is missing or wrong.`);
  };
  const text = (field: string) => {
    const value = data[field];
    return typeof value === "string" && value.trim() ? value : fail(field);
  };

  if (data.slug !== slug) fail("slug");
  const date = text("date");
  if (Number.isNaN(Date.parse(date))) fail("date");
  const category = articleCategories.find((c) => c.label === data.category) ?? fail("category");
  const readingTime = typeof data.readingTime === "number" ? data.readingTime : fail("readingTime");
  const related = Array.isArray(data.related)
    ? data.related.map((item) =>
        typeof item === "string" && isArticleSlug(item) ? item : fail("related"),
      )
    : undefined;

  return {
    title: text("title"),
    slug,
    date,
    category: category.label,
    categorySlug: category.slug,
    image: text("image"),
    imageAlt: text("imageAlt"),
    lead: text("lead"),
    readingTime,
    related,
  };
}

/** All articles, newest first. */
export async function getAllArticles(): Promise<ArticleMeta[]> {
  const slugs = Object.keys(loaders) as ArticleSlug[];
  const articles = await Promise.all(
    slugs.map(async (slug) => parseFrontmatter(slug, (await loaders[slug]()).frontmatter)),
  );
  return articles.sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
}

/** One article with its MDX component, or null for an unknown slug. */
export async function getArticle(slug: string) {
  if (!isArticleSlug(slug)) return null;
  const mod = await loaders[slug]();
  return { meta: parseFrontmatter(slug, mod.frontmatter), Content: mod.default };
}

/** Up to `count` other articles: the `related` list first, then the newest. */
export async function getRelatedArticles(meta: ArticleMeta, count = 2): Promise<ArticleMeta[]> {
  const all = (await getAllArticles()).filter((a) => a.slug !== meta.slug);
  const picked = (meta.related ?? [])
    .map((slug) => all.find((a) => a.slug === slug))
    .filter((a): a is ArticleMeta => a !== undefined);
  const rest = all.filter((a) => !picked.includes(a));
  return [...picked, ...rest].slice(0, count);
}

/** id for a heading: "Co się naprawdę dzieje" → "co-sie-naprawde-dzieje". */
export function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/ł/g, "l")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** The `## ` headings of an article, for the table of contents. */
export async function getArticleHeadings(slug: ArticleSlug): Promise<ArticleHeading[]> {
  // Reading a file is IO: cache it so the page can still be prerendered (cacheComponents).
  "use cache";
  const file = path.join(process.cwd(), "src/content/articles", `${slug}.mdx`);
  const source = await readFile(file, "utf8");
  return [...source.matchAll(/^##\s+(.+?)\s*$/gm)].map((match) => ({
    id: headingId(match[1]),
    text: match[1],
  }));
}

/** "2026-01-11" → "11 stycznia 2026". */
export function formatArticleDate(date: string): string {
  return new Intl.DateTimeFormat("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}
