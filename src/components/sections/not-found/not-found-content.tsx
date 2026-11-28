import { HomeCta } from "@/components/sections/home/cta-star";
import { HomeQuiz } from "@/components/sections/home/quiz-ticker";
import { NotFoundSection } from "./not-found-section";

/** Sections of the 404 page (Figma 2772:34875), without the site chrome. */
export function NotFoundContent() {
  return (
    <>
      <NotFoundSection />
      <HomeQuiz
        title="Nie wiesz, od czego zacząć?"
        lead="Zrób 2-minutowy quiz — 8 pytań, wynik od razu, bez rejestracji i bez oceniania."
      />
      <HomeCta showQuizLink={false} />
    </>
  );
}
