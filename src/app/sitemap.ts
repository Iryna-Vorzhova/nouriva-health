import type { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/articles";
import { absoluteUrl } from "@/lib/seo";
import { routes } from "@/lib/site";

/**
 * sitemap.xml: the public pages only. Not here: /dev/*, /quiz/start (the flow),
 * thank-you and confirmation pages (noindex) and /api.
 * Static pages have no lastModified: there is no real edit date for them.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getAllArticles();

  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl(routes.home), changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl(routes.programs), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl(routes.booking), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl(routes.about), changeFrequency: "yearly", priority: 0.7 },
    { url: absoluteUrl(routes.quiz), changeFrequency: "yearly", priority: 0.7 },
    {
      url: absoluteUrl(routes.articles),
      lastModified: articles[0]?.date,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  return [
    ...pages,
    ...articles.map((article) => ({
      url: absoluteUrl(`${routes.articles}/${article.slug}`),
      lastModified: article.date,
      changeFrequency: "yearly" as const,
      priority: 0.6,
      images: [absoluteUrl(article.image)],
    })),
  ];
}
