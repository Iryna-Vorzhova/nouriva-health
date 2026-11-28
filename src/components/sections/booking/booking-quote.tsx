import Image from "next/image";
import { Button } from "@/components/ui/button";
import quoteBg from "../../../../public/images/home/quote-liana-bg.webp";

/**
 * "Section reassurance quote" (desktop 2765:30817, mobile 2766:33140).
 * Same photo as the Home quote, overlay bg/overlay (70%). Static: no scroll animation in Figma.
 */
export function BookingQuote({ bookingHref }: { bookingHref: string }) {
  return (
    <section
      aria-label="Cytat Liany"
      className="relative isolate flex min-h-[420px] items-center justify-center px-l py-section lg:min-h-[857px] lg:px-page"
    >
      <Image src={quoteBg} alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-bg-overlay" />

      <div className="flex w-full max-w-[1043px] flex-col items-center gap-m text-center">
        <figure className="contents">
          <blockquote className="type-title-l w-full text-text-accent normal-case">
            <p>„Nie musisz być gotowa na wszystko. Wystarczy, że jesteś gotowa zacząć.”</p>
          </blockquote>
          <figcaption className="type-eyebrow text-text-inverse normal-case">
            — Liana, dietetyczka kliniczna i psychodietetyczka
          </figcaption>
        </figure>
        <Button href={bookingHref} variant="secondary" size="md">
          Wybierz termin
        </Button>
      </div>
    </section>
  );
}
