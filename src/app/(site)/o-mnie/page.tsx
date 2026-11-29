import type { Metadata } from "next";
import { AboutApproach } from "@/components/sections/about/approach";
import { AboutJourney } from "@/components/sections/about/journey";
import { AboutPromise } from "@/components/sections/about/promise";
import { AboutStory } from "@/components/sections/about/story";
import { AboutTrust } from "@/components/sections/about/trust";
import { HomeCta } from "@/components/sections/home/cta-star";
import { HomeQuiz } from "@/components/sections/home/quiz-ticker";
import { PageHero } from "@/components/sections/shared/page-hero";
import { routes } from "@/lib/site";
import heroPhoto from "../../../../public/images/home/hero-consultation.webp";
import { JsonLd } from "@/components/seo/json-ld";
import { founderJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "O mnie",
  description:
    "Cześć, jestem Liana — dietetyczka kliniczna i psychodietetyczka. Pomagam wyrwać się z błędnego koła diet i zbudować spokojną relację z jedzeniem, bo sama przeszłam tę drogę.",
  path: "/o-mnie",
});

/** O mnie: sections in the order of the Figma frame "O mnie — Desktop" (2747:11726). */
export default function AboutPage() {
  return (
    <>
      <JsonLd data={founderJsonLd()} />
      <PageHero
        eyebrow="O mnie"
        title="Cześć, jestem Liana"
        image={heroPhoto}
        imageAlt="Liana na kanapie prowadzi konsultację online na laptopie."
        text="Dietetyczka kliniczna i psychodietetyczka. Pomagam wyrwać się z błędnego koła diet i zbudować spokojną relację z jedzeniem — bo sama przeszłam tę drogę."
        cta={{ label: "Umów konsultację", href: routes.booking }}
      />
      <AboutStory />
      <AboutJourney />
      <AboutPromise />
      <AboutApproach />
      <AboutTrust />
      <HomeQuiz
        title="Nie wiesz, od czego zacząć?"
        lead="Zrób 2-minutowy quiz — 8 pytań, wynik od razu, bez rejestracji i bez oceniania."
      />
      <HomeCta
        title={
          <>
            Nie musisz przechodzić przez to <span className="text-text-accent">sama</span>
          </>
        }
        subtitle="Umów pierwszą rozmowę — bez zobowiązań. Albo zrób quiz, jeśli chcesz najpierw sprawdzić, czy to dla ciebie."
        titleClassName="max-lg:text-(length:--font-h1-size) max-lg:leading-(--font-h1-lh) lg:w-full lg:text-left"
      />
    </>
  );
}
