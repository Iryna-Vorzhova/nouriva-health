import Image from "next/image";
import { GridRow, GridSection, HLine, PaddingRow } from "@/components/ui/grid-lines";
import { cn } from "@/lib/cn";
import photo1 from "../../../../public/images/home/how-1-pierwsza-rozmowa.webp";
import photo2 from "../../../../public/images/home/how-2-twoja-sciezka.webp";
import photo3 from "../../../../public/images/home/how-3-stale-wsparcie.webp";
import photo4 from "../../../../public/images/home/how-4-trwala-zmiana.webp";
import { HowItWorksSlideIn, HowItWorksSticky, type HowStep } from "./how-it-works-motion";

const steps: HowStep[] = [
  {
    title: "Pierwsza rozmowa",
    description:
      "Zaczynamy od zrozumienia, gdzie jesteś. Bez testów i pomiarów — szczera rozmowa o tym, co cię tu sprowadziło.",
    photo: photo1,
    alt: "Uśmiechnięta kobieta podczas rozmowy wideo z dietetyczką.",
  },
  {
    title: "Twoja ścieżka",
    description: "Razem budujemy podejście, które pasuje do twojego życia — a nie odwrotnie.",
    photo: photo2,
    alt: "Laptop na drewnianym stole, na ekranie plan współpracy.",
  },
  {
    title: "Stałe wsparcie",
    description:
      "Cotygodniowe sesje, materiały między spotkaniami i prawdziwe zmiany w codziennym życiu.",
    photo: photo3,
    alt: "Dłoń trzyma telefon z rozmową na czacie z dietetyczką.",
  },
  {
    title: "Trwała zmiana",
    description:
      "Celem nie są szybkie efekty. Celem jest sposób życia, od którego nie musisz uciekać.",
    photo: photo4,
    alt: "Laptop z podsumowaniem ośmiu tygodni pracy, obok filiżanka herbaty, notes i kwiaty.",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Home — "Section how it work" (desktop 2652:523, mobile 2658:360).
 * Desktop: sticky scroll story (client part in how-it-works-motion.tsx).
 * Mobile: a plain list, each photo slides in once.
 * No ancestor of the sticky block may have overflow: hidden.
 */
export function HomeHowItWorks() {
  return (
    <GridSection id="jak-pracujemy" aria-labelledby="jak-pracujemy-title">
      <div className="lg:hidden">
        <GridRow index={1} className="h-10" aria-hidden="true" />
      </div>
      <div className="hidden lg:block">
        <PaddingRow index={1} />
      </div>
      <HLine index={2} />

      {/* Heading */}
      <GridRow index={2}>
        <div
          data-grid-reveal=""
          className="flex flex-col gap-s px-s py-l lg:flex-row lg:flex-wrap lg:items-end lg:gap-gap-5xl lg:p-3xl"
        >
          <h2 id="jak-pracujemy-title" className="type-h2 text-text-primary lg:min-w-0 lg:flex-1">
            Jak pracujemy razem
          </h2>
          <p className="type-body-l text-text-primary lg:w-[420px]">
            Krok po kroku, bez pośpiechu. Uporządkowany proces — na tyle elastyczny, by pasował do
            twojego życia.
          </p>
        </div>
      </GridRow>
      <HLine index={3} />

      {/* Desktop: sticky story. The track (4 × 100svh) sits between the side rails. */}
      <div className="hidden lg:block">
        <GridRow index={3}>
          <HowItWorksSticky steps={steps} />
        </GridRow>
      </div>

      {/* Mobile: plain list, no sticky */}
      <div className="lg:hidden">
        <GridRow index={3}>
          <ol>
            {steps.map((step, i) => (
              <li key={step.title}>
                {i > 0 && <HLine index={4 + i} />}
                <div className="flex flex-col gap-s px-3xs pt-l pb-3xs">
                  <div className="flex flex-col gap-2xs px-xs">
                    <div
                      aria-hidden="true"
                      className="flex justify-between whitespace-nowrap type-label"
                    >
                      <span className="text-text-brand">/{pad(i + 1)}/</span>
                      <span className="text-text-secondary">
                        {pad(i + 1)} / {pad(steps.length)}
                      </span>
                    </div>
                    {/* In the Phone mockup the first step uses the larger "Active" style. */}
                    <h3 className={cn("text-text-primary", i === 0 ? "type-h3" : "type-h4")}>
                      {step.title}
                    </h3>
                    <p className={cn("text-text-primary", i === 0 ? "type-body-m" : "type-body")}>
                      {step.description}
                    </p>
                  </div>
                  <HowItWorksSlideIn>
                    <Image
                      src={step.photo}
                      alt={step.alt}
                      sizes="calc(100vw - 50px)"
                      className="aspect-[340/268] w-full object-cover"
                    />
                  </HowItWorksSlideIn>
                </div>
              </li>
            ))}
          </ol>
        </GridRow>
      </div>

      <HLine index={8} />
      <div className="lg:hidden">
        <GridRow index={8} className="h-10" aria-hidden="true" />
      </div>
      <div className="hidden lg:block">
        <PaddingRow index={8} />
      </div>
    </GridSection>
  );
}
