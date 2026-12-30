/* "Start small, upgrade any time": plan cards, filled from the admin panel's plans (/public/plans). */

export interface PlanItem {
  _id?: string;
  name: string;
  code?: string;
  price: number | string;
  durationMonths?: number;
  description?: string;
  features?: string[];
  isPopular?: boolean;
}

/** Shown only if the API can not be reached; same text as the admin panel's plans. */
export const FALLBACK_PLANS: PlanItem[] = [
  {
    name: "Basic",
    code: "basic",
    price: 200,
    description: "Everyday sales and stock tools for small and new shops.",
    features: ["POS sales and receipt printing", "Order and delivery tracking", "Product and stock management", "Daily and yearly profit reports", "Customer and supplier ledger"],
  },
  {
    name: "Standard",
    code: "standard",
    price: 500,
    isPopular: true,
    description: "For growing shops, with warranty, instalments, service and accounts.",
    features: ["POS sales and receipt printing", "Order and delivery tracking", "Product and stock management", "Daily and yearly profit reports", "Price quotations", "Customer and supplier ledger"],
  },
  {
    name: "Custom",
    code: "custom",
    price: 0,
    description: "Set up your way, for larger businesses with their own needs.",
    features: ["POS sales and receipt printing", "Order and delivery tracking", "Product and stock management", "Daily and yearly profit reports", "Price quotations", "Customer and supplier ledger", "Multiple shops and branch transfer", "Staff audit and activity log"],
  },
];

const taka = (n: number) => `৳${n.toLocaleString("en-IN")}`;
/** "Basic Plan" -> "Basic", as in the design */
const shortName = (name: string) => name.replace(/\s+plan$/i, "").trim() || name;
const isCustom = (p: PlanItem) => p.code === "custom" || !(Number(p.price) > 0);

function Items({ items, dark }: { items: string[]; dark?: boolean }) {
  return (
    <ul style={{ marginTop: "24px", paddingTop: "18px", borderTop: `1px solid ${dark ? "#3a4d6b" : "#dfe6ef"}` }}>
      {items.map((t) => (
        <li key={t} style={{ display: "flex", alignItems: "flex-start", gap: "12px", padding: "7px 0" }}>
          <span style={{ flex: "none", width: "24px", height: "24px", marginTop: "1px", borderRadius: "6px", display: "grid", placeItems: "center", background: dark ? "#2a3f60" : "#e6eff9" }}>
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 20 20" fill="none" stroke={dark ? "#fff" : "#2a62a5"} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
              <path d="M4 10.500l4 4 8-9"></path>
            </svg>
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}

const h3 = { display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: "30px", fontSize: "21px" } as const;
const priceStyle = { marginTop: "18px", fontSize: "50px", lineHeight: "1.15", fontWeight: "700", letterSpacing: "-.035em", whiteSpace: "nowrap" } as const;
const per = (color: string) => ({ fontSize: "17px", fontWeight: "400", letterSpacing: "0", color });

function PlanCard({ plan, index }: { plan: PlanItem; index: number }) {
  const dark = !!plan.isPopular;
  const custom = isCustom(plan);
  const name = shortName(plan.name);
  const sub = dark ? "#cdd8e7" : "#4d5b70";
  const months = Number(plan.durationMonths) || 1;
  const delay = index % 3 ? ` d${index % 3}` : "";
  return (
    <div className={`rv${delay}`} style={dark ? { background: "#14233a", borderColor: "#14233a", color: "#fff" } : undefined}>
      <h3 style={h3}>
        {name}
        {dark && <span style={{ padding: "2px 10px", borderRadius: "6px", background: "#f4b942", color: "#14233a", fontSize: "14px", fontWeight: "600", lineHeight: "24px" }}>Most popular</span>}
      </h3>
      {plan.description && (
        <p className="pd" style={{ marginTop: "8px", color: sub }}>
          {plan.description}
        </p>
      )}
      <div style={priceStyle}>
        {custom ? "Custom" : taka(Number(plan.price))}
        <span style={per(sub)}>{custom ? " price" : months === 1 ? " a month" : ` for ${months} months`}</span>
      </div>
      <a className="btn" href="#demo" style={dark ? { marginTop: "22px", background: "#2f6fbd", color: "#fff" } : { marginTop: "22px", border: "1px solid #14233a", color: "#14233a" }}>
        {custom ? "Contact us" : `Get ${name}`}
      </a>
      {(plan.features?.length ?? 0) > 0 && <Items items={plan.features as string[]} dark={dark} />}
    </div>
  );
}

export function Plans({ plans }: { plans: PlanItem[] }) {
  const list = plans.length ? plans : FALLBACK_PLANS;
  return (
    <div className="plans">
      {list.map((p, i) => (
        <PlanCard key={p._id || p.code || p.name} plan={p} index={i} />
      ))}
    </div>
  );
}
