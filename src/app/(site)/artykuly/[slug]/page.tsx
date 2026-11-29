import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/sections/articles/article-body";
import { ArticleHeader } from "@/components/sections/articles/article-header";
import { RelatedArticles } from "@/components/sections/articles/related-articles";
import { HomeCta } from "@/components/sections/home/cta-star";
import { HomeQuiz } from "@/components/sections/home/quiz-ticker";
import { JsonLd } from "@/components/seo/json-ld";
import { mdxComponents } from "@/mdx-components";
import { getAllArticles, getArticle, getArticleHeadings, getRelatedArticles } from "@/lib/articles";
import { articleJsonLd, authorName, defaultOpenGraph, fullTitle } from "@/lib/seo";

// No `export const dynamicParams = false`: it fails the build with `cacheComponents`
// (see node_modules/next/dist/docs/01-app/02-guides/migrating-to-cache-components.md).
// An unknown slug calls notFound() instead.

/**
 * The complete page must be static (docs: route-segment-config/ensureStatic.md).
 * So `params` can be awaited outside <Suspense>: for a slug that is not in
 * generateStaticParams, Next.js renders the page before it sends a response,
 * and notFound() gives a real HTTP 404 (not a 200 with a streamed 404 page).
 */
export const ensureStatic = "navigation";

export async function generateStaticParams() {
  return (await getAllArticles()).map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/artykuly/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) {
    // Unknown slug: give the 404 page its title before notFound().
    return {
      title: "Nie znaleziono strony",
      description: "Tej strony tu nie ma. Mogła zostać przeniesiona albo link był nieaktualny.",
      robots: { index: false },
    };
  }
  const { meta } = article;
  const path = `/artykuly/${meta.slug}`;
  return {
    title: meta.title,
    description: meta.lead,
    alternates: { canonical: path },
    openGraph: {
      ...defaultOpenGraph,
      type: "article",
      url: path,
      title: fullTitle(meta.title),
      description: meta.lead,
      publishedTime: meta.date,
      authors: [authorName],
      section: meta.category,
      // Relative path: metadataBase in the root layout makes it absolute.
      images: [{ url: meta.image, alt: meta.imageAlt }],
    },
  };
}

/** Article template: sections in the order of the Figma frame "Artykuł — Desktop" (2756:19661). */
export default async function ArticlePage({ params }: PageProps<"/artykuly/[slug]">) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const { meta, Content } = article;
  const [headings, related] = await Promise.all([
    getArticleHeadings(meta.slug),
    getRelatedArticles(meta),
  ]);

  return (
    <>
      <JsonLd data={articleJsonLd(meta)} />
      <ArticleHeader meta={meta} />
      <ArticleBody headings={headings}>
        {/* Pass the map explicitly as well: the provider file is picked once at dev-server start. */}
        <Content components={mdxComponents} />
      </ArticleBody>
      <HomeQuiz
        title="Rozpoznajesz się w tym?"
        lead="Zrób 2-minutowy quiz — 8 pytań, wynik od razu, bez rejestracji i bez oceniania."
      />
      <RelatedArticles articles={related} />
      <HomeCta />
    </>
  );
}
