import type { Metadata } from "next";
import { EmailGuideBar } from "@/components/layout/email-guide-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { NotFoundContent } from "@/components/sections/not-found/not-found-content";

export const metadata: Metadata = {
  title: "Nie znaleziono strony — Nouriva Health",
  description: "Tej strony tu nie ma. Mogła zostać przeniesiona albo link był nieaktualny.",
  robots: { index: false },
};

/**
 * 404 page (Figma 2772:34875, mobile 2772:37776) for every unknown URL.
 * The root not-found renders in the root layout only, so it adds the site chrome itself,
 * like src/app/(site)/layout.tsx. notFound() inside (site) uses (site)/not-found.tsx.
 */
export default function NotFound() {
  return (
    <>
      <a
        href="#tresc"
        className="sr-only z-50 rounded-xs bg-bg-accent px-s py-2xs type-body-strong focus:not-sr-only focus:fixed focus:top-2xs focus:left-2xs"
      >
        Przejdź do treści
      </a>
      <SiteHeader />
      <main id="tresc" className="flex-1">
        <NotFoundContent />
      </main>
      <EmailGuideBar />
      <SiteFooter />
    </>
  );
}
