"use client";

import { motion } from "framer-motion";
import { Btn } from "@/components/ui/Btn";
import { ArrowUp, Cube, Mail, Phone, Video, Chat } from "@/components/ui/icons";
import { Blob, Float, Reveal } from "@/components/ui/motion";
import { brand } from "@/lib/data";

export function Cta() {
  return (
    <section id="cta" className="section !pb-10 !pt-20">
      <Reveal className="relative rounded-2xl p-0.5">
        <div className="absolute inset-0 overflow-hidden rounded-2xl">
          <motion.div
            aria-hidden
            className="conic absolute left-1/2 top-1/2 h-[300%] w-[300%]"
            style={{ x: "-50%", y: "-50%" }}
            animate={{ rotate: 360 }}
            transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
          />
        </div>
        <div className="relative overflow-hidden rounded-xl bg-ink px-[clamp(24px,5vw,70px)] py-[clamp(36px,6vw,80px)] text-center text-white">
          <Blob className="-left-[100px] -top-[140px] h-[420px] w-[420px] bg-[radial-gradient(circle,rgb(var(--primary-400)/.6),transparent_70%)]" />
          <Blob delay={6} className="-bottom-40 -right-20 h-[460px] w-[460px] bg-[radial-gradient(circle,rgb(var(--info-500)/.55),transparent_70%)]" />
          <div className="relative">
            <h2 className="mx-auto max-w-[760px] text-cta font-bold">Now is the time to get your business organised</h2>
            <p className="mx-auto mt-[18px] max-w-[600px] text-lead text-on-dark-2">See everything set up like your own shop in a free demo. No commitment.</p>
            <div className="mt-[34px] flex flex-wrap justify-center gap-3.5">
              <Btn href="https://stock-ghor.vercel.app" target="_blank" rel="noopener noreferrer" variant="white" shine className="min-h-14 px-8 text-sub font-extrabold">Book a free demo</Btn>
              <Btn href="https://wa.me/8801700000000" target="_blank" rel="noopener noreferrer" variant="whatsapp" className="min-h-14 px-[30px] text-sub font-extrabold">Chat on WhatsApp</Btn>
            </div>
            <div className="mt-[22px] text-lg text-on-dark-2">Call us: {brand.phone}</div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

const colLink = "block py-[5px] text-base text-on-dark transition hover:translate-x-1 hover:text-white";

function Social({ label, href, children }: { label: string; href?: string; children: React.ReactNode }) {
  return (
    <motion.a
      href={href || "#"}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
      aria-label={label}
      whileHover={{ y: -3 }}
      className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-md border border-white/[.18] text-white transition-colors hover:border-primary hover:bg-primary"
    >
      {children}
    </motion.a>
  );
}

export function Footer() {
  return (
    <footer className="relative mt-[50px] overflow-hidden bg-ink-deep text-on-dark">
      <Blob className="-left-[120px] -top-[180px] h-[480px] w-[480px] bg-[radial-gradient(circle,rgb(var(--primary-400)/.22),transparent_70%)]" />
      <Blob delay={7} className="-right-40 top-10 h-[460px] w-[460px] bg-[radial-gradient(circle,rgb(var(--info-500)/.2),transparent_70%)]" />

      <div className="relative mx-auto max-w-page px-5 pt-16">
        <div className="flex flex-wrap justify-between gap-x-10 gap-y-11">
          <div className="min-w-0 max-w-[400px] flex-[1.6_1_300px]">
            <div className="flex items-center gap-3 text-[24px] font-extrabold tracking-[-.02em] text-white">
              <span className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-md bg-gradient-to-br from-primary to-primary-400">
                <Cube className="text-white" />
              </span>
              {brand.name}
            </div>
            <p className="mt-4 text-lg leading-[1.7]">Sales, stock, warranty, instalments and accounts for mobile and electronics shops — all in one piece of software.</p>
            <div className="mt-[22px] flex gap-2.5">
              <Social label="WhatsApp" href="https://wa.me/8801700000000"><Chat size={19} strokeWidth={2} /></Social>
              <Social label="Phone" href={`tel:${brand.phone}`}><Phone /></Social>
              <Social label="Email" href={`mailto:${brand.email}`}><Mail /></Social>
              <Social label="Video"><Video /></Social>
            </div>
          </div>

          <div className="min-w-0 flex-[1_1_150px]">
            <div className="mb-3 text-lg font-bold text-white">Product</div>
            {["POS sales", "Products and stock", "Warranty and RMA", "EMI instalments", "Reports"].map((t) => (
              <a key={t} href="#tour" className={colLink}>{t}</a>
            ))}
          </div>

          <div className="min-w-0 flex-[1_1_150px]">
            <div className="mb-3 text-lg font-bold text-white">Resources</div>
            <a href="#features" className={colLink}>Features</a>
            <a href="#modules" className={colLink}>All modules</a>
            <a href="#pricing" className={colLink}>Pricing</a>
            <a href="#how" className={colLink}>How it works</a>
            <a href="#" className={colLink}>User manual</a>
          </div>

          <div className="min-w-0 flex-[1.2_1_200px]">
            <div className="mb-3 text-lg font-bold text-white">Contact</div>
            <div className="py-[5px] text-base">Phone: {brand.phone}</div>
            <div className="py-[5px] text-base">Email: {brand.email}</div>
            <div className="py-[5px] text-base">Address: {brand.address}</div>
            <Btn href="https://stock-ghor.vercel.app" target="_blank" rel="noopener noreferrer" variant="teal" shine className="mt-3.5 min-h-[46px] px-[22px] text-base">Get a free demo</Btn>
          </div>
        </div>

        <div className="mt-[54px] flex flex-wrap items-center justify-between gap-3.5 border-t border-white/[.12] py-[22px] text-md">
          <span>© 2026 {brand.name}. All rights reserved.</span>
          <span className="flex gap-[22px]">
            <a href="#" className="transition hover:text-white">Privacy policy</a>
            <a href="#" className="transition hover:text-white">Terms</a>
          </span>
          <a href="#top" className="inline-flex items-center gap-2 font-semibold text-white">
            Back to top
            <Float amount={4} className="inline-flex h-[30px] w-[30px] items-center justify-center rounded-sm border border-white/25">
              <ArrowUp />
            </Float>
          </a>
        </div>
      </div>

      <motion.div
        aria-hidden
        className="relative -mb-[.14em] mt-1.5 select-none text-center text-display font-extrabold tracking-[-.05em]"
        style={{
          backgroundImage: "linear-gradient(90deg, rgba(255,255,255,.04), rgb(var(--primary-400) / .55), rgba(255,255,255,.04))",
          backgroundSize: "200% auto",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          WebkitTextFillColor: "transparent",
        }}
        animate={{ backgroundPosition: ["0% 50%", "200% 50%"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      >
        {brand.name}
      </motion.div>
    </footer>
  );
}
