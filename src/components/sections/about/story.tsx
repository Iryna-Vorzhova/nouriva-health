import Image from "next/image";
import { Fragment } from "react";
import { GridRow, GridSection, HLine, VLine } from "@/components/ui/grid-lines";
import lianaPhoto from "../../../../public/images/home/liana.webp";

const credentials = [
  { number: "/01/", title: "Dietetyka kliniczna (mgr)", detail: "Warszawski Uniwersytet Medyczny" },
  { number: "/02/", title: "Psychodietetyka", detail: "Studia podyplomowe · WSB Merito Gdańsk" },
  { number: "/03/", title: "Zaburzenia odżywiania", detail: "Program OCZO (w trakcie)" },
];

/**
 * O mnie — "Section my story" (desktop 2747:12382, mobile 2748:14587).
 * The same grid as the Home section „Cześć, jestem Liana” (meet-specialist.tsx),
 * with the texts of this page.
 */
export function AboutStory() {
  return (
    <GridSection aria-labelledby="about-story-title">
      <GridRow index={1} className="h-10 lg:h-row" aria-hidden="true" />
      <HLine index={1} />

      {/* Heading */}
      <GridRow index={2}>
        <div
          data-grid-reveal=""
          className="flex flex-col gap-s p-s text-text-primary lg:flex-row lg:flex-wrap lg:items-end lg:justify-between lg:gap-x-gap-5xl lg:gap-y-l lg:p-3xl"
        >
          <h2 id="about-story-title" className="type-h2 lg:min-w-[280px] lg:flex-1">
            Byłam tam, gdzie ty jesteś teraz
          </h2>
          <p className="type-body-l lg:w-[420px]">
            Dietetyczka kliniczna i psychodietetyczka — z własnym doświadczeniem wyjścia z
            zaburzenia odżywiania.
          </p>
        </div>
      </GridRow>
      <HLine index={3} />

      {/* Photo + bio + credentials */}
      <GridRow index={3}>
        <div className="grid lg:grid-cols-[1fr_auto_2fr]">
          <div className="p-3xs">
            <Image
              src={lianaPhoto}
              alt="Liana, dietetyczka kliniczna i psychodietetyczka, w jasnym wnętrzu, z rękami skrzyżowanymi na piersi."
              sizes="(min-width: 1440px) 458px, (min-width: 1024px) calc((100vw - 42px) / 3 - 8px), calc(100vw - 50px)"
              className="aspect-[340/448] w-full rounded-xs object-cover lg:aspect-[458/600]"
            />
          </div>
          <HLine index={4} className="lg:hidden" />
          <VLine index={4} className="hidden lg:block" />

          <div className="flex flex-col lg:gap-gap-xl lg:pt-4xl">
            <div
              data-grid-reveal=""
              className="flex flex-col gap-m p-s text-text-primary lg:gap-gap-xl lg:px-4xl lg:py-0"
            >
              {/* Figma annotation: <p> (lead), not a heading. */}
              <p className="type-h3">
                Przez większość życia nie lubiłam swojego ciała. Jako nastolatka zaczęłam się
                odchudzać, a diety zamieniły się w zaburzenie odżywiania.
              </p>
              <p className="type-body-l">
                Wyszłam z tego dzięki terapii i wiedzy. Dziś pomagam innym przejść tę samą drogę.
              </p>
            </div>
            <div aria-hidden="true" className="hidden h-2.5 lg:block" />

            <div>
              <HLine index={5} />
              <div className="flex flex-col lg:grid lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
                {credentials.map((item, i) => (
                  <Fragment key={item.title}>
                    {i > 0 && (
                      <>
                        <HLine index={5 + i} className="lg:hidden" />
                        <VLine index={6} className="hidden lg:block" />
                      </>
                    )}
                    <div
                      data-grid-reveal=""
                      className="flex flex-col gap-3xs p-s lg:gap-2xs lg:py-l lg:pr-l lg:pl-4xl"
                    >
                      <p className="type-label text-text-secondary">{item.number}</p>
                      <h3 className="type-h5 text-text-primary lg:type-h4">{item.title}</h3>
                      <p className="type-body-s text-text-brand lg:type-caption">{item.detail}</p>
                    </div>
                  </Fragment>
                ))}
              </div>
              <HLine index={8} className="hidden lg:block" />
            </div>
          </div>
        </div>
      </GridRow>
      <HLine index={9} />
      {/* Desktop: the journey section starts with its own padding row. */}
      <div className="lg:hidden">
        <GridRow index={9} className="h-10" aria-hidden="true" />
      </div>
    </GridSection>
  );
}
