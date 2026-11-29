import type { Metadata } from "next";
import { BookingConfirmation } from "@/components/sections/booking/confirmation";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Potwierdzenie rezerwacji",
  description:
    "Twoja sesja jest zarezerwowana. Potwierdzenie z linkiem do spotkania wysłałam na twój e-mail.",
  path: "/umow-konsultacje/potwierdzenie",
  // A thank-you page: not for search results.
  noindex: true,
});

/**
 * „Potwierdzenie rezerwacji” — Figma desktop 2768:34728, mobile 2768:35132.
 * `searchParams` is a Promise: it is passed down and read inside <Suspense>.
 */
export default function BookingConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return <BookingConfirmation searchParams={searchParams} />;
}
