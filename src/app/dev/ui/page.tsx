import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardNumber, CardQuote, CardText, CardTitle } from "@/components/ui/card";
import { Checkbox, CheckItem } from "@/components/ui/checkbox";
import { GridRow, GridSection, HLine, PaddingRow } from "@/components/ui/grid-lines";
import { Icon, icons, type IconName } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { NavLink } from "@/components/ui/nav-link";
import { Pill } from "@/components/ui/pill";
import { PlusToggle } from "@/components/ui/plus-toggle";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";
import { TextLink } from "@/components/ui/text-link";

export const metadata: Metadata = {
  title: { absolute: "UI kit (dev)" },
  robots: { index: false, follow: false },
};

const colors = [
  ["text-primary", "bg-text-primary"],
  ["text-secondary", "bg-text-secondary"],
  ["text-tertiary", "bg-text-tertiary"],
  ["bg-brand", "bg-bg-brand"],
  ["bg-inverse", "bg-bg-inverse"],
  ["bg-footer", "bg-bg-footer"],
  ["border-grid", "bg-border-grid"],
  ["bg-accent", "bg-bg-accent"],
  ["button-accent-hover", "bg-button-accent-hover"],
  ["bg-accent-subtle", "bg-bg-accent-subtle"],
  ["bg-page", "bg-bg-page"],
  ["bg-surface", "bg-bg-surface"],
  ["bg-placeholder", "bg-bg-placeholder"],
  ["text-negative", "bg-text-negative"],
  ["status-error", "bg-status-error"],
  ["status-success", "bg-status-success"],
] as const;

const typeStyles = [
  ["Display", "type-display", "Gotowa"],
  ["H1", "type-h1", "Jedzenie bez walki"],
  ["H2", "type-h2", "Jak pracujemy razem"],
  ["Title L", "type-title-l", "Bez zakazów"],
  ["Title M", "type-title-m", "Konsultacja 90 minut"],
  ["H3", "type-h3", "„Od poniedziałku zaczynam od nowa.”"],
  ["H4", "type-h4", "Czy mój problem jest wystarczająco poważny?"],
  ["Title S", "type-title-s", "Pakiet 4 spotkań"],
  ["H5", "type-h5", "Twoja droga"],
  ["Eyebrow", "type-eyebrow", "Błędne koło diet"],
  ["H6", "type-h6", "Dietetyka kliniczna"],
  ["Label", "type-label", "/01/"],
  ["Body Large", "type-body-l", "Krok po kroku, bez pośpiechu. Zażółć gęślą jaźń."],
  ["Body Medium", "type-body-m", "Krok po kroku, bez pośpiechu. Zażółć gęślą jaźń."],
  ["Body Base", "type-body", "Krok po kroku, bez pośpiechu. Zażółć gęślą jaźń."],
  ["Body Small", "type-body-s", "Krok po kroku, bez pośpiechu. Zażółć gęślą jaźń."],
  ["Body Strong", "type-body-strong", "Krok po kroku, bez pośpiechu."],
  ["Body Strong Small", "type-body-strong-s", "Krok po kroku, bez pośpiechu."],
  ["Caption", "type-caption", "Żadna odpowiedź nie jest zła."],
  ["Overline", "type-overline", "Overline"],
  ["Navi link", "type-navi", "Programy"],
  ["Button", "type-button", "Umów konsultację"],
] as const;

// Demo copy from the Figma UI KIT (Accordion component).
const faq = [
  {
    question: "Is my problem serious enough to seek help?",
    answer: [
      "Yes. You don’t need to be in crisis to deserve support. If your relationship with food takes up a lot of mental space and feels difficult to manage, that’s reason enough to talk about it.",
      "This is the most important question for many of my clients — many of them spent years believing they were “not sick enough” to ask for help.",
    ],
  },
  {
    question: "What happens during the first session?",
    answer:
      "First and foremost, it’s a conversation. You tell me about yourself — as much or as little as you’d like, at your own pace. There are no tests, no weigh-ins, and no judgment. My goal is to understand where you are and what matters most to you.",
  },
  {
    question: "Will I have to count calories or follow a meal plan?",
    answer:
      "No. My approach is not based on restrictions or pre-made plans. We work on understanding your relationship with food — not on controlling what you eat.",
  },
];

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <GridRow>
      <div className="flex flex-col gap-l p-3xl">
        <h2 className="type-eyebrow text-text-secondary">{title}</h2>
        {children}
      </div>
    </GridRow>
  );
}

