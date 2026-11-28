"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { Button } from "@/components/ui/button";
import { GridRow, GridSection, HLine, PaddingRow } from "@/components/ui/grid-lines";
import { TextLink } from "@/components/ui/text-link";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/site";
import ctaPortrait from "../../../../public/images/home/cta-portrait.webp";

/** The brand star (Figma "Gwiazda — zdjęcie") as a CSS mask. */
const starMask =
  "[mask-image:url(/images/home/star-mask.svg)] [mask-position:center] [mask-repeat:no-repeat] [mask-size:100%_100%]";

const noopSubscribe = () => () => {};

/** Button and darkening fade in when the star scale passes 0.85. */
const REVEAL_FROM = 0.85;

/**
 * Home — "Section CTA" (desktop 2652:926, mobile 2693:159).
 * Notes 2693:66 + storyboard 2693:16: the star grows with native scroll
 * (scale 0.25 → 1, transform only, no sticky). Without JS and with reduced
 * motion the final state shows at once.
 */
type HomeCtaProps = {
  /** Heading (Display style). Home: „Gotowa na START?” with START? in lime. */
  title?: React.ReactNode;
  /** Line under the heading. */
  subtitle?: React.ReactNode;
  /** Classes for the heading. Default keeps the Home heading on one line. */
  titleClassName?: string;
};

export function HomeCta({
  title = (
    <>
      Gotowa na <span className="text-text-accent">start?</span>
    </>
  ),
  subtitle = "Do 90 minut · online · bez zobowiązań",
  titleClassName = "lg:whitespace-nowrap",
}: HomeCtaProps = {}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  // The start state (small star) only applies after hydration.
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const animate = mounted && !reduceMotion;

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "center center"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.25, 1]);
  const reveal = useTransform(scale, [REVEAL_FROM, 1], [0, 1]);

  const [revealed, setRevealed] = useState(false);
  useMotionValueEvent(reveal, "change", (value) => setRevealed(value > 0.5));
  const buttonActive = !animate || revealed;

  return (
    <GridSection className="bg-bg-inverse">
      <div className="lg:hidden">
        <GridRow index={1} className="h-10" aria-hidden="true" />
      </div>
      <div className="hidden lg:block">
        <PaddingRow index={1} />
      </div>
      <HLine index={2} />

      <GridRow index={2}>
        <div
          data-grid-reveal=""
          className="flex flex-col items-center gap-2xs px-s pt-l pb-s text-center lg:min-h-[223px] lg:justify-center lg:gap-xs lg:px-0 lg:pt-2xl lg:pb-l"
        >
          <h2 className={`type-display text-text-inverse ${titleClassName}`}>{title}</h2>
          <p className="type-body-strong text-text-inverse">{subtitle}</p>
        </div>
      </GridRow>
      <HLine index={3} />

      {/* Stage: the star grows while this row scrolls to the middle of the screen. */}
      <GridRow index={3}>
        <div
          ref={stageRef}
          className="relative flex h-[380px] items-center justify-center lg:h-[860px]"
        >
          <motion.div
            className={cn("relative size-[324px] lg:size-[820px]", starMask)}
            style={animate ? { scale } : undefined}
          >
            <Image
              src={ctaPortrait}
              alt="Uśmiechnięta dietetyczka podczas konsultacji online."
              fill
              sizes="(min-width: 1024px) 820px, 324px"
              className="object-cover object-[50%_30%]"
            />
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 bg-bg-inverse/20"
              style={animate ? { opacity: reveal } : undefined}
            />
          </motion.div>

          {/* Desktop: the button sits in the star. It is in the DOM from the start. */}
          <motion.div
            className={cn(
              "absolute top-[550px] left-1/2 hidden -translate-x-1/2 lg:block",
              !buttonActive && "pointer-events-none",
            )}
            style={animate ? { opacity: reveal } : undefined}
            inert={!buttonActive}
          >
            <Button href={routes.booking} variant="accent" size="xl">
              Umów konsultację
            </Button>
          </motion.div>
        </div>
      </GridRow>
      <HLine index={4} className="lg:hidden" />

      <GridRow index={4}>
        <div className="flex flex-col items-center gap-s p-s lg:p-0 lg:pb-3xl">
          {/* Mobile: the star is too narrow, so the button is under it. */}
          <Button href={routes.booking} variant="accent" size="xl" className="w-full lg:hidden">
            Umów konsultację
          </Button>
          <TextLink href={routes.quiz} tone="light" className="text-text-accent!">
            Nie wiesz, od czego zacząć? Zrób quiz →
          </TextLink>
        </div>
      </GridRow>
      <HLine index={5} />

      <div className="lg:hidden">
        <GridRow index={5} className="h-10" aria-hidden="true" />
      </div>
      <div className="hidden lg:block">
        <PaddingRow index={5} />
      </div>
    </GridSection>
  );
}
