import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArticleBody } from "@/components/sections/articles/article-body";
import { ArticleHeader } from "@/components/sections/articles/article-header";
import { RelatedArticles } from "@/components/sections/articles/related-articles";
import { HomeCta } from "@/components/sections/home/cta-star";
import { HomeQuiz } from "@/components/sections/home/quiz-ticker";
import { mdxComponents } from "@/mdx-components";
import { getAllArticles, getArticle, getArticleHeadings, getRelatedArticles } from "@/lib/articles";

// No `export const dynamicParams = false`: it fails the build with `cacheComponents`
// (see node_modules/next/dist/docs/01-app/02-guides/migrating-to-cache-components.md).
// An unknown slug calls notFound() instead.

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
    return { title: "Nie znaleziono strony — Nouriva Health", robots: { index: false } };
  }
  const { meta } = article;
  return {
    title: `${meta.title} — Nouriva Health`,
    description: meta.lead,
    openGraph: {
      type: "article",
      title: meta.title,
      description: meta.lead,
      publishedTime: meta.date,
      authors: ["Liana Bury"],
      images: [{ url: meta.image, alt: meta.imageAlt }],
    },
  };
}

/**
 * Article template: sections in the order of the Figma frame "Artykuł — Desktop" (2756:19661).
 * params are awaited inside <Suspense> (Partial Prefetching): every slug from
 * generateStaticParams is still prerendered with its full content.
 */
export default function ArticlePage({ params }: PageProps<"/artykuly/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-svh" />}>
      <Article params={params} />
    </Suspense>
  );
}

async function Article({ params }: Pick<PageProps<"/artykuly/[slug]">, "params">) {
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
