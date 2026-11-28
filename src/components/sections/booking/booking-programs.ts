import { programs } from "@/components/sections/home/programs-teaser";
import type { BookingProgramOption } from "./booking-types";

/**
 * Programs for the booking form, built from the shared `programs` data.
 * „Pierwsza konsultacja” uses the texts of the Figma Booking summary (2763:4000).
 * TODO: Figma has a summary only for the consultation. For the packages we show their
 * features from the program cards. Ask the client for a short description of each package.
 */
export const bookingPrograms: BookingProgramOption[] = programs.map((program) =>
  program.slug === "konsultacja"
    ? {
        slug: program.slug,
        name: program.name,
        duration: "do 90 minut",
        price: program.price,
        priceNote: program.priceNote,
        description:
          "Rozmowa o twojej sytuacji i celach. Bez ważenia, bez oceniania — po prostu poznajemy się i sprawdzamy, czy do siebie pasujemy.",
      }
    : {
        slug: program.slug,
        name: program.name,
        duration: program.duration,
        price: program.price,
        priceNote: program.priceNote,
        description: `${program.features.join(". ")}.`,
      },
);
