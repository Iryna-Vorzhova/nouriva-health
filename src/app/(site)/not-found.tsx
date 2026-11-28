import { NotFoundContent } from "@/components/sections/not-found/not-found-content";

/**
 * 404 for notFound() inside the (site) pages (e.g. an unknown article slug).
 * It renders inside the (site) layout, so it has no chrome of its own;
 * otherwise the nav and footer would show twice.
 */
export default function SiteNotFound() {
  return <NotFoundContent />;
}
