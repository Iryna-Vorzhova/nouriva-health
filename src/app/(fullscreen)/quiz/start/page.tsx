import type { Metadata } from "next";
import { QuizFlow } from "@/components/sections/quiz/quiz-flow";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Quiz",
  description:
    "8 pytań o twoją relację z jedzeniem. Wynik od razu, bez rejestracji i bez oceniania. To nie jest diagnoza.",
  path: "/quiz/start",
  // The flow itself is not a landing page: /quiz is the page to index.
  noindex: true,
});

/** The full-screen quiz flow (Figma Q1 2775:39646 … E-mail 2776:42869). */
export default function QuizStartPage() {
  return <QuizFlow />;
}
