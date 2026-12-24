"use client";

import { useEffect, useMemo, useState } from "react";

/**
 * Framer Motion needs real colour values to animate colours.
 * This hook reads the CSS variables from globals.css, so colours change in one place.
 */
const defaults: Record<string, string> = {
  primary: "43 105 176",
  "primary-400": "74 134 200",
  "primary-300": "143 180 223",
  "primary-200": "191 214 240",
  info: "28 79 136",
  violet: "80 54 184",
  rose: "180 18 60",
  danger: "200 30 74",
  ink: "20 33 58",
  text: "68 81 106",
  "text-2": "68 81 106",
  muted: "85 98 122",
  surface: "255 255 255",
  track: "233 237 244",
  "track-2": "220 226 236",
  line: "211 218 229",
  "line-soft": "227 232 240",
  "rose-soft": "253 228 234",
  "ok-bg": "220 245 234",
};

const names = Object.keys(defaults);

const rgb = (ch: string) => `rgb(${ch.trim().split(/\s+/).join(", ")})`;
const rgba = (ch: string, a: number) => `rgba(${ch.trim().split(/\s+/).join(", ")}, ${a})`;

export type Theme = {
  c: Record<string, string>;
  a: (name: string, alpha: number) => string;
};

function build(raw: Record<string, string>): Theme {
  const c: Record<string, string> = {};
  names.forEach((n) => {
    c[n] = rgb(raw[n] || defaults[n]);
  });
  return {
    c,
    a: (name, alpha) => rgba(raw[name] || defaults[name], alpha),
  };
}

export function useTheme(): Theme {
  const [raw, setRaw] = useState<Record<string, string>>(defaults);

  useEffect(() => {
    const cs = getComputedStyle(document.documentElement);
    const next: Record<string, string> = {};
    names.forEach((n) => {
      const v = cs.getPropertyValue(`--${n}`);
      next[n] = v && v.trim() ? v : defaults[n];
    });
    setRaw(next);
  }, []);

  return useMemo(() => build(raw), [raw]);
}
