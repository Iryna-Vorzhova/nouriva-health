"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import type { ArticleHeading } from "@/lib/articles";

/** A heading above this line (share of the viewport height) marks its section as active. */
const ACTIVE_LINE = 0.35;

/**
 * „Spis treści” ("TOC item" 2755:997). Links to the h2 of the article.
 * Desktop: sticky in the left column, the item of the section in view is active.
 * Without JS the links still work; the first item is active.
 */
export function ArticleToc({ headings }: { headings: readonly ArticleHeading[] }) {
  const [activeId, setActiveId] = useState(headings[0]?.id);

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      let current = headings[0]?.id;
      for (const { id } of headings) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * ACTIVE_LINE) current = id;
      }
      setActiveId(current);
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    frame = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <nav
      aria-labelledby="spis-tresci"
      data-grid-reveal=""
      className="flex flex-col gap-s p-s lg:sticky lg:top-[81px] lg:gap-xs lg:p-3xl"
    >
      <p id="spis-tresci" className="type-eyebrow text-text-secondary">
        Spis treści
      </p>
      <ol className="flex flex-col">
        {headings.map(({ id, text }) => {
          const active = id === activeId;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active ? "location" : undefined}
                className={cn(
                  "block border-b px-s py-xs type-body-strong-s transition-colors",
                  active
                    ? "border-l-2 border-border-default bg-bg-accent-subtle text-text-brand"
                    : "border-border-grid text-text-secondary hover:text-text-brand",
                )}
              >
                {text}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
