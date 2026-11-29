import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

/**
 * robots.txt: everything is open except the API and dev pages.
 * The quiz flow, thank-you and confirmation pages are NOT blocked here on purpose:
 * they have <meta name="robots" content="noindex">, and Google must crawl a page to see it.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/dev/"],
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
