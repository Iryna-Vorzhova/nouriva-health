/** Site-wide content from the Figma mockups (nav, footer, contact). */

export const routes = {
  home: "/",
  programs: "/programy",
  about: "/o-mnie",
  articles: "/artykuly",
  quiz: "/quiz",
  quizStart: "/quiz/start",
  booking: "/umow-konsultacje",
  bookingConfirmation: "/umow-konsultacje/potwierdzenie",
  quizThanks: "/quiz/dziekujemy",
  guideThanks: "/przewodnik/dziekujemy",
  // TODO: these pages are not in Figma yet. Links in the footer point here.
  privacy: "/polityka-prywatnosci",
  cookies: "/polityka-cookies",
  terms: "/regulamin",
  help: "/gdzie-szukac-pomocy",
} as const;

export const mainNav = [
  { label: "Programy i cennik", href: routes.programs },
  { label: "O mnie", href: routes.about },
  { label: "Artykuły", href: routes.articles },
  { label: "Quiz", href: routes.quiz },
] as const;

export const contact = {
  email: "hello@nourivahealth.com",
  replyTime: "Odpowiadam w ciągu 48 godzin",
  mode: "Sesje tylko online",
} as const;

/**
 * Crisis phone numbers, exactly as in Figma.
 * TODO: the client must verify these numbers before the site goes live.
 */
export const crisisLine = {
  text: "Jeśli jesteś w kryzysie i potrzebujesz natychmiastowego wsparcia — zadzwoń pod",
  numbers: [
    { label: "800 70 2222", tel: "800702222", note: "(całodobowo, bezpłatnie)" },
    { label: "116 123", tel: "116123" },
  ],
  emergency: { label: "112", tel: "112" },
} as const;

/** TODO: profile URLs are not in Figma. Ask the client for the real links. */
export const social = [
  { label: "Facebook", icon: "/images/social/facebook.svg", href: "#" },
  { label: "Instagram", icon: "/images/social/instagram.svg", href: "#" },
  { label: "LinkedIn", icon: "/images/social/linkedin.svg", href: "#" },
  { label: "YouTube", icon: "/images/social/youtube.svg", href: "#" },
] as const;
