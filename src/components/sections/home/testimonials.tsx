import { GridRow, GridSection, HLine, VLine } from "@/components/ui/grid-lines";
import { Icon } from "@/components/ui/icon";

const testimonials = [
  {
    number: "/01/",
    quote:
      "„Pierwszy raz w życiu rozmawiałam o jedzeniu bez wstydu. Liana nie ocenia — i to zmieniło wszystko.”",
    author: "M.K.",
    detail: "28 lat",
  },
  {
    number: "/02/",
    quote:
      "„Ktoś w końcu wyjaśnił mi, DLACZEGO jem tak, jak jem — a nie tylko, co powinnam jeść. To był punkt zwrotny.”",
    author: "A.W.",
    detail: "34 lata",
  },
  {
    number: "/03/",
    quote:
      "„Bałam się, że dostanę kolejny jadłospis i listę zakazanych produktów. Zamiast tego dostałam przestrzeń, żeby zrozumieć siebie.”",
    author: "K.N.",
    detail: "31 lat",
  },
];

// TODO: the ZnanyLekarz profile URL is not in Figma. Ask the client for the real link.
const reviewsUrl = "#";

/** Home — "Section Testimonials" (desktop 2652:725, mobile 2659:11). */
export function HomeTestimonials() {
  return (
    <GridSection className="bg-bg-brand">
      <GridRow index={0} className="h-10 lg:h-row" aria-hidden="true" />
      <HLine index={1} />

      {/* Tag line: h2 + rating */}
      <GridRow index={1}>
        <div
          data-grid-reveal=""
          className="flex flex-col gap-s p-s lg:flex-row lg:flex-wrap lg:items-end lg:gap-x-gap-5xl lg:gap-y-l lg:p-3xl"
        >
          <h2 className="type-h2 text-text-inverse lg:min-w-[280px] lg:flex-1">
            Co mówią osoby, które już zaczęły
          </h2>
          <div className="flex flex-col gap-s lg:w-[420px] lg:gap-xs">
            <p className="flex items-center gap-2xs lg:gap-xs">
              <span className="type-title-m whitespace-nowrap text-text-accent">4,9</span>
              <span className="min-w-0 flex-1 type-body text-text-inverse lg:max-w-[340px]">
                / 5 · ZnanyLekarz i Google · 120+ klientek i klientów
              </span>
            </p>
            <a
              href={reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-2xs self-start type-body-strong text-text-accent underline-offset-4 hover:underline"
            >
              Zobacz wszystkie opinie na ZnanyLekarz
              <Icon
                name="arrow-right"
                size={16}
                className="transition-transform duration-300 group-hover/link:translate-x-1"
              />
            </a>
          </div>
        </div>
      </GridRow>
      <HLine index={2} />

      {/* Cards: one column on the phone, three columns from lg */}
      <ul className="flex flex-col lg:flex-row">
        {testimonials.map((item, i) => (
          <li key={item.author} className="contents">
            {i > 0 && <HLine index={3 + i} className="lg:hidden" />}
            <div className="flex lg:flex-1">
              {/* Left rail: always on the phone, on lg only for the first card */}
              <VLine index={3} className={i > 0 ? "lg:hidden" : undefined} />
              <div className="min-w-0 flex-1 p-3xs">
                <figure
                  data-grid-reveal=""
                  style={{ "--i": i } as React.CSSProperties}
                  className="flex h-full flex-col gap-l bg-bg-surface px-m py-l lg:h-[400px] lg:justify-between lg:p-2xl"
                >
                  <div className="flex flex-col gap-l lg:gap-m">
                    <p aria-hidden="true" className="type-label text-text-secondary">
                      {item.number}
                    </p>
                    <blockquote className="type-h4 text-text-primary">
                      <p>{item.quote}</p>
                    </blockquote>
                  </div>
                  <figcaption className="flex items-baseline gap-2xs whitespace-nowrap">
                    <cite className="type-h5 text-text-primary not-italic">{item.author}</cite>
                    <span className="type-caption text-text-brand">{item.detail}</span>
                  </figcaption>
                </figure>
              </div>
              <VLine index={3} />
            </div>
          </li>
        ))}
      </ul>
      <HLine index={6} />

      <GridRow index={6} className="h-10 lg:h-row" aria-hidden="true" />
      <HLine index={7} className="hidden lg:block" />
    </GridSection>
  );
}
