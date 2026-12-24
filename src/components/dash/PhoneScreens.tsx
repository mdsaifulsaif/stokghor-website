/**
 * Hand-built phone screens of the StockGhor app (Dashboard, POS counter), drawn in code
 * at the phone's width so nothing is cropped or blurred. Figures match the demo shop.
 */

/* ---------- shared app chrome ---------- */
function AppBar() {
  return (
    <div className="flex items-center gap-1.5 border-b border-line-faint bg-surface px-2.5 py-2">
      <span className="flex h-7 w-7 items-center justify-center rounded-[6px] border border-line-soft">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className="text-text-2">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </span>
      <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-ink text-sm font-bold text-white">+</span>
      <span className="flex h-7 min-w-0 flex-1 items-center justify-between gap-1 rounded-[6px] border border-line-soft px-2 text-[10px] font-semibold">
        <span className="truncate">Gadget House</span>
        <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="shrink-0 text-muted"><path d="m6 9 6 6 6-6" /></svg>
      </span>
      <span className="relative flex h-7 w-7 items-center justify-center text-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4" /></svg>
        <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-ok" />
      </span>
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-soft text-[9px] font-bold text-primary">RH</span>
    </div>
  );
}

const tone = {
  ok: "bg-ok-bg text-ok",
  violet: "bg-violet-500/10 text-violet-500",
  bad: "bg-bad-bg text-bad-fg",
  blue: "bg-primary-soft text-primary",
} as const;

