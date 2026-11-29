import type { Metadata } from "next";
import { Big_Shoulders, Inter } from "next/font/google";
import { GridAnimator } from "@/components/motion/grid-animator";
import { MotionProvider } from "@/components/motion/motion-provider";
import { authorName, defaultOpenGraph, siteDescription, siteName, siteUrl } from "@/lib/seo";
import { routes } from "@/lib/site";
import "./globals.css";

const bigShoulders = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin", "latin-ext"],
  weight: "variable",
  axes: ["opsz"],
  display: "swap",
  // next/font has no metrics for this font, so we set the fallback by hand.
  adjustFontFallback: false,
  fallback: ["Arial Narrow", "sans-serif"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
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
