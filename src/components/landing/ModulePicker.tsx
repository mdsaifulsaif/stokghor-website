"use client";

import { useState } from "react";

/* "12 modules, one piece of software": pick a module on the left, see what's inside on the right. */

const MODULES: [string, string[]][] = [
  ["Products and stock", ["Organise by brand, category, sub-category and unit", "Opening stock, alert quantity and low-stock alerts", "Auto-generated barcodes and sticker printing", "Bulk product upload from Excel (XLSX)", "Product analysis and damaged goods tracking"]],
  ["Sales and POS", ["Full-screen counter with barcode scanning", "Split one payment across several accounts", "Sales with VAT and discount", "Sales returns"]],
  ["Invoices, SMS and WhatsApp", ["A5, 80mm and 58mm invoice designs", "Automatic SMS on sales and payments", "WhatsApp invoice in one click", "Reminders for dues"]],
  ["Purchases and suppliers", ["Purchase orders and goods receiving", "Batch-wise stock and cost", "Supplier ledger and dues", "Purchase returns"]],
  ["Warranty, serials and RMA", ["History for every serial and IMEI", "Remaining warranty days", "4-step RMA, from receiving to delivery", "Courier costs on record"]],
  ["EMI and instalments", ["Weekly or monthly plans", "Full payment schedule", "Automatic money receipt for every instalment"]],
  ["Service and repairs", ["Service jobs and repair tracking", "Printed service slips", "Service income in your reports"]],
  ["Accounts", ["Separate cash, bank, bKash and Nagad accounts", "Balance transfers", "Cheque management"]],
  ["Expenses", ["Daily shop expenses in one list", "Counted in net profit automatically"]],
  ["Orders and quotations", ["Order and delivery tracking", "Price quotations", "Dealer pricing"]],
  ["Staff and roles", ["Menus and permissions by role", "Payroll and attendance", "Staff activity log"]],
  ["Reports", ["Daily and yearly profit and loss", "Top products and customers", "Stock value", "Save as PDF or print"]],
];

export function ModulePicker() {
  const [active, setActive] = useState(0);
  const [name, items] = MODULES[active];

  return (
    <div className="mod rv">
      <div className="mlist" role="group" aria-label="Choose a module">
        {MODULES.map(([title], i) => {
          const on = i === active;
          return (
            <button
              key={title}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(i)}
              style={{ flex: "none", minHeight: "48px", padding: "0 20px", border: `1px solid ${on ? "#2a62a5" : "#d5dde7"}`, borderRadius: "10px", background: on ? "#2a62a5" : "#fff", color: on ? "#fff" : "#14233a", font: "inherit", fontWeight: "600", textAlign: "left", cursor: "pointer" }}
            >
              {title}
            </button>
          );
        })}
      </div>
      <div style={{ minHeight: "420px", padding: "clamp(26px, 3.500vw, 44px)", borderRadius: "20px", background: "#14233a", color: "#fff" }}>
        <h3 style={{ fontSize: "clamp(26px, 2.800vw, 36px)", lineHeight: "1.15", fontWeight: "700", letterSpacing: "-.025em" }}>{name}</h3>
        <ul style={{ marginTop: "22px" }}>
          {items.map((text) => (
            <li key={text} style={{ display: "flex", gap: "14px", padding: "13px 0", borderTop: "1px solid #33476a", fontSize: "18px" }}>
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 20 20" fill="none" stroke="#f4b942" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
                <path d="M4 10.500l4 4 8-9"></path>
              </svg>
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
