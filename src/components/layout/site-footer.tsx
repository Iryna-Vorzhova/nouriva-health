/* eslint-disable @next/next/no-img-element -- small SVG icons */
import Link from "next/link";
import { GridRow, HLine, PaddingRow, VLine } from "@/components/ui/grid-lines";
import { Icon } from "@/components/ui/icon";
import { contact, crisisLine, mainNav, routes, social } from "@/lib/site";
import { Logo } from "./logo";

const linkHover = "underline-offset-4 transition-colors hover:text-text-accent hover:underline";

function CrisisText({ className }: { className?: string }) {
  const [first, second] = crisisLine.numbers;
  return (
    <p className={className}>
      {crisisLine.text}{" "}
      <a href={`tel:${first.tel}`} className="font-medium whitespace-nowrap underline">
        {first.label}
      </a>{" "}
      {first.note} lub{" "}
      <a href={`tel:${second.tel}`} className="font-medium whitespace-nowrap underline">
        {second.label}
      </a>
      . W zagrożeniu życia —{" "}
      <a href={`tel:${crisisLine.emergency.tel}`} className="font-medium underline">
        {crisisLine.emergency.label}
      </a>
      .
    </p>
  );
}

const legalLinks = [
  { label: "Polityka prywatności", href: routes.privacy },
  { label: "Polityka cookies", href: routes.cookies },
];

/** Desktop footer (≥ 1024px): the grid version from "Section Footer". */
function FooterDesktop() {
  return (
    <div data-grid-section="" suppressHydrationWarning className="hidden lg:block">
      <div className="mx-auto w-full max-w-[1440px] px-5">
        <PaddingRow />
        <HLine />
        <div className="flex">
          <VLine index={1} />
          <div className="flex flex-1 flex-col justify-between gap-2xl p-m">
            <p className="type-h4 text-text-inverse">
              Pomagam zbudować zdrową relację z jedzeniem — bez diet, bez oceniania, w twoim tempie.
            </p>
            <ul className="flex items-center gap-m">
              {social.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    aria-label={item.label}
                    className="block transition-opacity hover:opacity-70"
                  >
                    <img src={item.icon} alt="" width={24} height={24} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <VLine index={2} />
          <nav aria-label="Strony" className="flex flex-1 flex-col justify-center p-m">
            <h2 className="px-m py-2.5 type-h6 text-text-inverse">Strony</h2>
            <ul>
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`block px-m py-xs type-navi text-text-inverse ${linkHover}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <VLine index={3} />
          <div className="flex flex-1 flex-col p-m">
            <h2 className="px-m py-2.5 type-h6 text-text-inverse">Kontakt</h2>
            <ul className="text-text-inverse">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className={`flex items-center gap-2xs px-m py-xs type-navi ${linkHover}`}
                >
                  <Icon name="envelope" />
                  {contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2xs px-m py-xs type-navi">
                <Icon name="clock" />
                {contact.replyTime}
              </li>
              <li className="flex items-center gap-2xs px-m py-xs type-navi">
                <Icon name="laptop" />
                {contact.mode}
              </li>
            </ul>
          </div>
          <VLine index={1} />
        </div>
        <HLine index={4} />
        <GridRow index={4} className="p-m">
          <div className="flex items-center gap-xs bg-bg-accent p-l text-text-on-accent">
            <Icon name="phone" />
            <CrisisText className="flex-1 type-body-s" />
          </div>
        </GridRow>
        <HLine index={5} />
        <GridRow index={5} className="px-m py-[40px]">
          <Logo tone="light" className="w-full opacity-10" />
        </GridRow>
        <HLine index={6} />
        <GridRow index={6} className="p-m">
          <div className="flex flex-col gap-3xs text-text-inverse">
            <div className="flex items-center justify-between gap-l">
              <p className="type-body-s">© 2026 Nouriva Health. Wszelkie prawa zastrzeżone.</p>
              <ul className="flex items-center gap-l type-navi">
                {legalLinks.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkHover}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <p className="type-body-s">
              Treści na tej stronie mają charakter edukacyjny i nie zastępują profesjonalnej
              diagnozy ani leczenia.
            </p>
          </div>
        </GridRow>
        <HLine index={7} />
      </div>
    </div>
  );
}

/** Mobile footer (< 1024px): the simple version from "Phone — PL". */
function FooterMobile() {
  const pagesLinks = [...mainNav, { label: "Umów konsultację", href: routes.booking }];
  return (
    <div className="flex flex-col gap-3xl px-l pt-section pb-l text-text-inverse lg:hidden">
      <p className="type-body">
        Dietetyczka kliniczna · psychodietetyczka. Pomagam zbudować zdrową relację z jedzeniem — bez
        diet, bez oceniania, w twoim tempie.
      </p>
      <div className="flex gap-l">
        <nav aria-label="Strony" className="flex flex-1 flex-col gap-2xs">
          <h2 className="type-h6 text-text-accent">Strony</h2>
          <ul className="flex flex-col gap-2xs">
            {pagesLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block ${item.href === routes.booking ? "type-button" : "type-navi"} ${linkHover}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex min-w-0 flex-1 flex-col gap-2xs">
          <h2 className="type-h6 text-text-accent">Kontakt</h2>
          <a href={`mailto:${contact.email}`} className={`type-button break-words ${linkHover}`}>
            {contact.email}
          </a>
          <p className="type-navi">{contact.replyTime}</p>
          <p className="type-navi">{contact.mode}</p>
        </div>
      </div>
      <div className="border border-border-inverse p-s">
        <CrisisText className="type-body-s" />
      </div>
      <div className="flex flex-col gap-2xs">
        <p className="type-caption">
          <Link href={routes.privacy} className={linkHover}>
            Polityka prywatności
          </Link>{" "}
          ·{" "}
          <Link href={routes.cookies} className={linkHover}>
            Polityka cookies
          </Link>{" "}
          ·{" "}
          <Link href={routes.terms} className={linkHover}>
            Regulamin
          </Link>{" "}
          ·{" "}
          <Link href={routes.help} className={linkHover}>
            Gdzie szukać pomocy
          </Link>
        </p>
        <p className="type-body-s">© 2026 Nouriva Health. Wszelkie prawa zastrzeżone.</p>
        <p className="type-body-s opacity-60">
          Treści na tej stronie mają charakter edukacyjny i nie zastępują profesjonalnej diagnozy
          ani leczenia.
        </p>
      </div>
      <Logo tone="light" className="w-full" />
    </div>
  );
}

/** Site footer: "Section Footer" (desktop) and its Phone version. */
export function SiteFooter() {
  return (
    <footer className="bg-bg-footer">
      <FooterDesktop />
      <FooterMobile />
    </footer>
  );
}
