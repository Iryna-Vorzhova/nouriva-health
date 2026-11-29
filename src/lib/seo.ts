import type { Metadata } from "next";
import type { ArticleMeta } from "@/lib/articles";
import { contact, routes } from "@/lib/site";

/**
 * SEO helpers: the site URL, absolute URLs and JSON-LD builders (schema.org).
 * JSON-LD uses only facts that the site shows. No address, phone, ratings or
 * invented prices.
 */

/**
 * Base URL without a trailing slash.
 * 1. NEXT_PUBLIC_SITE_URL — set it when the site has its own domain.
 * 2. VERCEL_PROJECT_PRODUCTION_URL — set by Vercel on every deployment (the production
 *    *.vercel.app or custom domain). Canonical URLs on previews then point to production.
 * 3. http://localhost:3000 — local development.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/+$/, "");

export const siteName = "Nouriva Health";

export const siteDescription =
  "Dietetyka kliniczna i psychodietetyka online. Pomagam wyrwać się z błędnego koła diet i zbudować spokojną relację z jedzeniem — bez kultury diet i bez oceniania.";

/** "/o-mnie" → "https://example.com/o-mnie". Absolute URLs are returned as they are. */
export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Open Graph defaults. A page that sets `openGraph` replaces the parent object (also the
 * image from src/app/opengraph-image.tsx), so spread these. The default image is listed here
 * for that reason; articles replace it with their photo.
 */
export const defaultOpenGraph = {
  type: "website",
  locale: "pl_PL",
  siteName,
  images: [
    {
      url: "/opengraph-image",
      width: 1200,
      height: 630,
      alt: `${siteName} — dietetyka kliniczna i psychodietetyka`,
    },
  ],
} satisfies Metadata["openGraph"];

/** Title with the site name, as the root `title.template` makes it. */
export function fullTitle(title: string): string {
  return `${title} — ${siteName}`;
}

type PageMetadataInput = {
  /** Short title; the root template adds „ — Nouriva Health”. */
  title: string;
  description: string;
  /** Path of the page, e.g. "/programy". Used for the canonical URL and og:url. */
  path: string;
  /** Thank-you pages and flows: not in search results, no canonical. */
  noindex?: boolean;
};

/**
 * Metadata for one page: title, description, canonical (relative: the root layout
 * sets metadataBase) and Open Graph. The Open Graph image comes from
 * src/app/opengraph-image.tsx unless the page sets its own.
 */
export function pageMetadata({ title, description, path, noindex }: PageMetadataInput): Metadata {
  return {
    title,
    description,
    ...(noindex ? { robots: { index: false } } : { alternates: { canonical: path } }),
    openGraph: { ...defaultOpenGraph, title: fullTitle(title), description, url: path },
  };
}

/* ---------- JSON-LD ---------- */

export type JsonLd = Record<string, unknown>;

const businessId = absoluteUrl("/#business");
const founderId = absoluteUrl(`${routes.about}#liana`);
const logoUrl = absoluteUrl("/images/logo/nouriva.svg");

/** The name the site shows as the article author and in the booking summary. */
export const authorName = "Liana Bury";
export const authorJobTitle = "Dietetyczka kliniczna i psychodietetyczka";

/** A short reference to the business, for `worksFor`, `provider` and `publisher`. */
const businessRef = { "@type": "MedicalBusiness", "@id": businessId, name: siteName } as const;
const founderRef = { "@type": "Person", "@id": founderId, name: authorName } as const;

/**
 * Home: the practice. MedicalBusiness (not ProfessionalService): clinical dietetics is
 * health care, and MedicalBusiness can state the medical specialty (DietNutrition).
 * Sessions are online only, so there is no address.
 */
export function businessJsonLd(): JsonLd {
  return {
    "@type": "MedicalBusiness",
    "@id": businessId,
    name: siteName,
    url: absoluteUrl("/"),
    logo: logoUrl,
    image: absoluteUrl("/opengraph-image"),
    description: siteDescription,
    email: contact.email,
    medicalSpecialty: "https://schema.org/DietNutrition",
    areaServed: { "@type": "Country", name: "Polska" },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: contact.email,
      availableLanguage: "pl",
      areaServed: "PL",
    },
    // serviceType belongs to Service, so each service is an Offer without a price here.
    makesOffer: ["Dietetyka kliniczna", "Psychodietetyka", "Konsultacje online"].map(
      (serviceType) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", serviceType, provider: { "@id": businessId } },
      }),
    ),
    founder: founderRef,
  };
}

