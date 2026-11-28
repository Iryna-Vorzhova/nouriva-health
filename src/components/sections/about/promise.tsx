import Image from "next/image";
import { Button } from "@/components/ui/button";
import { routes } from "@/lib/site";
import promiseBg from "../../../../public/images/home/quote-liana-bg.webp";

/**
 * O mnie — "Section my promise" (desktop 2747:12415, mobile 2748:14609).
 * The same photo as the Home quote, under the overlay token (#091E14 at 70%).
 * Static: Figma has no motion and no note for this section.
 */
export function AboutPromise() {
  return (
    <section
      aria-label="Moja obietnica"
      className="relative isolate flex items-center justify-center px-l py-24 lg:min-h-[857px] lg:px-page lg:py-section"
    >
      <Image src={promiseBg} alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-bg-overlay" />

      <div className="flex w-full max-w-[1043px] flex-col items-center gap-gap-3xl text-center lg:gap-m">
        {/* Figma annotation: <blockquote>, not a heading. */}
        <blockquote className="type-title-l w-full text-text-accent normal-case">
          <p>
            „Kiedy do mnie przyjdziesz, nie spotka cię ocenianie, krytyka ani poczucie, że coś ci
            się nie udało.”
          </p>
        </blockquote>
        <p className="type-body text-text-inverse lg:type-body-l">
          Moja obietnica — możesz czuć się tu swobodnie i bezpiecznie. Jestem tu dla ciebie i chcę,
          żebyś tak jak ja zaczęła jeść w sposób, który wspiera zarówno zdrowie fizyczne, jak i
          psychiczne.
        </p>
        <Button href={routes.programs} variant="secondary" size="md">
          Zobacz programy
        </Button>
      </div>
    </section>
  );
}