function Kpi({ label, value, sub, t, icon }: { label: string; value: string; sub: string; t: keyof typeof tone; icon: string }) {
  return (
    <div className="flex items-start justify-between gap-2 border-t border-line-faint px-3 py-2.5 first:border-t-0">
      <div className="min-w-0">
        <div className="text-[9.5px] text-muted">{label}</div>
        <div className="mt-0.5 text-[17px] font-bold leading-6 tracking-[-.01em] text-text">{value}</div>
        <div className="text-[9px] text-faint">{sub}</div>
      </div>
      <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] ${tone[t]}`}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d={icon} /></svg>
      </span>
    </div>
  );
}

/* ---------- Dashboard ---------- */
export function PhoneDashboard() {
  return (
    <div className="h-full bg-surface-2 text-text">
      <AppBar />
      <div className="px-2.5 pt-2.5">
        <div className="text-[15px] font-bold leading-5">Dashboard</div>
        <div className="text-[9.5px] leading-[14px] text-muted">25 Nov – 24 Dec 2026 · sales, costs and dues</div>

        <div className="mt-2 flex flex-wrap gap-0.5 rounded-[8px] border border-line-soft bg-surface p-1 text-[9.5px] text-text-2">
          {["Today", "7 days", "30 days", "This month"].map((d) => (
            <span key={d} className={`rounded-[5px] px-1.5 py-1 ${d === "30 days" ? "bg-surface-2 font-semibold text-text shadow-sm ring-1 ring-line-soft" : ""}`}>
              {d}
            </span>
          ))}
        </div>

        <div className="mt-2 overflow-hidden rounded-[8px] border border-line-soft bg-surface">
          <Kpi label="Total sales" value="৳17,01,713" sub="After returns" t="ok" icon="M3 4h2l2.5 11h11L21 7H6.2M9 20h.01M17 20h.01" />
          <Kpi label="Net profit" value="৳1,52,693" sub="After expenses and damage" t="violet" icon="M3 17l6-6 4 4 8-8M15 7h6v6" />
          <Kpi label="Total purchase" value="৳19,03,440" sub="Investment in stock" t="bad" icon="M12 3 3 8v8l9 5 9-5V8zM3 8l9 5 9-5M12 13v8" />
          <Kpi label="Cash and bank" value="৳48,99,940" sub="Balance of active accounts" t="blue" icon="M3 6h18v12H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
        </div>

        <div className="mt-2 overflow-hidden rounded-[8px] border border-line-soft bg-surface text-[10px]">
          <div className="border-b border-line-faint px-3 py-2 font-semibold">Dues</div>
          {[
            ["Customers owe you", "৳3,18,302", "text-bad-fg"],
            ["Customer advance", "৳0", "text-text-2"],
            ["You owe suppliers", "৳13,92,705", "text-bad-fg"],
          ].map(([k, v, c]) => (
            <div key={k} className="flex justify-between border-t border-line-faint px-3 py-[7px] first:border-t-0">
              <span className="text-text-2">{k}</span>
              <span className={`font-semibold ${c}`}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- POS counter ---------- */
const products = [
  { l: "T", name: "Tempered Glass", price: "৳250", left: "83 left", bg: "bg-violet-500/10 text-violet-500", low: false },
  { l: "S", name: "Silicone Cover", price: "৳350", left: "11 left", bg: "bg-ok-bg text-ok", low: false },
  { l: "X", name: "Redmi Watch 4", price: "৳9,490", left: "2 left", bg: "bg-ok-bg text-ok", low: true },
  { l: "A", name: "PowerCore 10K", price: "৳2,990", left: "2 left", bg: "bg-warn-bg text-warn-fg", low: true },
];

export function PhonePOS() {
  return (
    <div className="flex h-full flex-col bg-surface-2 text-text">
      <AppBar />
      <div className="px-2.5 pt-2.5">
        <div className="flex h-8 items-center gap-1.5 rounded-[7px] border-[1.5px] border-primary bg-surface px-2 text-[10px] text-faint ring-2 ring-primary/15">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-text-2"><path d="M4 5v14M8 5v14M11 5v14M15 5v14M18 5v14M21 5v14" /></svg>
          Scan a barcode or type a code
        </div>
        <div className="mt-1.5 flex gap-1.5 text-[9.5px] text-text-2">
          {["All brands", "All categories"].map((f) => (
            <span key={f} className="flex h-7 flex-1 items-center justify-between rounded-[6px] border border-line-soft bg-surface px-2">
              {f}
              <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-muted"><path d="m6 9 6 6 6-6" /></svg>
            </span>
          ))}
        </div>
        <div className="mt-2 grid grid-cols-2 gap-1.5">
          {products.map((p, i) => (
            <div key={p.name} className={`rounded-[8px] border bg-surface p-1.5 ${i < 2 ? "border-primary/60" : "border-line-soft"}`}>
              <div className={`relative flex h-11 items-center justify-center rounded-[6px] text-[17px] font-bold ${p.bg}`}>
                {p.l}
                {i < 2 && <span className="absolute left-1 top-1 rounded-[4px] bg-surface px-1 text-[7.5px] font-semibold text-primary">In cart 1</span>}
              </div>
              <div className="mt-1 truncate text-[9.5px] font-semibold">{p.name}</div>
              <div className="mt-0.5 flex items-center justify-between">
                <span className="text-[10px] font-bold">{p.price}</span>
                <span className={`rounded-[4px] px-1 text-[7.5px] font-semibold ${p.low ? "bg-warn-bg text-warn-fg" : "bg-ok-bg text-ok"}`}>{p.left}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* cart summary sheet */}
      <div className="mt-auto border-t border-line-soft bg-surface px-3 pb-6 pt-2.5 shadow-[0_-10px_24px_-16px_rgb(var(--ink)/.35)]">
        <div className="flex justify-between text-[10px] text-text-2">
          <span>Current sale · 2 items</span>
          <span className="font-semibold text-text">৳600</span>
        </div>
        <div className="mt-1 flex items-baseline justify-between">
          <span className="text-[11px] font-semibold">Grand total</span>
          <span className="text-[19px] font-bold text-primary">৳600</span>
        </div>
        <div className="mt-2 flex h-8 items-center justify-center rounded-[7px] bg-primary text-[10.5px] font-semibold text-white">
          Complete sale and print
        </div>
      </div>
    </div>
  );
}