export default function DevUiPage() {
  if (process.env.NODE_ENV !== "development") notFound();

  return (
    <main className="pb-section">
      <GridSection>
        <PaddingRow />
        <HLine />
        <GridRow>
          <SectionHeading
            as="h1"
            eyebrow="Tylko w trybie dev"
            title="UI kit"
            lead="Tokeny i komponenty bazowe z Figmy (strona „🧩UI KIT”)."
          />
        </GridRow>
        <HLine index={2} />

        <Block title="Kolory">
          <ul className="grid grid-cols-2 gap-s sm:grid-cols-4 lg:grid-cols-8">
            {colors.map(([name, cls]) => (
              <li key={name} className="flex flex-col gap-2xs">
                <span className={`h-16 rounded-s border border-bg-placeholder ${cls}`} />
                <span className="type-caption">{name}</span>
              </li>
            ))}
          </ul>
        </Block>
        <HLine index={3} />

        <Block title="Typografia">
          <ul className="flex flex-col divide-y divide-bg-placeholder">
            {typeStyles.map(([name, cls, sample]) => (
              <li key={name} className="flex flex-col gap-2xs py-s lg:flex-row lg:items-baseline">
                <span className="w-44 shrink-0 type-caption text-text-secondary">{name}</span>
                <span className={`${cls} min-w-0 break-words`}>{sample}</span>
              </li>
            ))}
          </ul>
        </Block>
        <HLine index={4} />

        <Block title="Ikony">
          <ul className="flex flex-wrap gap-2xl text-icon-brand">
            {(Object.keys(icons) as IconName[]).map((name) => (
              <li key={name} className="flex flex-col items-center gap-2xs">
                <Icon name={name} size={name === "menu" ? 24 : 20} />
                <span className="type-caption text-text-primary">{name}</span>
              </li>
            ))}
          </ul>
        </Block>
        <HLine index={5} />

        <Block title="Button">
          <div className="flex flex-wrap items-center gap-s">
            <Button href="/umow-konsultacje">Umów konsultację</Button>
            <Button variant="accent" href="/umow-konsultacje">
              Umów konsultację
            </Button>
            <Button variant="secondary">Zobacz programy</Button>
            <Button variant="tertiary">Czytaj dalej</Button>
            <Button disabled>Umów konsultację</Button>
          </div>
          <div className="flex flex-wrap items-center gap-s">
            <Button size="md" variant="secondary">
              Zrób quiz
            </Button>
            <Button size="xl" variant="accent">
              Umów konsultację
            </Button>
            <Button arrow={false}>Bez strzałki</Button>
          </div>
          <div className="flex flex-wrap items-center gap-s bg-bg-brand p-l">
            <Button variant="accent">Umów konsultację</Button>
            <TextLink href="/quiz" tone="light" arrow>
              Nie wiesz, od czego zacząć? Zrób quiz
            </TextLink>
          </div>
        </Block>
        <HLine index={6} />

        <Block title="TextLink · NavLink · Tag · Pill · PlusToggle">
          <div className="flex flex-wrap items-center gap-l">
            <TextLink href="/programy" arrow>
              Zobacz wszystkie programy
            </TextLink>
            <nav aria-label="Przykład" className="flex">
              <NavLink href="/programy">Programy</NavLink>
              <NavLink href="/o-mnie" active>
                O mnie
              </NavLink>
              <NavLink href="/artykuly">Artykuły</NavLink>
            </nav>
          </div>
          <div className="flex flex-wrap gap-xs">
            <Tag active>Wszystkie</Tag>
            <Tag>Zaburzenia odżywiania</Tag>
            <Tag>Nawyki żywieniowe</Tag>
          </div>
          <div className="flex flex-wrap gap-s">
            <Pill>Bez zakazów</Pill>
            <Pill>Bez wagi</Pill>
          </div>
          <div className="flex gap-s bg-bg-brand p-s">
            <PlusToggle open={false} />
            <PlusToggle open />
          </div>
        </Block>
        <HLine index={7} />

        <Block title="Card">
          <div className="grid lg:grid-cols-[349px]">
            <Card>
              <CardNumber>/01/</CardNumber>
              <CardQuote>„Od poniedziałku zaczynam od nowa. Znowu.”</CardQuote>
              <CardTitle>Błędne koło diet</CardTitle>
              <CardText>
                Jesteś na diecie, odkąd pamiętasz. Schudłaś, przytyłaś, zaczęłaś od nowa. Każda
                kolejna próba wydaje się ostatnią — aż przestajesz wierzyć, że cokolwiek może się
                zmienić.
              </CardText>
            </Card>
          </div>
        </Block>
        <HLine index={8} />

        <Block title="Accordion (FAQ)">
          <Accordion items={faq} className="max-w-[688px]" />
        </Block>
        <HLine index={9} />

        <Block title="Input · Checkbox · CheckItem">
          <div className="grid max-w-[431px] gap-s">
            <Input name="demo-email" label="Twój e-mail" placeholder="Twój e-mail" type="email" />
            <Input
              name="demo-email-error"
              label="E-mail (błąd)"
              defaultValue="anna@"
              error="Wpisz poprawny adres e-mail."
            />
            <Input name="demo-disabled" label="Wyłączone" placeholder="Twój e-mail" disabled />
            <Checkbox
              name="demo-consent"
              label="Zgadzam się na przetwarzanie e-maila w celu wysyłki przewodnika. Polityka prywatności (RODO)."
            />
            <Checkbox
              name="demo-checked"
              defaultChecked
              label="Zaznaczony (tylko demo stanu — zgody nigdy nie są zaznaczone domyślnie)"
            />
            <Checkbox
              name="demo-error"
              error="Zaznacz zgodę, żeby otrzymać przewodnik."
              label="Stan błędu"
            />
            <Checkbox name="demo-disabled" disabled label="Wyłączony" />
          </div>
          <div className="flex max-w-[560px] flex-col gap-s bg-bg-footer p-l">
            <Checkbox
              name="demo-consent-dark"
              tone="light"
              label="Zgadzam się na przetwarzanie e-maila w celu wysyłki przewodnika. Polityka prywatności (RODO)."
            />
            <Checkbox
              name="demo-dark-checked"
              tone="light"
              defaultChecked
              label="Zaznaczony (demo)"
            />
            <Checkbox
              name="demo-dark-error"
              tone="light"
              error="Zaznacz zgodę."
              label="Stan błędu"
            />
            <Checkbox name="demo-dark-disabled" tone="light" disabled label="Wyłączony" />
          </div>
          <ul className="flex flex-col gap-xs">
            <CheckItem>No diets or restrictions</CheckItem>
            <CheckItem>Bez liczenia kalorii</CheckItem>
          </ul>
        </Block>
        <HLine index={10} />
        <PaddingRow index={10} />
      </GridSection>
    </main>
  );
}
