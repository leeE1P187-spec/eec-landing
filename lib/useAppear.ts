"use client";

import { useEffect, useRef } from "react";

/**
 * Single-shot intersection-observer reveal. Element starts hidden (.appear);
 * once it crosses the threshold, `is-visible` is added and the observer detaches.
 *
 * Pair with the CSS in globals.css:
 *   .appear              { opacity: 0; transform: translateY(24px); transition: … }
 *   .appear.is-visible   { opacity: 1; transform: none; }
 *
 * `delayMs` lets callers stagger siblings without a custom CSS rule.
 */
export function useAppear<T extends HTMLElement = HTMLElement>(delayMs = 0) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      el.classList.add("is-visible");
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (delayMs > 0) {
            window.setTimeout(() => el.classList.add("is-visible"), delayMs);
          } else {
            el.classList.add("is-visible");
          }
          io.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delayMs]);
  return ref;
}
