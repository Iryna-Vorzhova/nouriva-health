"use client";

import { useEffect } from "react";
import { useAnimate, useInView, useReducedMotion } from "motion/react";
import { Pill, type PillVariant } from "@/components/ui/pill";
import { cn } from "@/lib/cn";

type PillStyle = PillVariant;

type PilePill = {
  label: string;
  style: PillStyle;
  /** Final state from Figma: centre (x in % of the pile width, y in px) and rotation (deg). */
  desktop: { x: number; y: number; r: number };
  /** Mobile final state. Omit to hide the pill on mobile (designer note 2670:268). */
  mobile?: { x: number; y: number; r: number };
};

/*
 * Final positions come from the Figma pile frames (desktop 2671:248, 1400×480;
 * mobile 2671:317, 348×320). x is the pill centre as % of the pile width,
 * so the pile scales with the column; y is the centre in px from the pile top.
 * DOM order = Figma layer order (later pills lie on top).
 */
const pills: PilePill[] = [
  {
    label: "Bez zakazów",
    style: "brand",
    desktop: { x: 14.66, y: 414, r: 0 },
    mobile: { x: 28.28, y: 282.1, r: 3 },
  },
  {
    label: "Bez wagi",
    style: "surface",
    desktop: { x: 40.34, y: 423.1, r: 5 },
    mobile: { x: 76.15, y: 277.3, r: -4 },
  },
  { label: "Bez dróg na skróty", style: "ink", desktop: { x: 71.12, y: 401.7, r: -3 } },
  {
    label: "Bez oceniania",
    style: "accent",
    desktop: { x: 21.51, y: 279.9, r: -9 },
    mobile: { x: 37.39, y: 193.5, r: -5 },
  },
  {
    label: "Bez presji",
    style: "ink",
    desktop: { x: 49.31, y: 334.3, r: 11 },
    mobile: { x: 64.31, y: 141.8, r: 9 },
  },
  { label: "Bez poczucia winy", style: "accent", desktop: { x: 80.47, y: 284.5, r: -6 } },
];

/** Pills start this far above their final place (outside the clipped pile). */
const FALL_FROM = -640;

/**
 * The "Bez…" pile. Designer note 2670:268: when the section enters the view,
 * the pills fall from the top with a light bounce and pile up (once, ~1.2 s).
 * Hover: a pill hops a little. Reduced motion / no JS: the static pile at once.
 * The server renders the final state; the start state is set only after hydration.
 */
export function ApproachPile() {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const inView = useInView(scope, { once: true, amount: 0.4 });
  const reduceMotion = useReducedMotion();

  // After hydration: lift the pills above the pile, ready to fall.
  useEffect(() => {
    if (reduceMotion) return;
    const items = scope.current?.querySelectorAll("[data-pile-item]");
    if (!items?.length) return;
    items.forEach((item, i) => {
      animate(item, { y: FALL_FROM, rotate: i % 2 === 0 ? -18 : 16 }, { duration: 0 });
    });
  }, [animate, reduceMotion, scope]);

  // Fall once, when the pile is in view. Bottom pills first, then the top ones.
  useEffect(() => {
    if (reduceMotion || !inView) return;
    const items = scope.current?.querySelectorAll("[data-pile-item]");
    if (!items?.length) return;
    items.forEach((item, i) => {
      animate(
        item,
        { y: 0, rotate: 0 },
        { type: "spring", duration: 0.75, bounce: 0.3, delay: i * 0.09 },
      );
    });
  }, [animate, inView, reduceMotion, scope]);

  return (
    <div ref={scope} className="relative h-[320px] overflow-clip lg:h-[480px]">
      {pills.map((pill) => (
        <p
          key={pill.label}
          data-pile-item=""
          className={cn(
            "absolute -translate-1/2",
            "lg:top-(--dy) lg:left-(--dx) lg:rotate-(--dr)",
            pill.mobile ? "top-(--my) left-(--mx) rotate-(--mr)" : "hidden lg:block",
          )}
          style={
            {
              "--dx": `${pill.desktop.x}%`,
              "--dy": `${pill.desktop.y}px`,
              "--dr": `${pill.desktop.r}deg`,
              "--mx": pill.mobile ? `${pill.mobile.x}%` : undefined,
              "--my": pill.mobile ? `${pill.mobile.y}px` : undefined,
              "--mr": pill.mobile ? `${pill.mobile.r}deg` : undefined,
            } as React.CSSProperties
          }
        >
          <Pill
            variant={pill.style}
            className="transition-[translate] duration-300 ease-out motion-safe:hover:-translate-y-2"
          >
            {pill.label}
          </Pill>
        </p>
      ))}
    </div>
  );
}
