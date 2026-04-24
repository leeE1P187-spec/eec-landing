"use client";

import { useEffect } from "react";

/**
 * Watches every `[data-theme]` element and writes the most-visible section's
 * theme onto `document.documentElement.dataset.theme`. Nav and any other
 * theme-aware chrome reads it via CSS variable tokens.
 *
 * Only one observer for the whole page. No state — mutates the DOM directly
 * so there's no React re-render overhead on scroll.
 */
export default function SectionThemer() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-theme]")
    );
    if (targets.length === 0) return;

    const root = document.documentElement;
    // Track ratios so we always pick the most-intersecting section.
    const ratios = new Map<Element, number>();

    const pick = () => {
      let bestEl: Element | null = null;
      let bestRatio = 0;
      for (const [el, r] of ratios) {
        if (r > bestRatio) {
          bestRatio = r;
          bestEl = el;
        }
      }
      if (bestEl) {
        const theme = (bestEl as HTMLElement).dataset.theme || "dark";
        if (root.dataset.theme !== theme) root.dataset.theme = theme;
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) ratios.set(e.target, e.intersectionRatio);
        pick();
      },
      {
        // Bias toward sections that are near the top of the viewport — that's
        // what the user is actually looking at when the nav sits on top.
        rootMargin: "-20% 0px -40% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    targets.forEach((el) => io.observe(el));
    // Seed with the hero's theme so there's no flash before first intersect.
    root.dataset.theme = targets[0].dataset.theme || "dark";

    return () => io.disconnect();
  }, []);

  return null;
}
