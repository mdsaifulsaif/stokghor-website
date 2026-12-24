"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/motion";

const steps = [
  { n: "1", box: "bg-primary-soft text-primary", t: "Set up products and stock", d: "Upload products in bulk from Excel (XLSX). Barcodes are generated automatically." },
  { n: "2", box: "bg-info-soft text-info", t: "Start selling on the POS", d: "Scan, issue the invoice, and your customer gets it by SMS or WhatsApp." },
  { n: "3", box: "bg-violet-soft text-violet", t: "See profit and loss in reports", d: "Daily reports, net profit and stock value at a glance — and your data backup is always in your hands." },
];

export function How() {
  return (
    <section id="how" className="section">
      <Reveal className="max-w-[680px]">
        <div className="eyebrow text-violet">How it works</div>
        <h2 className="h2">Up and running in three steps</h2>
      </Reveal>
      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.1} className="h-full">
            <motion.div
              whileHover={{ y: -6 }}
              className="h-full rounded-xl border border-line bg-surface p-7 shadow-card transition-[border-color,box-shadow] hover:border-primary hover:shadow-card-hover"
            >
              <div className={`flex h-[54px] w-[54px] items-center justify-center rounded-lg text-num-lg font-extrabold ${s.box}`}>{s.n}</div>
              <h3 className="mt-[18px] text-h3 leading-[1.4]">{s.t}</h3>
              <p className="mt-2 text-lg text-text-2">{s.d}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
