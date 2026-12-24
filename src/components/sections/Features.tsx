"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Lit, LoopBar, PopLoop, Reveal, ScanLine } from "@/components/ui/motion";
import { Check } from "@/components/ui/icons";
import { Ring } from "@/components/dash/DashParts";

function Card({ wash, visual, title, text, delay }: { wash: string; visual: ReactNode; title: string; text: string; delay: number }) {
  return (
    <Reveal delay={delay} className="h-full">
      <motion.div
        whileHover={{ y: -6 }}
        className="flex h-full flex-col gap-[18px] rounded-xl border border-line bg-surface p-5 shadow-card transition-[border-color,box-shadow] hover:border-primary hover:shadow-card-hover"
      >
        <div className={`relative h-[190px] overflow-hidden rounded-md ${wash}`}>{visual}</div>
        <div>
          <h3 className="text-h3 leading-[1.4]">{title}</h3>
          <p className="mt-2 text-lg text-text-2">{text}</p>
        </div>
      </motion.div>
    </Reveal>
  );
}

const stepTimes = [0, 0.06, 0.18, 0.86, 1];

export function Features() {
  return (
    <section id="features" className="section">
      <Reveal className="max-w-[680px]">
        <div className="eyebrow text-primary">Highlights</div>
        <h2 className="h2">Everything your shop needs, within reach</h2>
        <p className="lede">Watch your shop's daily work — sales, warranty, instalments, payments and messages — run right in front of you.</p>
      </Reveal>

      <div className="mt-11 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {/* 1 barcode */}
        <Card
          delay={0}
          wash="bg-gradient-to-br from-wash-teal to-wash-blue"
          title="Scan the barcode, sell faster"
          text="Scan and the product is added. Receipts print automatically from the full-screen POS counter."
          visual={
            <div className="flex h-full items-center justify-center">
              <div className="relative flex h-[100px] w-[170px] items-center justify-center rounded-md bg-surface shadow-[0_10px_30px_-12px_rgb(var(--primary)/.5)]">
                <div className="barcode h-[62px] w-[120px]" />
                <ScanLine className="-inset-x-2" />
              </div>
              <PopLoop duration={4} className="absolute bottom-3.5 right-4 inline-flex items-center gap-2 rounded-sm bg-ink px-3.5 py-[7px] text-sm font-bold text-white">
                <Check size={14} strokeWidth={3} className="text-primary-300" />
                Scan complete
              </PopLoop>
            </div>
          }
        />

        {/* 2 RMA */}
        <Card
          delay={0.08}
          wash="bg-gradient-to-br from-wash-sky to-wash-mint"
          title="Warranty and 4-step RMA"
          text="History for every serial and IMEI, remaining warranty days and a full record including courier costs."
          visual={
            <div className="flex h-full items-center px-[22px]">
              <div className="relative w-full">
                <div className="absolute inset-x-[8%] top-5 h-1 overflow-hidden rounded-xs bg-track-2">
                  <motion.div
                    className="h-full origin-left bg-primary"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: [0, 1, 1] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", times: [0, 0.7, 1] }}
                  />
                </div>
                <div className="relative flex justify-between">
                  {["Receive", "Send to supplier", "Return", "Deliver"].map((t, i) => (
                    <div key={t} className="w-1/4 text-center">
                      <Lit duration={8} delay={i * 0.9} times={stepTimes} className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg font-extrabold">
                        {i + 1}
                      </Lit>
                      <div className="mt-2.5 text-sm font-bold leading-[1.35]">{t}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          }
        />

        {/* 3 EMI */}
        <Card
          delay={0.16}
          wash="bg-gradient-to-br from-wash-green to-wash-sky"
          title="Sell anything on instalments"
          text="Monthly or weekly EMI, a full schedule and an automatic money receipt for every instalment."
          visual={
            <div className="flex h-full items-center justify-center gap-[22px] px-5">
              <Ring />
              <div className="flex flex-col gap-2 text-sm font-bold">
                {[
                  ["October · Paid", "bg-primary"],
                  ["November · Paid", "bg-primary"],
                  ["December · Due", "border-[3px] border-amber"],
                ].map(([t, c]) => (
                  <div key={t} className="flex items-center gap-2 rounded-sm bg-surface px-3 py-1.5">
                    <span className={`h-4 w-4 rounded-xs ${c}`} />
                    {t}
                  </div>
                ))}
              </div>
            </div>
          }
        />

        {/* 4 payment */}
        <Card
          delay={0}
          wash="bg-gradient-to-br from-wash-sky to-wash-mint"
          title="All payments in one place"
          text="Separate accounts, balance transfers and cheque management — all your books in one place."
          visual={
            <div className="flex h-full items-center px-[22px]">
              <div className="grid w-full grid-cols-2 gap-3">
                {["Cash", "Bank", "bKash", "Nagad"].map((t, i) => (
                  <Lit key={t} duration={8} delay={i * 1.2} times={stepTimes} className="rounded-md p-3.5 text-center font-extrabold">
                    {t}
                  </Lit>
                ))}
              </div>
            </div>
          }
        />

        {/* 5 chat */}
        <Card
          delay={0.08}
          wash="bg-gradient-to-br from-wash-green to-wash-mint"
          title="SMS and WhatsApp automation"
          text="Automatic SMS on sales and payments, one-click WhatsApp invoices and reminders for dues."
          visual={
            <div className="flex h-full flex-col justify-center gap-3 px-[22px]">
              <PopLoop delay={0} className="max-w-[88%] self-start rounded-lg rounded-bl-[2px] bg-surface px-4 py-2.5 text-md font-semibold shadow-bubble">
                Thank you! Your payment has been received.
              </PopLoop>
              <PopLoop delay={1.3} className="max-w-[88%] self-end rounded-lg rounded-br-[2px] bg-whatsapp px-4 py-2.5 text-md font-bold text-whatsapp-ink">
                Invoice sent (PDF)
              </PopLoop>
              <PopLoop delay={2.6} className="max-w-[88%] self-start rounded-lg rounded-bl-[2px] bg-surface px-4 py-2.5 text-md font-semibold shadow-bubble">
                Payment reminder sent.
              </PopLoop>
            </div>
          }
        />

        {/* 6 bars */}
        <Card
          delay={0.16}
          wash="bg-gradient-to-br from-wash-violet to-wash-mint"
          title="Profit and loss at a glance"
          text="Net profit, top products, top customers and stock value — every report can be saved as PDF or printed."
          visual={
            <div className="flex h-full items-end gap-3 px-7 py-[26px]">
              {["50%", "72%", "44%", "90%", "62%", "100%"].map((h, i) => (
                <LoopBar
                  key={i}
                  delay={i * 0.25}
                  style={{ height: h }}
                  className={`flex-1 rounded-t-[4px] rounded-b-[2px] ${["bg-primary-300", "bg-primary-400", "bg-primary-300", "bg-primary", "bg-primary-400", "bg-primary"][i]}`}
                />
              ))}
            </div>
          }
        />
      </div>
    </section>
  );
}
