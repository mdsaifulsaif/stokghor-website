"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Check, Warn } from "@/components/ui/icons";
import { Float, Blob, Reveal } from "@/components/ui/motion";
import { PhoneFrame } from "@/components/ui/ScreenFrame";
import { PhoneDashboard, PhonePOS } from "@/components/dash/PhoneScreens";

type Id = "dashboard" | "pos";

/** StockGhor web app screens on a phone (drawn in code, see dash/PhoneScreens). */
const tabs: { id: Id; label: string; alt: string }[] = [
  { id: "dashboard", label: "Dashboard", alt: "StockGhor dashboard on a phone" },
  { id: "pos", label: "POS counter", alt: "StockGhor POS counter on a phone" },
];

const points = [
  "Works in the phone's browser, nothing to install",
  "Today's sales and net profit at a glance",
  "Low stock shows up before you run out",
  "Staff only see the menus their role allows",
];

export function MobileApp() {
  const [id, setId] = useState<Id>("dashboard");
  const t = tabs.find((x) => x.id === id)!;

  return (
    <section id="mobile" className="section">
      <div className="flex flex-wrap items-center gap-x-[60px] gap-y-14">
        <Reveal className="min-w-0 flex-[1_1_400px]">
          <div className="eyebrow text-primary">From anywhere</div>
          <h2 className="h2">Away from the shop, still in control</h2>
          <p className="lede">The same app fits a phone screen. Check sales, profit and stock, or ring up a sale, from wherever you are.</p>

          <div className="mt-7 flex flex-wrap gap-2.5">
            {tabs.map((x) => (
              <button
                key={x.id}
                type="button"
                aria-pressed={id === x.id}
                onClick={() => setId(x.id)}
                className={`tab ${id === x.id ? "tab-on" : ""}`}
              >
                {x.label}
              </button>
            ))}
          </div>

          <div className="mt-[30px] flex flex-col gap-2.5">
            {points.map((p) => (
              <div key={p} className="pf">
                <span className="pck">
                  <Check size={13} />
                </span>
                {p}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="flex min-w-0 flex-[1_1_340px] justify-center">
          <div className="relative w-[280px] max-w-full py-2.5">
            <Blob className="inset-x-[-14%] inset-y-[6%] bg-[radial-gradient(circle,rgb(var(--primary-400)/.32),transparent_70%)]" />

            <Float amount={12} className="relative">
              <AnimatePresence mode="wait">
                <motion.div key={id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                  <PhoneFrame label={t.alt}>{id === "dashboard" ? <PhoneDashboard /> : <PhonePOS />}</PhoneFrame>
                </motion.div>
              </AnimatePresence>
            </Float>

            <Float delay={-2} className="absolute -left-12 top-[150px] z-[6] hidden items-center gap-2.5 rounded-md border border-line bg-surface px-3.5 py-[9px] text-sm font-bold shadow-float sm:flex">
              <span className="flex h-[26px] w-[26px] items-center justify-center rounded-sm bg-ok-bg">
                <Check size={14} strokeWidth={3} className="text-ok" />
              </span>
              New sale
            </Float>
            <Float delay={-4} className="absolute -right-12 bottom-[170px] z-[6] hidden items-center gap-2.5 rounded-md border border-line bg-surface px-3.5 py-[9px] text-sm font-bold shadow-float sm:flex">
              <span className="flex h-[26px] w-[26px] items-center justify-center rounded-sm bg-bad-bg">
                <Warn size={14} className="text-bad-fg" />
              </span>
              Low stock alert
            </Float>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
