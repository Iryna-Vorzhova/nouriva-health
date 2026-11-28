# Nouriva Health

Strona Nouriva Health (dietetyka kliniczna i psychodietetyka) zbudowana na podstawie projektu w Figmie.

## Stack

Next.js (App Router) + TypeScript, Tailwind CSS v4, `motion`, ESLint + Prettier.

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

## Struktura

```
src/app                 routes (App Router)
src/components/layout   nawigacja, stopka
src/components/ui       komponenty bazowe
src/components/sections sekcje stron
src/components/motion   animacje
src/lib                 narzędzia
src/content/articles    artykuły (MDX)
public/images           zdjęcia, ikony, SVG
```

## Zmienne środowiskowe

Zobacz `.env.example`. Wdrożenie (Vercel) zostanie opisane w Fazie 8.
