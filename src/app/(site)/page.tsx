import { HomeApproach } from "@/components/sections/home/approach";
import { HomeCta } from "@/components/sections/home/cta-star";
import { HomeFaq } from "@/components/sections/home/faq";
import { HomeHero } from "@/components/sections/home/hero";
import { HomeHowItWorks } from "@/components/sections/home/how-it-works";
import { HomeMeetSpecialist } from "@/components/sections/home/meet-specialist";
import { HomeProblem } from "@/components/sections/home/problem";
import { HomeProgramsTeaser } from "@/components/sections/home/programs-teaser";
import { HomeQuiz } from "@/components/sections/home/quiz-ticker";
import { HomeQuote } from "@/components/sections/home/quote";
import { HomeSafety } from "@/components/sections/home/safety";
import { HomeTestimonials } from "@/components/sections/home/testimonials";

/** Home page: sections in the order of the Figma frame "Desktop — PL" (2652:415). */
export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeProblem />
      <HomeApproach />
      <HomeHowItWorks />
      <HomeProgramsTeaser />
      <HomeMeetSpecialist />
      <HomeQuote />
      <HomeTestimonials />
      <HomeFaq />
      <HomeSafety />
      <HomeQuiz />
      <HomeCta />
    </>
  );
}
