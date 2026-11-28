import {
  programs,
  type Program,
  type ProgramSlug,
} from "@/components/sections/home/programs-teaser";

/**
 * Card content on /programy (Figma 2736:8646, mobile 2739:10333).
 * Same programs as Home (name, duration, price, illustration, link), but this
 * page shows other benefit lists, a "price per session" line and a white button
 * on the first card.
 */
const pricingOverrides: Record<ProgramSlug, Partial<Program>> = {
  konsultacja: {
    features: [
      "Do 90 minut online (Zoom / Google Meet)",
      "Rozmowa o twojej historii i celach",
      "Uczciwa ocena, czy do siebie pasujemy",
      "Bez zobowiązań",
    ],
    // Figma: white (secondary) button here; the lime one is in the CTA section below.
    cta: { label: "Umów konsultację", variant: "secondary" },
  },
  "start-4": {
    saving: "190 zł / sesja · 80 zł taniej",
    features: [
      "4 sesje co tydzień (pierwsza do 90 min)",
      "Indywidualny plan",
      "Materiały między sesjami",
      "Wsparcie mailowe",
      "Do wykorzystania w ciągu 2 miesięcy",
    ],
  },
  "program-8": {
    saving: "~174 zł / sesja · 130 zł taniej",
    features: [
      "8 sesji co tydzień (50 min)",
      "Indywidualny program pracy",
      "Wszystkie materiały między sesjami",
      "Wsparcie mailowe",
      "Podsumowanie i plan na dalej",
    ],
  },
};

export const pricingPrograms: Program[] = programs.map((program) => ({
  ...program,
  ...pricingOverrides[program.slug],
}));
