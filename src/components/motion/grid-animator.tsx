"use client";

import { useEffect } from "react";

/**
 * Draws the grid lines when a section enters the viewport.
 * Lines are visible by default (no-JS fallback). This component adds
 * `.js-grid-anim` to <html> after hydration, so lines start at scale 0,
 * then sets `data-drawn` on each `[data-grid-section]` once (amount 0.2).
 * Sections use suppressHydrationWarning: this attribute can be set
 * before a streamed part of the page hydrates.
 * With prefers-reduced-motion it does nothing: lines stay drawn.
 */
export function GridAnimator() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const root = document.documentElement;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const visible = entry.intersectionRect.height;
          if (entry.intersectionRatio >= 0.2 || visible >= window.innerHeight * 0.4) {
            entry.target.setAttribute("data-drawn", "");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: [0, 0.1, 0.2, 0.4] },
    );

    const observe = (scope: ParentNode) => {
      scope.querySelectorAll("[data-grid-section]:not([data-drawn])").forEach((el) => {
        // Sections already above the viewport are drawn at once.
        if (el.getBoundingClientRect().bottom < 0) el.setAttribute("data-drawn", "");
        else observer.observe(el);
      });
    };

    observe(document);
    root.classList.add("js-grid-anim");

    // Watch for sections added by client navigation.
    let frame = 0;
    const mutations = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => observe(document));
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      mutations.disconnect();
    };
  }, []);

  return null;
}
