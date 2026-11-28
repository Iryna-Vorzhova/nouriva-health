"use client";

import Image from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Button } from "@/components/ui/button";
import { routes } from "@/lib/site";
import quoteBg from "../../../../public/images/home/quote-liana-bg.webp";

const quote =
  "„Wiem, jak to jest być po drugiej stronie. Przez lata pracowałam nad własną relacją z jedzeniem — dlatego rozumiem, co cię zatrzymuje. Nie z podręcznika. Z doświadczenia.”";
const words = quote.split(" ");

/*
 * Scroll offsets from the Figma note 2685:132.
 * The fill starts when the quote enters and ends before it reaches the middle of the screen.
 */
const OFFSET_DESKTOP = ["start 0.8", "end 0.45"] as const;
const OFFSET_MOBILE = ["start 0.9", "end 0.6"] as const;

const noop = () => () => {};

/** false on the server and during hydration, true after it. */
function useHydrated() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}

const desktopQuery = "(min-width: 1024px)";
function subscribeDesktop(callback: () => void) {
  const mql = window.matchMedia(desktopQuery);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}
function useIsDesktop() {
  return useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(desktopQuery).matches,
    () => false,
  );
}

/** Home — "Section Quote Liana`s" (desktop 2652:720, mobile 2658:707). */
export function HomeQuote() {
  const hydrated = useHydrated();
  const reduceMotion = useReducedMotion();
  const isDesktop = useIsDesktop();

  return (
    <section
      aria-label="Cytat Liany"
      className="relative isolate flex items-center justify-center px-l py-24 lg:min-h-[857px] lg:px-page lg:py-section"
    >
      <Image src={quoteBg} alt="" fill sizes="100vw" className="-z-20 object-cover" />
      {/* #091E14 at 60% (note 2685:132), so the grey and lime text stay readable. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-bg-inverse/60" />

      {hydrated && !reduceMotion ? (
        // Remount on breakpoint change, so useScroll gets the new offset.
        <AnimatedQuote key={isDesktop ? "desktop" : "mobile"} isDesktop={isDesktop} />
      ) : (
        // Server, no JS and reduced motion: final state (all lime, footer visible).
        <QuoteContent revealed>
          {words.map((word, i) => (
            <Spaced key={i} last={i === words.length - 1}>
              <Word>{word}</Word>
            </Spaced>
          ))}
        </QuoteContent>
      )}
    </section>
  );
}

function AnimatedQuote({ isDesktop }: { isDesktop: boolean }) {
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const [revealed, setRevealed] = useState(false);
  const { scrollYProgress } = useScroll({
    target: quoteRef,
    offset: [...(isDesktop ? OFFSET_DESKTOP : OFFSET_MOBILE)],
  });

  // The signature and the button fade in once the whole quote is lime. They stay after that.
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (value >= 0.999) setRevealed(true);
  });

  return (
    <QuoteContent
      quoteRef={quoteRef}
      revealed={revealed}
      animated
      onReveal={() => setRevealed(true)}
    >
      {words.map((word, i) => (
        <Spaced key={i} last={i === words.length - 1}>
          <Word progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {word}
          </Word>
        </Spaced>
      ))}
    </QuoteContent>
  );
}

/**
 * One word: grey text, with a lime copy on top whose opacity follows the scroll.
 * Only opacity animates (no colour), so the browser does not repaint text on each frame.
 */
function Word({ children, progress, range }: { children: string } & Partial<WordMotion>) {
  return (
    <span className="relative inline-block">
      <span className="text-text-inverse/50">{children}</span>
      {progress && range ? (
        <WordFill progress={progress} range={range}>
          {children}
        </WordFill>
      ) : (
        // Static: the lime copy is fully visible (same markup, so no layout shift).
        <span aria-hidden="true" className={fillClass}>
          {children}
        </span>
      )}
    </span>
  );
}

type WordMotion = { progress: MotionValue<number>; range: [number, number] };

const fillClass = "pointer-events-none absolute inset-0 text-text-accent select-none";

function WordFill({ children, progress, range }: { children: string } & WordMotion) {
  const opacity = useTransform(progress, range, [0, 1]);
  return (
    <motion.span aria-hidden="true" className={fillClass} style={{ opacity }}>
      {children}
    </motion.span>
  );
}

/** A word plus the space after it (spaces stay plain text, so lines wrap normally). */
function Spaced({ children, last }: { children: React.ReactNode; last: boolean }) {
  return (
    <>
      {children}
      {!last && " "}
    </>
  );
}

function QuoteContent({
  children,
  quoteRef,
  revealed,
  animated = false,
  onReveal,
}: {
  children: React.ReactNode;
  quoteRef?: React.Ref<HTMLQuoteElement>;
  revealed: boolean;
  animated?: boolean;
  onReveal?: () => void;
}) {
  const fade = {
    initial: false,
    animate: revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 },
    transition: { duration: 0.6, ease: [0.65, 0, 0.35, 1] as const },
  };
  return (
    <div className="flex w-full max-w-[1043px] flex-col items-center gap-gap-3xl text-center lg:gap-m">
      <figure className="contents">
        <blockquote ref={quoteRef} className="type-title-l w-full normal-case">
          <p>{children}</p>
        </blockquote>
        {animated ? (
          <motion.figcaption {...fade} className="type-eyebrow text-text-inverse normal-case">
            — Liana, dietetyczka kliniczna i psychodietetyczka
          </motion.figcaption>
        ) : (
          <figcaption className="type-eyebrow text-text-inverse normal-case">
            — Liana, dietetyczka kliniczna i psychodietetyczka
          </figcaption>
        )}
      </figure>
      {animated ? (
        // Keyboard users: focus on the hidden button shows it at once.
        <motion.div {...fade} onFocusCapture={onReveal}>
          <Button href={routes.about} variant="secondary" size="md">
            Przeczytaj moją historię
          </Button>
        </motion.div>
      ) : (
        <Button href={routes.about} variant="secondary" size="md">
          Przeczytaj moją historię
        </Button>
      )}
    </div>
  );
}
