import type { Metadata } from "next";
import { Big_Shoulders, Inter } from "next/font/google";
import { GridAnimator } from "@/components/motion/grid-animator";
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
  title: "Nouriva Health — dietetyka kliniczna i psychodietetyka",
  description: "Nouriva Health — dietetyka kliniczna i psychodietetyka.",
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
        {children}
      </body>
    </html>
  );
}
