import type { MDXComponents } from "mdx/types";

/**
 * Required by @next/mdx in the App Router.
 * Article typography is set in the article template (Phase 5).
 */
const components: MDXComponents = {};

export function useMDXComponents(): MDXComponents {
  return components;
}
