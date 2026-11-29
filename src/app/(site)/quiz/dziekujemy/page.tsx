import type { Metadata } from "next";
import { Confirmation } from "@/components/sections/thanks/confirmation";
import { routes } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Twój wynik jest w drodze",
  description:
    "Wynik quizu i pierwszy mail 7-dniowego przewodnika są już w drodze do twojej skrzynki.",
  path: "/quiz/dziekujemy",
  noindex: true,
});

/**
 * „Podziękowanie — wynik quizu” (Figma 2770:34614, mobile 2770:34855).
 * The frame does not show the persona: the result goes by e-mail.
 */
export default function QuizThanksPage() {
  return (
    <Confirmation
      mark="check"
      eyebrow="Gotowe"
      title="Twój wynik jest w drodze."
      lead="Wysłałam ci wynik quizu razem z 7-dniowym przewodnikiem. Zajrzyj do skrzynki za kilka minut — a jeśli mail nie dotrze, sprawdź Spam."
      checklist={[
        "W mailu znajdziesz swój wynik i krótkie wyjaśnienie",
        "Dołączyłam pierwszy z 7 maili przewodnika",
        "Bez pośpiechu — przeczytaj, kiedy będziesz gotowa",
      ]}
      note="Jeśli chcesz porozmawiać od razu — jestem tu."
      action={{ label: "Umów konsultację", href: routes.booking }}
      link={{ label: "Zobacz programy →", href: routes.programs }}
      caption="To nie jest diagnoza. Quiz pomaga zrobić pierwszy krok."
    />
  );
}
