import { Landing } from "@/components/landing/Landing";
import type { PlanItem } from "@/components/landing/Plans";
import { API_BASE_URL } from "@/lib/config";

// Next.js ISR: plans from the admin panel are refreshed every 60 seconds
export const revalidate = 60;

/** Active plans from the admin panel, already ordered Basic -> Popular -> Custom by the API. */
async function getPlans(): Promise<PlanItem[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/public/plans`, { next: { revalidate: 60 } });
    if (!res.ok) return [];
    const json = await res.json();
    return json?.success && Array.isArray(json.data) ? json.data : [];
  } catch (err) {
    console.warn("Plans fallback:", err);
    return [];
  }
}

export default async function Page() {
  const plans = await getPlans();
  return <Landing plans={plans} />;
}
