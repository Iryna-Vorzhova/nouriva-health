"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";
import { useInView, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import * as m from "motion/react-m";
import { HLine, VLine } from "@/components/ui/grid-lines";
import { cn } from "@/lib/cn";

export type HowStep = {
  title: string;
  description: string;
  photo: StaticImageData;
  alt: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;
const DURATION = 0.6;
const NAV_HEIGHT = 81;

const pad = (n: number) => String(n).padStart(2, "0");

/** true only after hydration (false on the server and in the first client render). */
function useHydrated() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

/**
 * Desktop (≥ lg): the sticky step list + photos.
 * The track is 4 × 100svh. The inner block sticks under the nav bar (81px).
 * Native scroll only: the scroll position picks the active step.
 */
export function HowItWorksSticky({ steps }: { steps: HowStep[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<Array<HTMLDivElement | null>>([]);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const last = steps.length - 1;

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: [`start ${NAV_HEIGHT}px`, "end end"],
  });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setActive(Math.max(0, Math.min(last, Math.floor(p * steps.length))));
  });

  const goTo = (i: number) => {
    triggerRefs.current[i]?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <div ref={trackRef} className="relative h-[400svh]">
      {/* Invisible scroll targets, one screen per step (for the click → scrollIntoView). */}
      {steps.map((step, i) => (
        <div
          key={step.title}
          ref={(el) => {
            triggerRefs.current[i] = el;
          }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 h-svh"
          style={{ top: `${i * 100}svh` }}
        />
      ))}

      <div className="sticky top-[81px] grid h-[calc(100svh-81px)] grid-cols-[1fr_auto_2fr]">
        {/* Left: progress + all 4 steps */}
        <div className="flex min-h-0 flex-col">
          <div className="flex flex-col gap-xs px-xl py-l">
            <div className="flex items-start justify-between whitespace-nowrap type-label">
              <p className="text-text-secondary uppercase">Twoja droga</p>
              <p className="text-text-primary">
                <span className="sr-only">Krok </span>
                {pad(active + 1)} / {pad(steps.length)}
              </p>
            </div>
            <div aria-hidden="true" className="flex gap-3xs">
              {steps.map((step, i) => (
                <span
                  key={step.title}
                  className={cn(
                    "h-1.5 flex-1 rounded-pill transition-opacity duration-300",
                    i <= active ? "bg-bg-brand" : "bg-bg-brand/15",
                  )}
                />
              ))}
            </div>
          </div>

          <ol className="flex min-h-0 flex-1 flex-col">
            {steps.map((step, i) => {
              const state = i === active ? "active" : i === active + 1 ? "next" : "default";
              return (
                <li
                  key={step.title}
                  aria-current={state === "active" ? "step" : undefined}
                  className={cn("relative flex flex-col", state === "active" && "min-h-0 flex-1")}
                >
                  <HLine index={4} />
                  <div
                    className={cn(
                      "flex flex-col transition-colors duration-300",
                      state === "active"
                        ? "min-h-0 flex-1 gap-m overflow-hidden border-l-4 border-border-default bg-bg-accent-subtle p-xl"
                        : "px-xl py-s",
                    )}
                  >
                    <div className="flex items-baseline gap-s">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "type-label",
                          state === "active"
                            ? "text-text-brand"
                            : state === "next"
                              ? "text-text-secondary"
                              : "text-text-muted",
                        )}
                      >
                        /{pad(i + 1)}/
                      </span>
                      <h3
                        className={cn(
                          // Note 2676:295 asks for 70% / 40% opacity on the next / other steps.
                          // Opacity fails WCAG contrast, so we dim with AA colours instead.
                          state === "active" ? "type-h3 text-text-primary" : "type-h4",
                          state === "next" && "text-text-tertiary",
                          state === "default" && "text-text-muted hover:text-text-primary",
                        )}
                      >
                        <button
                          type="button"
                          onClick={() => goTo(i)}
                          className="cursor-pointer text-left after:absolute after:inset-0 focus-visible:shadow-none focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-border-default"
                        >
                          {step.title}
                        </button>
                      </h3>
                      {state === "next" && (
                        <span
                          aria-hidden="true"
                          className="type-label text-text-secondary uppercase"
                        >
                          dalej ↓
                        </span>
                      )}
                    </div>
                    {/* All descriptions stay in the HTML; inactive ones only for screen readers. */}
                    <p
                      className={cn(
                        "type-body-m text-text-primary",
                        state !== "active" && "sr-only",
                      )}
                    >
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <VLine index={4} />

        {/* Right: photos stacked, each next one slides in from the right */}
        <div className="relative overflow-hidden bg-bg-page">
          {steps.map((step, i) => {
            const shown = i <= active;
            return (
              <m.div
                key={step.title}
                initial={false}
                animate={reduce ? { opacity: shown ? 1 : 0 } : { x: shown ? "0%" : "100%" }}
                transition={{ duration: DURATION, ease: EASE }}
                className="absolute inset-3xs will-change-transform"
              >
                <Image
                  src={step.photo}
                  alt={step.alt}
                  fill
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  className="object-cover"
                />
              </m.div>
            );
          })}
          <p
            aria-hidden="true"
            className="absolute bottom-[54px] left-xl rounded-pill bg-bg-inverse px-xs py-2xs whitespace-nowrap type-label text-text-accent uppercase"
          >
            /{pad(active + 1)}/ {steps[active].title}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Mobile (< lg): a photo that slides in from the right once, when it enters the view.
 * Before hydration (and without JS) the photo is in its final place.
 */
export function HowItWorksSlideIn({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const hydrated = useHydrated();
  const reduce = useReducedMotion();
  const hidden = hydrated && !inView && !reduce;

  return (
    <div ref={ref} className="overflow-hidden">
      <m.div
        initial={false}
        animate={{ x: hidden ? "100%" : "0%" }}
        transition={hidden ? { duration: 0 } : { duration: DURATION, ease: EASE }}
        className="will-change-transform"
      >
        {children}
      </m.div>
    </div>
  );
}
