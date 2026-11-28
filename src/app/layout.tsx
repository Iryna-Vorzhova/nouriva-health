import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nouriva Health — dietetyka kliniczna i psychodietetyka",
  description: "Nouriva Health — dietetyka kliniczna i psychodietetyka.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