/** /o-mnie: Liana. Qualifications as listed on the page (completed ones only). */
export function founderJsonLd(): JsonLd {
  return {
    "@type": "Person",
    "@id": founderId,
    name: authorName,
    givenName: "Liana",
    jobTitle: authorJobTitle,
    url: absoluteUrl(routes.about),
    image: absoluteUrl("/images/home/liana.webp"),
    worksFor: businessRef,
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Warszawski Uniwersytet Medyczny" },
      { "@type": "CollegeOrUniversity", name: "WSB Merito Gdańsk" },
    ],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        name: "Dietetyka kliniczna (mgr)",
        credentialCategory: "degree",
        recognizedBy: { "@type": "CollegeOrUniversity", name: "Warszawski Uniwersytet Medyczny" },
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Psychodietetyka — studia podyplomowe",
        credentialCategory: "certificate",
        recognizedBy: { "@type": "CollegeOrUniversity", name: "WSB Merito Gdańsk" },
      },
    ],
    knowsAbout: ["Dietetyka kliniczna", "Psychodietetyka", "Zaburzenia odżywiania"],
  };
}

export type OfferInput = {
  name: string;
  /** Price as shown on the site, e.g. "1 390 zł". */
  price: string;
  description: string;
  url: string;
};

/** "1 390 zł" → "1390". */
function priceValue(price: string): string {
  return price.replace(/[^\d,.]/g, "").replace(",", ".");
}

/** /programy: the services with the prices that the page shows (PLN). */
export function programsJsonLd(offers: OfferInput[]): JsonLd {
  return {
    "@type": "Service",
    name: "Programy i cennik",
    serviceType: "Psychodietetyka i dietetyka kliniczna online",
    url: absoluteUrl(routes.programs),
    provider: businessRef,
    areaServed: { "@type": "Country", name: "Polska" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Programy i cennik",
      itemListElement: offers.map((offer) => ({
        "@type": "Offer",
        name: offer.name,
        price: priceValue(offer.price),
        priceCurrency: "PLN",
        url: absoluteUrl(offer.url),
        availability: "https://schema.org/InStock",
        itemOffered: {
          "@type": "Service",
          name: offer.name,
          description: offer.description,
          provider: { "@id": businessId },
        },
      })),
    },
  };
}

/** Article page: Article + BreadcrumbList. */
export function articleJsonLd(meta: ArticleMeta): JsonLd[] {
  const url = absoluteUrl(`${routes.articles}/${meta.slug}`);
  return [
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: meta.title,
      description: meta.lead,
      datePublished: meta.date,
      image: [absoluteUrl(meta.image)],
      inLanguage: "pl-PL",
      articleSection: meta.category,
      mainEntityOfPage: url,
      author: { ...founderRef, jobTitle: authorJobTitle, url: absoluteUrl(routes.about) },
      publisher: {
        "@type": "Organization",
        name: siteName,
        url: absoluteUrl("/"),
        logo: { "@type": "ImageObject", url: logoUrl },
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: siteName, item: absoluteUrl("/") },
        { name: "Artykuły", item: absoluteUrl(routes.articles) },
        { name: meta.title, item: url },
      ].map((crumb, index) => ({ "@type": "ListItem", position: index + 1, ...crumb })),
    },
  ];
}

/** One JSON-LD document. `<` is escaped (Next.js JSON-LD guide) so the script cannot be closed early. */
export function serializeJsonLd(data: JsonLd | JsonLd[]): string {
  const graph = Array.isArray(data) ? data : [data];
  const doc =
    graph.length === 1
      ? { "@context": "https://schema.org", ...graph[0] }
      : { "@context": "https://schema.org", "@graph": graph };
  return JSON.stringify(doc).replace(/</g, "\\u003c");
}
