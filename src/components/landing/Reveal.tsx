"use client";

import { useEffect } from "react";

/**
 * Fades `.rv` elements up as they scroll into view (once each).
 * The `anim` class on <html> is set by a tiny script in the layout before first paint, so nothing flashes;
 * without JavaScript, or with "reduce motion", everything is simply shown.
 */
export function Reveal() {
  useEffect(() => {
    (window as unknown as { __rv?: boolean }).__rv = true;
    const items = Array.from(document.querySelectorAll<HTMLElement>(".ld .rv"));
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
