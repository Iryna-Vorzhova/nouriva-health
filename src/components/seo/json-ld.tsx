import { type JsonLd as JsonLdData, serializeJsonLd } from "@/lib/seo";

/**
 * Structured data (schema.org) as a `<script type="application/ld+json">`.
 * Server component: the JSON is in the HTML, no client JS.
 */
export function JsonLd({ data }: { data: JsonLdData | JsonLdData[] }) {
  return (
    <script
      type="application/ld+json"
      // The content is our own JSON with `<` escaped (see serializeJsonLd).
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
