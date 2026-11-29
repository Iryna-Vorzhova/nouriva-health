# Nouriva Health

Strona Nouriva Health (dietetyka kliniczna i psychodietetyka) zbudowana na podstawie projektu w Figmie
(plik `OnsabNAZhXpZJqS8DXQGcC`, strony „🎨UI” i „🧩UI KIT”).

- Produkcja: https://nouriva-health.vercel.app
- Repozytorium: https://github.com/Iryna-Vorzhova/nouriva-health (prywatne)

## Stack

Next.js 16 (App Router, `cacheComponents`) + TypeScript, Tailwind CSS v4 (tokeny z Figmy w
`src/app/globals.css`), `motion` (przez `LazyMotion`), MDX dla artykułów, Zod dla formularzy,
ESLint + Prettier. Hosting: Vercel (funkcje w regionie `fra1`, Frankfurt).

## Uruchomienie lokalne

Wymagania: Node.js ≥ 20, npm.

```bash
npm install
npm run dev      # http://localhost:3000
```

Inne komendy:

```bash
npm run build    # build produkcyjny
npm run start    # uruchom build
npm run lint     # ESLint
npm run format   # Prettier
```

Podgląd komponentów (tylko w trybie dev): http://localhost:3000/dev/ui

## Struktura

```
src/app                    routes (App Router)
  (site)/                  strony z nawigacją, paskiem przewodnika i stopką
  (fullscreen)/quiz/start  pełnoekranowy quiz
  api/booking, api/newsletter  formularze (POST)
  sitemap.ts, robots.ts, opengraph-image.tsx
src/components/layout      nawigacja, menu mobilne, pasek przewodnika, stopka
src/components/ui          komponenty bazowe (Button, Input, Checkbox, Accordion, linie siatki…)
src/components/sections    sekcje stron (home, programs, about, articles, booking, quiz…)
src/components/motion      animacje (siatka, LazyMotion)
src/content/articles       artykuły (MDX z frontmatter)
src/lib                    dane strony (site.ts), SEO, artykuły, formularze
public/images, public/videos  zdjęcia (WebP B&W), SVG, wideo hero
scripts/                   narzędzia: zrzuty ekranu, zdjęcia B&W, czyszczenie SVG, kompresja wideo
```

## Treści

- **Artykuły:** dodaj plik `src/content/articles/<slug>.mdx` z frontmatter (title, slug, date,
  category, image, imageAlt, lead, readingTime) i wpisz go do mapy w `src/lib/articles.ts`.
- **Zdjęcia:** `node scripts/bw-image.mjs <plik> public/images/<nazwa>.webp` (czarno-białe WebP).
- **Wideo hero:** `node scripts/compress-video.mjs "<plik.mp4>" public/videos/<nazwa>`
  (MP4 + WebM, B&W, bez dźwięku). Plakat = pierwsza klatka.
- **Czcionki** są lokalne i przycięte do używanych znaków (`src/app/fonts/`). Jeśli tekst ma
  nowe znaki (np. inne symbole), pobierz podzbiór ponownie z Google Fonts z parametrem `text=`
  (opis w `src/app/layout.tsx`).

## Zmienne środowiskowe

Zobacz `.env.example`. Lokalnie: skopiuj do `.env.local`.

| Zmienna                | Gdzie      | Opis                                                                                                                                                                                                         |
| ---------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL` | opcjonalna | Adres strony (canonical, sitemap, Open Graph). Bez niej używany jest adres produkcyjny Vercel (`VERCEL_PROJECT_PRODUCTION_URL`), a lokalnie `http://localhost:3000`. Ustaw ją po podłączeniu własnej domeny. |
| `NEWSLETTER_PROVIDER`  | serwer     | Dostawca przewodnika mailowego. Domyślnie `mock` (nic nie wysyła, loguje zamaskowany e-mail).                                                                                                                |
| `BOOKING_PROVIDER`     | serwer     | Dostawca rezerwacji. Domyślnie `mock`.                                                                                                                                                                       |
| klucze dostawców       | serwer     | Np. `BREVO_API_KEY`, `CALCOM_API_KEY` — nigdy z prefiksem `NEXT_PUBLIC_`.                                                                                                                                    |

Podłączenie prawdziwego dostawcy: dodaj implementację w `src/lib/forms/providers.ts`, ustaw jej
nazwę w zmiennej `*_PROVIDER` i klucze w Vercel (Settings → Environment Variables, dla Preview i
Production) albo komendą `npx vercel env add <NAZWA>`.

## Wdrażanie (Vercel)

Projekt Vercel `nouriva-health` jest połączony z repozytorium GitHub:

- **push na `main`** → wdrożenie produkcyjne (https://nouriva-health.vercel.app),
- **push na inną gałąź / pull request** → podgląd (Preview) z własnym adresem. Podglądy są
  chronione logowaniem Vercel i mają `X-Robots-Tag: noindex`.

Ręcznie z CLI (po `npx vercel login`):

```bash
npx vercel           # podgląd
npx vercel --prod    # produkcja
```

Region funkcji: `fra1` (`vercel.json`).

## Kontrola jakości

Skrypty w `scripts/` i (lokalnie, poza repo) testy Playwright: axe (dostępność), responsywność
390–1920 px, formularze, quiz, Lighthouse. Lokalny build do QA bez kolizji z serwerem dev:

```bash
NEXT_DIST_DIR=.next-prod npm run build
NEXT_DIST_DIR=.next-prod npx next start -p 3100
```
