import type { Metadata } from "next";
import { Confirmation } from "@/components/sections/thanks/confirmation";
import { contact, routes } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Dziękuję za zapis",
  description:
    "Pierwszy mail przewodnika jest już w drodze. Przez 7 dni dostaniesz jeden krótki mail dziennie.",
  path: "/przewodnik/dziekujemy",
  noindex: true,
});

/** „Podziękowanie — przewodnik mailowy” (Figma 2769:34353, mobile 2769:34594). */
export default function GuideThanksPage() {
  return (
    <Confirmation
      mark="check"
      eyebrow="Gotowe"
      title="Sprawdź skrzynkę."
      lead="Pierwszy mail jest już w drodze — powinien dotrzeć w ciągu kilku minut. Jeśli go nie widzisz, zajrzyj do folderu Oferty lub Spam."
      checklist={[
        "Przez 7 dni dostaniesz jeden krótki mail dziennie",
        "Każdy czyta się ok. 4 minuty",
        "Możesz się wypisać w każdej chwili — bez urazy",
      ]}
      note="W międzyczasie możesz poczytać artykuły albo umówić rozmowę, kiedy poczujesz, że to dobry moment."
      action={{ label: "Czytaj artykuły", href: routes.articles }}
      link={{ label: "Umów konsultację →", href: routes.booking }}
      caption={
        <>
          Nie dostałaś maila? Napisz:{" "}
          <a href={`mailto:${contact.email}`} className="underline-offset-4 hover:underline">
            {contact.email}
          </a>
        </>
      }
    />
  );
}
