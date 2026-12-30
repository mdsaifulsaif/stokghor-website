import { Landing } from "@/components/landing/Landing";
import type { PlanPrices } from "@/components/landing/Plans";
import { API_BASE_URL } from "@/lib/config";

// Next.js ISR: plan prices from the admin panel are refreshed every 60 seconds
export const revalidate = 60;

/** Basic and Standard prices from the admin panel; the page falls back to the design's prices. */
async function getPlanPrices(): Promise<PlanPrices> {
  try {
    const res = await fetch(`${API_BASE_URL}/public/plans`, { next: { revalidate: 60 } });
    if (!res.ok) return {};
    const json = await res.json();
    const list: { code?: string; price?: number | string }[] = Array.isArray(json?.data) ? json.data : [];
    const priceOf = (code: string) => {
      const n = Number(list.find((p) => p.code === code)?.price);
      return Number.isFinite(n) && n > 0 ? n : undefined;
    };
    return { basic: priceOf("basic"), standard: priceOf("standard") };
  } catch (err) {
    console.warn("Plan prices fallback:", err);
    return {};
  }
}

export default async function Page() {
  const prices = await getPlanPrices();
  return <Landing prices={prices} />;
}
