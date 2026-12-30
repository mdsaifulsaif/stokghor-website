"use client";

import { useEffect } from "react";

/** Adds `is-stuck` to the sticky navbar once the page is scrolled, for its shadow. */
export function StickyNav() {
  useEffect(() => {
    const bar = document.querySelector(".ld .nav-bar");
    if (!bar) return;
    const update = () => bar.classList.toggle("is-stuck", window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return null;
}
