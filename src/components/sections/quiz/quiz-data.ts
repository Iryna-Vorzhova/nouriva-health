import type { ProgramSlug } from "@/components/sections/home/programs-teaser";
import type { PersonaId } from "@/components/sections/home/quiz-ticker";
import { routes } from "@/lib/site";
import type { QuizPersonaId } from "./scoring";

/**
 * Quiz content from Figma (flow 2775:39646 … 2776:41843, entry page 2759:26947).
 * Texts are copied 1:1 from the frames.
 */

/** The full-screen quiz flow. TODO: add `quizStart: "/quiz/start"` to `routes` in src/lib/site.ts. */
export const quizStartHref = routes.quizStart;

export type QuizAnswer = {
  label: string;
  /** The persona this answer points to (by its meaning, not by its position). */
  persona: QuizPersonaId;
};

export type QuizQuestion = {
  eyebrow: string;
  title: string;
  /** Illustration in the left panel (desktop), as in the Figma frame. */
  illustration: PersonaId;
  answers: readonly [QuizAnswer, QuizAnswer, QuizAnswer, QuizAnswer];
};

export const quizQuestions: readonly QuizQuestion[] = [
  {
    eyebrow: "Myśli o jedzeniu",
    title: "Jak często w ciągu dnia myślisz o jedzeniu, kaloriach lub wadze?",
    illustration: "na-rozdrozu",
    answers: [
      { label: "Prawie bez przerwy — zajmuje mi to głowę", persona: "weteranka-diet" },
      { label: "Głównie w stresie albo gdy targają mną emocje", persona: "jedzenie-na-emocje" },
      { label: "Zwykle gdy patrzę w lustro albo staję na wadze", persona: "na-wojnie-z-cialem" },
      { label: "Czasem — trudno powiedzieć, jak często", persona: "na-rozdrozu" },
    ],
  },
  {
    eyebrow: "Emocje",
    title: "Czy zdarza ci się jeść w odpowiedzi na emocje — stres, nudę, smutek?",
    illustration: "jedzenie-na-emocje",
    answers: [
      {
        label: "Tak, bardzo często — to mój główny sposób radzenia sobie",
        persona: "jedzenie-na-emocje",
      },
      { label: "Rzadko — częściej się ograniczam, niż objadam", persona: "weteranka-diet" },
      { label: "Zdarza się, gdy źle czuję się w swoim ciele", persona: "na-wojnie-z-cialem" },
      { label: "Nie wiem — nie zwracałam na to uwagi", persona: "na-rozdrozu" },
    ],
  },
  {
    eyebrow: "Historia diet",
    title: "Jak opisałabyś swoją historię z dietami?",
    illustration: "weteranka-diet",
    answers: [
      { label: "Próbowałam wielu — zwykle wracałam do punktu wyjścia", persona: "weteranka-diet" },
      { label: "Jem „emocjami”, więc diety nigdy nie trwały długo", persona: "jedzenie-na-emocje" },
      { label: "Odchudzałam się głównie z powodu wyglądu", persona: "na-wojnie-z-cialem" },
      { label: "Nie mam wyraźnej historii z dietami", persona: "na-rozdrozu" },
    ],
  },
  {
    eyebrow: "Relacja z ciałem",
    title: "Jak na co dzień czujesz się w swoim ciele?",
    illustration: "na-wojnie-z-cialem",
    answers: [
      { label: "Unikam luster i zdjęć — nie czuję się swobodnie", persona: "na-wojnie-z-cialem" },
      { label: "Zależy, jak restrykcyjnie ostatnio się odżywiałam", persona: "weteranka-diet" },
      { label: "Zmienia się razem z moimi emocjami", persona: "jedzenie-na-emocje" },
      { label: "Raczej neutralnie — ale coś mnie tu sprowadziło", persona: "na-rozdrozu" },
    ],
  },
  {
    eyebrow: "Ruch",
    title: "Ruch jest dla ciebie przyjemnością czy obowiązkiem?",
    illustration: "a-moze-ty",
    answers: [
      { label: "Ćwiczę, żeby „odpracować” to, co zjadłam", persona: "weteranka-diet" },
      { label: "Ruch zależy od mojego nastroju i emocji", persona: "jedzenie-na-emocje" },
      { label: "Ćwiczę głównie po to, żeby zmienić wygląd", persona: "na-wojnie-z-cialem" },
      { label: "Nie mam wyraźnej relacji z ruchem", persona: "na-rozdrozu" },
    ],
  },
  {
    eyebrow: "Po jedzeniu",
    title: "Czy po jedzeniu często pojawia się poczucie winy?",
    illustration: "jedzenie-na-emocje",
    answers: [
      { label: "Tak, zwłaszcza gdy „złamię” dietę", persona: "weteranka-diet" },
      { label: "Tak, zwłaszcza po jedzeniu z emocji", persona: "jedzenie-na-emocje" },
      { label: "Tak, bo myślę o tym, jak to wpłynie na moje ciało", persona: "na-wojnie-z-cialem" },
      { label: "Czasem, ale nie wiem dlaczego", persona: "na-rozdrozu" },
    ],
  },
  {
    eyebrow: "Szukanie pomocy",
    title: "Czy szukałaś już wcześniej pomocy w tej sprawie?",
    illustration: "na-rozdrozu",
    answers: [
      { label: "Tak, próbowałam różnych diet i programów", persona: "weteranka-diet" },
      { label: "Byłam u terapeuty albo specjalisty od emocji", persona: "jedzenie-na-emocje" },
      { label: "Próbowałam, ale skupiałam się na wyglądzie", persona: "na-wojnie-z-cialem" },
      { label: "Nie, to mój pierwszy krok", persona: "na-rozdrozu" },
    ],
  },
  {
    eyebrow: "Twoja potrzeba",
    title: "Czego najbardziej potrzebujesz teraz?",
    illustration: "a-moze-ty",
    answers: [
      { label: "Wyrwać się z błędnego koła diet na dobre", persona: "weteranka-diet" },
      { label: "Zrozumieć, dlaczego jem z emocji", persona: "jedzenie-na-emocje" },
      { label: "Dobrze czuć się we własnym ciele", persona: "na-wojnie-z-cialem" },
      { label: "Po prostu z kimś o tym porozmawiać", persona: "na-rozdrozu" },
    ],
  },
];

