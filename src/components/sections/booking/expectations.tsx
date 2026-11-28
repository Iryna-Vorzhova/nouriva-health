import { CheckItem } from "@/components/ui/checkbox";
import { GridRow, GridSection, HLine, VLine } from "@/components/ui/grid-lines";
import { cn } from "@/lib/cn";

/** Id of this section (target of „Czego się spodziewać →” on the confirmation page). */
export const EXPECTATIONS_ID = "czego-sie-spodziewac";

const expect = [
  "Otwartej rozmowy",
  "Wysłuchania twojej historii",
  "Szczerej informacji zwrotnej",
  "Praktycznych pierwszych kroków",
  "Szacunku dla twojego tempa",
];

const notExpect = [
  "Ważenia",
  "Liczenia kalorii",
  "Obowiązkowego dzienniczka jedzenia",
  "List „dozwolonych” i „zakazanych” produktów",
  "Oceniania twoich wyborów",
];

/** "Cross item" (Figma 2763:3614): the ✗ pair of CheckItem. Use inside <ul>. */
function CrossItem({ className, children, ...props }: React.ComponentProps<"li">) {
  return (
    <li className={cn("flex items-center gap-2xs", className)} {...props}>
      <span
        aria-hidden="true"
        className="relative inline-flex size-6 shrink-0 items-center justify-center rounded-pill border border-bg-inverse bg-bg-inverse"
      >
        {/* The ✗ is two bars in the placeholder colour, like the Figma "Close" icon. */}
        <span className="absolute h-[1.5px] w-[9px] rotate-45 bg-bg-placeholder" />
        <span className="absolute h-[1.5px] w-[9px] -rotate-45 bg-bg-placeholder" />
      </span>
      <span className="flex-1 type-body text-text-primary">{children}</span>
    </li>
  );
}

/** "Section expectations" (desktop 2765:29817, mobile 2766:32870): what to expect / what not. */
export function BookingExpectations() {
  return (
    <GridSection id={EXPECTATIONS_ID} className="bg-bg-accent-subtle">
      <GridRow index={0} className="h-10 lg:h-row" aria-hidden="true" />
      <HLine index={1} />

      <GridRow index={1}>
        <div
          data-grid-reveal=""
          className="flex flex-col gap-s p-s text-text-primary lg:flex-row lg:flex-wrap lg:items-end lg:gap-x-gap-5xl lg:gap-y-l lg:p-3xl"
        >
          <h2 className="type-h2 lg:min-w-[280px] lg:flex-1">Jak wygląda pierwsza rozmowa</h2>
          <p className="type-body-l lg:w-[420px]">
            Pierwsza rozmowa to spokojne poznanie się — nie egzamin i nie dieta.
          </p>
        </div>
      </GridRow>
      <HLine index={2} />

      <GridRow index={2}>
        <div className="flex flex-col lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <div data-grid-reveal="" className="flex flex-col gap-s p-s lg:p-3xl">
            <h3 className="type-h4 text-text-primary">Czego się spodziewać</h3>
            <ul className="flex flex-col gap-s">
              {expect.map((item) => (
                <CheckItem key={item}>{item}</CheckItem>
              ))}
            </ul>
          </div>
          <HLine index={3} className="lg:hidden" />
          <VLine index={3} className="hidden lg:block" />
          <div data-grid-reveal="" className="flex flex-col gap-s p-s lg:p-3xl">
            <h3 className="type-h4 text-text-primary">Czego NIE będzie</h3>
            <ul className="flex flex-col gap-s">
              {notExpect.map((item) => (
                <CrossItem key={item}>{item}</CrossItem>
              ))}
            </ul>
          </div>
        </div>
      </GridRow>
      <HLine index={4} />
      <GridRow index={4} className="h-6 lg:h-row" aria-hidden="true" />
    </GridSection>
  );
}
