import type { Metadata } from "next";
import { ArticlesHero } from "@/components/sections/articles/articles-hero";
import { ArticlesList } from "@/components/sections/articles/articles-list";
import { HomeCta } from "@/components/sections/home/cta-star";
import { HomeQuiz } from "@/components/sections/home/quiz-ticker";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Artykuły",
  description:
    "Artykuły o jedzeniu, emocjach i ciele. Rzetelna wiedza prostym językiem — o tym, jak działa twoja relacja z jedzeniem i jak może się zmienić. Bez kultury diet, bez straszenia.",
  path: "/artykuly",
});

/** Artykuły: sections in the order of the Figma frame "Artykuły — Desktop" (2752:15731). */
export default function ArticlesPage() {
  return (
    <>
      <ArticlesHero />
      <ArticlesList />
      <HomeQuiz
        title="Nie wiesz, od czego zacząć?"
        lead="Zrób 2-minutowy quiz — 8 pytań, wynik od razu, bez rejestracji i bez oceniania."
      />
      <HomeCta />
    </>
  );
}
