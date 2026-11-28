/* eslint-disable @next/next/no-img-element -- SVG illustration */
import { Button } from "@/components/ui/button";
import { CheckItem } from "@/components/ui/checkbox";
import { HeroVideo } from "@/components/ui/hero-video";
import { GridRow, GridSection, HLine, PaddingRow, VLine } from "@/components/ui/grid-lines";
import { routes } from "@/lib/site";
import heroPhoto from "../../../../public/images/home/hero-consultation.webp";

const benefits = [
  "Bez diet i zakazów",
  "Sesje online w Polsce i za granicą",
  "Wsparcie dopasowane do ciebie",
  "Podejście oparte na dowodach",
];

/** Home — "Section hero" (desktop 2652:417, mobile 2658:103). */
export function HomeHero() {
  return (
    <GridSection>
      {/* Tag line: eyebrow + the only <h1> */}
      <GridRow index={1}>
        <div
          data-grid-reveal=""
          className="flex flex-col gap-s p-s uppercase lg:items-center lg:px-m lg:py-4xl lg:text-center"
        >
          <p className="type-h6 text-text-secondary">Dietetyka kliniczna i psychodietetyka</p>
          <h1 className="type-h1 text-text-primary">Odbuduj relację z jedzeniem — bez diet</h1>
        </div>
      </GridRow>
      <HLine index={2} />

      {/* Photo + intro */}
      <GridRow index={2}>
        <div className="grid lg:grid-cols-[1fr_auto_333px]">
          <div className="p-3xs">
            <HeroVideo
              src="/videos/home-hero.mp4"
              poster={heroPhoto}
              alt="Kobieta na kanapie rozmawia z dietetyczką podczas konsultacji online na laptopie."
              sizes="(min-width: 1440px) 1056px, (min-width: 1024px) calc(100vw - 424px), calc(100vw - 50px)"
              className="aspect-[340/268] w-full lg:aspect-[1056/790]"
            />
          </div>
          <HLine index={3} className="lg:hidden" />
          <VLine index={3} className="hidden lg:block" />
          <div data-grid-reveal="" className="flex flex-col gap-3xl p-s lg:p-m">
            <p className="type-body-l text-text-primary">
              Uporządkowane, niedietetyczne podejście dla osób zmagających się z nawykami
              żywieniowymi, obrazem ciała lub ciągłym odchudzaniem — łączy dietetykę ze wsparciem
              behawioralnym.
            </p>
            <Button href="#jak-pracujemy" variant="secondary" size="md" className="w-full">
              Zobacz, jak to działa
            </Button>
          </div>
        </div>
      </GridRow>
      <HLine index={4} />

      {/* Benefits: mobile list (in the Phone mockup it comes before the quiz) */}
      <GridRow index={4} className="lg:hidden">
        <ul className="flex flex-col px-s py-2xs">
          {benefits.map((item) => (
            <CheckItem key={item}>{item}</CheckItem>
          ))}
        </ul>
      </GridRow>
      <HLine index={5} className="lg:hidden" />

      {/* Quiz strip: CTA level 2 (button allowed here) */}
      <GridRow index={5}>
        <div className="flex flex-col p-3xs lg:grid lg:grid-cols-[1fr_auto_333px] lg:p-0">
          <div className="flex flex-col justify-center gap-l bg-bg-inverse p-l lg:order-1 lg:px-4xl lg:py-[56px]">
            <p className="type-label text-text-accent uppercase">Quiz · 2 minuty · 8 pytań</p>
            <h2 className="type-h2 text-text-inverse">Która historia jest twoja?</h2>
            <p className="type-body-l text-text-inverse lg:max-w-[620px]">
              Pięć osób, pięć różnych relacji z jedzeniem. Odpowiedz na 8 pytań i sprawdź, która
              historia jest najbliżej twojej
              <span className="hidden lg:inline"> — i jaka forma wsparcia może pasować</span>. Bez
              rejestracji, wynik od razu.
            </p>
            <div className="flex flex-col gap-l pt-2xs lg:flex-row lg:items-center">
              <Button
                href={routes.quiz}
                variant="secondary"
                size="md"
                className="h-12 w-full lg:h-11 lg:w-[240px]"
              >
                Zrób quiz
              </Button>
              <p className="type-caption text-text-inverse">Żadna odpowiedź nie jest zła.</p>
            </div>
          </div>
          <VLine index={6} className="hidden lg:order-2 lg:block" />
          <div className="-order-1 flex h-[292px] items-end justify-center overflow-hidden bg-bg-accent px-l pt-2xl lg:order-3 lg:h-auto">
            <img
              src="/images/personas/hero-woman.svg"
              alt=""
              width={203}
              height={330}
              className="h-[260px] w-auto lg:h-[330px]"
            />
          </div>
        </div>
      </GridRow>
      <HLine index={6} />

      {/* Benefits: desktop row, 4 cells on the grid columns */}
      <div className="hidden lg:flex">
        <VLine index={7} />
        <ul className="grid flex-1 grid-cols-[1fr_auto_1fr_auto_1fr_auto_333px]">
          {benefits.map((item, i) => (
            <li key={item} className="contents">
              {i > 0 && <VLine index={7} />}
              <ul className="flex h-[72px] items-center">
                <CheckItem>{item}</CheckItem>
              </ul>
            </li>
          ))}
        </ul>
        <VLine index={7} />
      </div>
      <HLine index={8} className="hidden lg:block" />

      <div className="lg:hidden">
        <GridRow index={8} className="h-10" aria-hidden="true" />
      </div>
      <div className="hidden lg:block">
        <PaddingRow index={8} />
      </div>
    </GridSection>
  );
}
