/* "Start small, upgrade any time": three plan cards. Prices come from the admin panel when available. */

export type PlanPrices = { basic?: number; standard?: number };

const taka = (n: number) => `৳${n.toLocaleString("en-IN")}`;

const BASIC = ["POS sales and receipt printing", "Order and delivery tracking", "Product and stock management", "Daily and yearly profit reports", "Customer and supplier ledger"];
const STANDARD = ["POS sales and receipt printing", "Order and delivery tracking", "Product and stock management", "Daily and yearly profit reports", "Price quotations", "Customer and supplier ledger"];
const CUSTOM = [...STANDARD, "Multiple shops and branch transfer", "Staff audit and activity log"];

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
const price = { marginTop: "18px", fontSize: "50px", lineHeight: "1.15", fontWeight: "700", letterSpacing: "-.035em", whiteSpace: "nowrap" } as const;
const per = (color: string) => ({ fontSize: "17px", fontWeight: "400", letterSpacing: "0", color });

export function Plans({ prices }: { prices: PlanPrices }) {
  return (
    <div className="plans">
      <div className="rv">
        <h3 style={h3}>Basic</h3>
        <p className="pd" style={{ marginTop: "8px", color: "#4d5b70" }}>Everyday sales and stock tools for small and new shops.</p>
        <div style={price}>
          {taka(prices.basic ?? 200)}
          <span style={per("#4d5b70")}> a month</span>
        </div>
        <a className="btn" href="#demo" style={{ marginTop: "22px", border: "1px solid #14233a", color: "#14233a" }}>Get Basic</a>
        <Items items={BASIC} />
      </div>
      <div className="rv d1" style={{ background: "#14233a", borderColor: "#14233a", color: "#fff" }}>
        <h3 style={h3}>
          Standard
          <span style={{ padding: "2px 10px", borderRadius: "6px", background: "#f4b942", color: "#14233a", fontSize: "14px", fontWeight: "600", lineHeight: "24px" }}>Most popular</span>
        </h3>
        <p className="pd" style={{ marginTop: "8px", color: "#cdd8e7" }}>For growing shops, with warranty, instalments, service and accounts.</p>
        <div style={price}>
          {taka(prices.standard ?? 500)}
          <span style={per("#cdd8e7")}> a month</span>
        </div>
        <a className="btn" href="#demo" style={{ marginTop: "22px", background: "#2f6fbd", color: "#fff" }}>Get Standard</a>
        <Items items={STANDARD} dark />
      </div>
      <div className="rv d2">
        <h3 style={h3}>Custom</h3>
        <p className="pd" style={{ marginTop: "8px", color: "#4d5b70" }}>Set up your way, for larger businesses with their own needs.</p>
        <div style={price}>
          Custom<span style={per("#4d5b70")}> price</span>
        </div>
        <a className="btn" href="#demo" style={{ marginTop: "22px", border: "1px solid #14233a", color: "#14233a" }}>Contact us</a>
        <Items items={CUSTOM} />
      </div>
    </div>
  );
}