export type QuizResult = {
  /** Two short paragraphs under the result title. */
  paragraphs: readonly [string, string];
  /** Recommended program (slug from `programs`) and why it fits. */
  program: ProgramSlug;
  reason: string;
};

/**
 * Result texts per persona. The title is „Twój typ relacji z jedzeniem — <persona name>”.
 * Only „Weteranka diet” has texts in Figma (2776:41843).
 */
export const quizResults: Record<QuizPersonaId, QuizResult> = {
  "weteranka-diet": {
    paragraphs: [
      "Próbowałaś wielu diet — i każda kończyła się powrotem do punktu wyjścia. To nie kwestia silnej woli. Diety po prostu tak działają: dają chwilową kontrolę, a potem efekt odbicia.",
      "Czas spojrzeć na to inaczej — i popracować nad tym, co jest pod spodem.",
    ],
    program: "program-8",
    reason:
      "Twoje schematy budowały się latami — głębsza, uporządkowana praca daje im realną szansę na zmianę.",
  },
  // TODO: client approval (draft, not in Figma)
  "jedzenie-na-emocje": {
    paragraphs: [
      "Jedzenie bywa twoim sposobem na stres, zmęczenie albo smutek. To nie brak silnej woli. To strategia, która kiedyś pomagała ci przetrwać trudne chwile — i dlatego tak trudno ją zostawić.",
      "Czas poznać inne sposoby na emocje — i zrozumieć, co naprawdę się za nimi kryje.",
    ],
    program: "start-4",
    reason:
      "W 4 sesjach nazwiemy twoje wyzwalacze i zbudujemy narzędzia, których użyjesz od razu, gdy pojawią się emocje.",
  },
  // TODO: client approval (draft, not in Figma)
  "na-wojnie-z-cialem": {
    paragraphs: [
      "Twoje ciało częściej wydaje się przeciwnikiem niż domem. Lustro, waga albo zdjęcie potrafią zepsuć cały dzień — a jedzenie staje się narzędziem, żeby coś w sobie „naprawić”.",
      "Czas zawrzeć rozejm — i nauczyć się traktować ciało z większą życzliwością.",
    ],
    program: "program-8",
    reason:
      "Obraz ciała zmienia się powoli — 8 tygodni daje czas, żeby budować nową relację z ciałem krok po kroku.",
  },
  // TODO: client approval (draft, not in Figma)
  "na-rozdrozu": {
    paragraphs: [
      "Czujesz, że w twojej relacji z jedzeniem coś nie gra — ale trudno ci to nazwać. To zupełnie w porządku. Wiele osób zaczyna właśnie od tego miejsca.",
      "Czas na spokojną rozmowę — bez presji i bez gotowych odpowiedzi.",
    ],
    program: "konsultacja",
    reason: "Jedna rozmowa pomoże nazwać to, co czujesz, i wybrać kolejny krok — bez zobowiązań.",
  },
};

/** „Archetypy” section on /quiz (Archetype card, 2759:3617). Texts from Figma. */
export const quizArchetypes: readonly { persona: PersonaId; description: string }[] = [
  {
    persona: "weteranka-diet",
    description: "Próbowałaś każdej diety — i zawsze wracałaś do punktu wyjścia.",
  },
  { persona: "jedzenie-na-emocje", description: "Jedzenie to twój sposób na trudne emocje." },
  {
    persona: "na-wojnie-z-cialem",
    description: "Twoje ciało wydaje się czymś, z czym walczysz.",
  },
  { persona: "na-rozdrozu", description: "Czujesz, że coś jest nie tak — ale trudno to nazwać." },
  {
    persona: "a-moze-ty",
    description:
      "Może twoja historia jest inna. Większość osób nie mieści się w jednym schemacie — quiz pokaże twój własny.",
  },
];
