import type { Metadata } from "next";
import { BookingAfter } from "@/components/sections/booking/after-booking";
import { BookingHero } from "@/components/sections/booking/booking-hero";
import { BookingQuote } from "@/components/sections/booking/booking-quote";
import { BOOKING_SECTION_ID, BookingSection } from "@/components/sections/booking/booking-section";
import { BookingExpectations } from "@/components/sections/booking/expectations";
import { HomeFaq } from "@/components/sections/home/faq";
import { HomeQuiz } from "@/components/sections/home/quiz-ticker";
import type { AccordionItem } from "@/components/ui/accordion";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Umów konsultację",
  description:
    "Umów pierwszą rozmowę: do 90 minut, online przez Zoom lub Google Meet, 270 zł. Wybierz termin, który ci pasuje — bez dalszych zobowiązań i bez przygotowań.",
  path: "/umow-konsultacje",
});

// Questions and answers: Figma 2765:29882 („A jeśli…?”).
const bookingFaq: AccordionItem[] = [
  {
    question: "A jeśli zmienię zdanie?",
    answer:
      "Możesz bezpłatnie przełożyć lub odwołać sesję — daj znać najpóźniej 24 godziny wcześniej.",
  },
  {
    question: "A jeśli nie będę wiedziała, co powiedzieć?",
    answer: "To normalne. Poprowadzę rozmowę — nie musisz niczego przygotowywać.",
  },
  {
    question: "A jeśli to dla mnie za wcześnie?",
    answer: "Zacznij od jednej sesji. Bez presji, żeby decydować się na coś więcej.",
  },
];

/** „Umów konsultację” — Figma desktop 2765:29751, mobile 2766:32829. */
export default function BookingPage() {
  return (
    <>
      <BookingHero
        eyebrow="Pierwsza konsultacja"
        title="Umów pierwszą rozmowę"
        text="Do 90 minut, online. Wybierz termin, który ci pasuje — bez dalszych zobowiązań. Nie musisz się przygotowywać, wystarczy, że przyjdziesz."
      />
      <BookingSection />
      <BookingAfter />
      <BookingExpectations />
      <BookingQuote bookingHref={`#${BOOKING_SECTION_ID}`} />
      <HomeFaq
        title="A jeśli…?"
        lead="Najczęstsze obawy przed pierwszą rozmową — i krótkie odpowiedzi."
        mailTitle="Nadal nie wiesz?"
        mailText="Napisz — każdą wiadomość czytam sama."
        tone="light"
        items={bookingFaq}
      />
      <HomeQuiz
        title="Nie wiesz jeszcze, czy to dla ciebie?"
        lead="Zrób 2-minutowy quiz — 8 pytań, wynik od razu, bez rejestracji i bez oceniania."
      />
    </>
  );
}
