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
import ctaPhoto from "../../../../public/images/home/cta-wide.webp";

const noopSubscribe = () => () => {};

/** How much the star hole grows: at this scale it is larger than the whole stage. */
const HOLE_SCALE_END = 7;

/**
 * Dark cover with a star-shaped hole (Figma "Gwiazda — zdjęcie").
 * The hole is the star SVG; `mask-composite: exclude` keeps everything except the star.
 * The cover is 3× the stage, so it still covers the stage when it scales.
 */
const starHoleStyle: React.CSSProperties = {
  maskImage: "url(/images/home/star-mask.svg), linear-gradient(#000 0 0)",
  WebkitMaskImage: "url(/images/home/star-mask.svg), linear-gradient(#000 0 0)",
  maskSize: "var(--star) var(--star), 100% 100%",
  WebkitMaskSize: "var(--star) var(--star), 100% 100%",
  maskPosition: "center",
  WebkitMaskPosition: "center",
  maskRepeat: "no-repeat",
  WebkitMaskRepeat: "no-repeat",
  maskComposite: "exclude",
  WebkitMaskComposite: "xor",
};

type HomeCtaProps = {
  /** Heading (Display style). Home: „Gotowa na START?” with START? in lime. */
  title?: React.ReactNode;
  /** Line under the heading. */
  subtitle?: React.ReactNode;
  /** Classes for the heading. Default keeps the Home heading on one line. */
  titleClassName?: string;
  /** The quiz text link under the star. Hidden on the 404 page (quiz is right above). */
  showQuizLink?: boolean;
  /** Target of the quiz link. On /quiz it points to the flow (/quiz/start). */
  quizHref?: string;
};

/**
 * "Section CTA" (Home 2652:926, mobile 2693:159; reused on subpages).
 * Star reveal (client request, replaces "no sticky" from note 2693:66):
 * when the stage reaches the nav, it pins (position: sticky, native scroll).
 * While the user scrolls, the star opens (transform: scale on the cover)
 * until the whole photo under it shows; then the button fades in and the
 * page scrolls on. Without JS and with reduced motion: the static star with
 * the button, no pinning.
 */
export function HomeCta({
  title = (
    <>
      Gotowa na <span className="text-text-accent">start?</span>
    </>
  ),
  subtitle = "Do 90 minut · online · bez zobowiązań",
  titleClassName = "lg:whitespace-nowrap",
  showQuizLink = true,
  quizHref = routes.quiz,
}: HomeCtaProps = {}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  // The pinned, animated version only applies after hydration.
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const animate = mounted && !reduceMotion;

  // 0 when the stage top reaches the nav (81px), 1 when the pinned part ends.
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 81px", "end end"],
  });
  const holeScale = useTransform(scrollYProgress, [0.05, 0.75], [1, HOLE_SCALE_END]);
  const reveal = useTransform(scrollYProgress, [0.75, 0.9], [0, 1]);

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

      {/* Track: tall when animated, so the stage stays pinned while the star opens. */}
      <GridRow index={3}>
        <div ref={trackRef} className={cn("relative", animate && "h-[260svh]")}>
          <div
            className={cn(
              "relative overflow-hidden",
              animate
                ? "sticky top-[81px] h-[calc(100svh-81px)] [--star:min(324px,80vw)] lg:[--star:min(820px,calc((100svh-81px)*0.92))]"
                : "h-[380px] [--star:324px] lg:h-[860px] lg:[--star:820px]",
            )}
          >
            {/* The photo never moves; the cover above it opens. */}
            <div className="absolute inset-0">
              <Image
                src={ctaPhoto}
                alt="Uśmiechnięta dietetyczka podczas konsultacji online."
                fill
                sizes="(min-width: 1440px) 1398px, 100vw"
                className="object-cover object-[50%_30%]"
              />
            </div>
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 bg-bg-inverse/20"
              style={animate ? { opacity: reveal } : undefined}
            />
            <motion.div
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 h-[300%] w-[300%] bg-bg-inverse will-change-transform"
              style={
                animate
                  ? { ...starHoleStyle, x: "-50%", y: "-50%", scale: holeScale }
                  : { ...starHoleStyle, transform: "translate(-50%, -50%)" }
              }
            />

            {/* Button in the stage: desktop always, mobile when animated. In the DOM from the start. */}
            <motion.div
              className={cn(
                "absolute left-1/2 -translate-x-1/2",
                animate
                  ? "bottom-[12%] w-[calc(100%-32px)] lg:w-auto"
                  : "top-[550px] hidden lg:block",
                !buttonActive && "pointer-events-none",
              )}
              style={animate ? { opacity: reveal } : undefined}
              inert={!buttonActive}
            >
              <Button href={routes.booking} variant="accent" size="xl" className="w-full lg:w-auto">
                Umów konsultację
              </Button>
            </motion.div>
          </div>
        </div>
      </GridRow>
      <HLine index={4} className="lg:hidden" />

      <GridRow index={4}>
        <div className="flex flex-col items-center gap-s p-s lg:p-0 lg:pb-3xl">
          {/* Static mobile version: the star is too narrow, so the button is under it. */}
          {!animate && (
            <Button href={routes.booking} variant="accent" size="xl" className="w-full lg:hidden">
              Umów konsultację
            </Button>
          )}
          {showQuizLink && (
            <TextLink href={quizHref} tone="light" className="text-text-accent!">
              Nie wiesz, od czego zacząć? Zrób quiz →
            </TextLink>
          )}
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
