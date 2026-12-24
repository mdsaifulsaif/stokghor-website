/**
 * Number helpers. The site is in English now, so `bn()` no longer converts
 * digits — it just returns the value as a string. Name kept so callers keep working.
 */
export const bn = (v: string | number): string => String(v);

/** Number with lakh/thousand grouping in English digits, e.g. 12,34,567 */
export const money = (x: number): string => {
  try {
    return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(Math.round(x));
  } catch {
    return String(Math.round(x));
  }
};
