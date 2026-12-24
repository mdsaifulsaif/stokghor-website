"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type ReactNode } from "react";
import { Reveal } from "@/components/ui/motion";
import { BarsIcon, Box, Check, Doc, Grid4, Receipt } from "@/components/ui/icons";
import { ScreenFrame } from "@/components/ui/ScreenFrame";

type TabId = "dashboard" | "pos" | "stock" | "invoice" | "report";

/** Real screens from the StockGhor app (demo shop data). */
const tabs: {
  id: TabId;
  label: string;
  icon: ReactNode;
  src: string;
  w: number;
  h: number;
  title: string;
  text: string;
  points: string[];
}[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: <Grid4 size={18} />,
    src: "/screens/dashboard.jpg",
    w: 1372,
    h: 835,
    title: "Know where the shop stands",
    text: "Sales, net profit, purchases and cash for any period, with dues, top sellers and low stock on the same page.",
    points: ["Today, 7 days, 30 days or a custom range", "Customer and supplier dues at a glance", "Low stock list with what is left"],
  },
  {
    id: "pos",
    label: "POS counter",
    icon: <Receipt size={18} />,
    src: "/screens/pos.jpg",
    w: 1400,
    h: 849,
    title: "Fast billing at the counter",
    text: "Scan a barcode or tap a product. Stock, batch and price fill in by themselves, then print an 80mm or A4 receipt.",
    points: ["Barcode scanner and keyboard shortcuts", "Walk-in or registered customer, part payment", "Hold a bill and come back to it"],
  },
  {
    id: "stock",
    label: "Products and stock",
    icon: <Box size={18} />,
    src: "/screens/products.jpg",
    w: 1400,
    h: 770,
    title: "Every product, every unit",
    text: "Cost, sale price, barcode and live stock for each product. Import from Excel and print barcode labels.",
    points: ["Batch-wise cost, FIFO stock", "Serial and IMEI tracking", "Excel import and export"],
  },
  {
    id: "invoice",
    label: "Invoices",
    icon: <Doc size={18} />,
    src: "/screens/invoice.jpg",
    w: 1400,
    h: 825,
    title: "Clean invoices with the customer's balance",
    text: "Each invoice shows what was paid, what is due on it and what the customer owes in total.",
    points: ["Print, PDF or email", "Previous due carried on the bill", "Returns linked to the original sale"],
  },
  {
    id: "report",
    label: "Reports",
    icon: <BarsIcon size={18} />,
    src: "/screens/reports.jpg",
    w: 1400,
    h: 790,
    title: "See the trend, not just the total",
    text: "Daily or monthly sales, expense and profit, plus which categories sell and where the money goes.",
    points: ["Sales by category and expense by type", "Annual profit and loss", "Excel export for your accountant"],
  },
];

export function Tour() {
  const [tab, setTab] = useState<TabId>("dashboard");
  const t = tabs.find((x) => x.id === tab)!;
  return (
    <section id="tour" className="relative mx-auto max-w-hero px-5 pb-8 pt-[90px] text-center">
      <Reveal>
        <div className="eyebrow text-primary">Product tour</div>
        <h2 className="h2 mx-auto max-w-[760px]">The real app, not a mockup</h2>
        <p className="lede mx-auto max-w-[620px]">These are actual StockGhor screens from a demo gadget shop. Pick a tab to see each part.</p>
      </Reveal>

      <div className="scrollx mt-[34px] overflow-x-auto px-0.5 pb-3.5 pt-1.5">
        <div className="mx-auto flex w-max gap-2.5">
          {tabs.map((x) => (
            <button
              key={x.id}
              type="button"
              aria-pressed={tab === x.id}
              onClick={() => setTab(x.id)}
              className={`tab ${tab === x.id ? "tab-on" : ""}`}
            >
              {x.icon}
              {x.label}
            </button>
          ))}
        </div>
      </div>

      <Reveal className="relative mt-[18px] text-left">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="grid items-start gap-6 lg:grid-cols-[1fr_300px]"
          >
            <ScreenFrame src={t.src} alt={`StockGhor ${t.label.toLowerCase()} screen`} width={t.w} height={t.h} />
            <div className="lg:pt-6">
              <h3 className="text-h3 font-bold">{t.title}</h3>
              <p className="mt-2.5 text-lg text-text">{t.text}</p>
              <ul className="mt-5 flex flex-col gap-2.5">
                {t.points.map((p) => (
                  <li key={p} className="pf">
                    <span className="pck" aria-hidden>
                      <Check size={13} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </Reveal>
    </section>
  );
}
