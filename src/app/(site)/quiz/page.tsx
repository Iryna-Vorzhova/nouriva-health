import type { Metadata } from "next";
import { routes } from "@/lib/site";
import { HomeCta } from "@/components/sections/home/cta-star";
import { QuizArchetypes } from "@/components/sections/quiz/quiz-archetypes";
import { QuizHero } from "@/components/sections/quiz/quiz-hero";

export const metadata: Metadata = {
  title: "Quiz — Nouriva Health",
  description:
    "Kilka pytań, żeby lepiej zrozumieć twoją relację z jedzeniem — i zobaczyć, jaka forma wsparcia może być dla ciebie. 8 pytań, 2 minuty, wynik od razu.",
};

/** Quiz entry page: sections in the order of the Figma frame "Quiz — Desktop" (2759:26947). */
export default function QuizPage() {
  return (
    <>
      <QuizHero />
      <QuizArchetypes />
      {/* Same texts as on Home („Gotowa na start?”, „Do 90 minut · online · bez zobowiązań”). */}
      <HomeCta quizHref={routes.quizStart} />
    </>
  );
}
