import { Confirmation } from "@/components/sections/thanks/confirmation";
import { routes } from "@/lib/site";

/** Big outlined "404" (decoration, the <h1> is the title under it). */
function BigNumber() {
  return (
    <p
      aria-hidden="true"
      className="font-display text-[140px] leading-[0.9] font-black text-transparent [-webkit-text-stroke:2px_var(--color-text-primary)] lg:text-[280px] lg:tracking-[-2px]"
    >
      404
    </p>
  );
}

/** "Section 404" (Figma 2772:34877, mobile 2772:37778). */
export function NotFoundSection() {
  return (
    <Confirmation
      mark={<BigNumber />}
      eyebrow="Błąd 404"
      title="Tej strony tu nie ma."
      lead="Mogła zostać przeniesiona albo link był nieaktualny. Nic złego się nie stało — wracajmy na właściwą drogę."
      action={{ label: "Wróć na stronę główną", href: routes.home }}
      link={{ label: "Przeczytaj artykuły →", href: routes.articles }}
    />
  );
}
