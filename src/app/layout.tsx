import type { Metadata } from "next";
import localFont from "next/font/local";
import { GridAnimator } from "@/components/motion/grid-animator";
import { MotionProvider } from "@/components/motion/motion-provider";
import { authorName, defaultOpenGraph, siteDescription, siteName, siteUrl } from "@/lib/seo";
import { routes } from "@/lib/site";
import "./globals.css";

/*
 * Self-hosted fonts (Google Fonts, OFL), subset to the characters the site uses:
 * ASCII, Polish letters and typographic punctuation („ ” – — … · → ‹ › ≥).
 * - Big Shoulders: optical size fixed at 72 ("Big Shoulders Display" from Figma),
 *   variable weight 500–900.
 * - Inter: variable weight 400–600.
 * 2 files / ~73 KB instead of 4 files / ~234 KB. If new text uses other characters,
 * the browser shows them in the fallback font: re-download the subset (see README).
 */
const bigShoulders = localFont({
  src: "./fonts/big-shoulders-display.woff2",
  variable: "--font-big-shoulders",
  weight: "500 900",
  display: "swap",
  // No metrics for this font, so the fallback is set by hand.
  adjustFontFallback: false,
  fallback: ["Arial Narrow", "sans-serif"],
});

const inter = localFont({
  src: "./fonts/inter.woff2",
  variable: "--font-inter",
  weight: "400 600",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  // Absolute URLs for canonical links and Open Graph images. Set NEXT_PUBLIC_SITE_URL on Vercel (Phase 8).
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} — dietetyka kliniczna i psychodietetyka`,
    template: `%s — ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: authorName, url: routes.about }],
  openGraph: {
    ...defaultOpenGraph,
    title: `${siteName} — dietetyka kliniczna i psychodietetyka`,
    description: siteDescription,
  },
  twitter: { card: "summary_large_image" },
  // The icon is src/app/favicon.ico (file convention: Next.js adds the <link> itself).
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pl"
      data-scroll-behavior="smooth"
      className={`${bigShoulders.variable} ${inter.variable} antialiased`}
    >
      <body className="flex min-h-svh flex-col">
        <GridAnimator />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
