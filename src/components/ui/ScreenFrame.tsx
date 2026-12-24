import type React from "react";
import Image from "next/image";

/** A real StockGhor screenshot inside a light browser window frame. */
export function ScreenFrame({
  src,
  alt,
  width,
  height,
  url = "stock-ghor.vercel.app",
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  url?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`win ${className}`}>
      <div className="wbar">
        <span className="dot dot-close" />
        <span className="dot dot-min" />
        <span className="dot dot-max" />
        <span className="mx-auto hidden min-w-0 max-w-[340px] flex-1 truncate rounded-sm border border-line-soft bg-surface px-3 py-1 text-center text-xs font-medium text-muted sm:block">
          {url}
        </span>
        <span className="hidden w-[45px] sm:block" aria-hidden />
      </div>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        sizes="(max-width: 1180px) 100vw, 1120px"
        className="block h-auto w-full"
      />
    </div>
  );
}

/** A modern phone frame with the real phone ratio; the screen is drawn by `children`. */
export function PhoneFrame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="relative w-[280px] max-w-full rounded-[46px] bg-ink p-[9px] shadow-phone">
      {/* side buttons */}
      <span aria-hidden className="absolute -left-[3px] top-[110px] h-7 w-[3px] rounded-l bg-ink" />
      <span aria-hidden className="absolute -left-[3px] top-[154px] h-12 w-[3px] rounded-l bg-ink" />
      <span aria-hidden className="absolute -left-[3px] top-[212px] h-12 w-[3px] rounded-l bg-ink" />
      <span aria-hidden className="absolute -right-[3px] top-[170px] h-16 w-[3px] rounded-r bg-ink" />

      <div role="img" aria-label={label} className="relative flex aspect-[390/844] flex-col overflow-hidden rounded-[38px] bg-surface">
        {/* status bar + dynamic island */}
        <div className="relative flex h-[34px] shrink-0 items-center justify-between px-6 text-[11px] font-semibold text-ink">
          <span>9:41</span>
          <span aria-hidden className="absolute left-1/2 top-[8px] h-[22px] w-[78px] -translate-x-1/2 rounded-full bg-ink" />
          <span aria-hidden className="flex items-center gap-1">
            <svg width="15" height="10" viewBox="0 0 15 10" fill="currentColor"><rect x="0" y="7" width="3" height="3" rx="1" /><rect x="4" y="5" width="3" height="5" rx="1" /><rect x="8" y="2.5" width="3" height="7.5" rx="1" /><rect x="12" y="0" width="3" height="10" rx="1" /></svg>
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M1 3.5a9 9 0 0 1 12 0M3.2 5.8a6 6 0 0 1 7.6 0M5.4 8a3 3 0 0 1 3.2 0" /></svg>
            <svg width="22" height="11" viewBox="0 0 22 11" fill="none"><rect x="0.5" y="0.5" width="18" height="10" rx="3" stroke="currentColor" opacity=".45" /><rect x="2" y="2" width="13" height="7" rx="1.6" fill="currentColor" /><rect x="19.8" y="3.5" width="1.6" height="4" rx=".8" fill="currentColor" opacity=".45" /></svg>
          </span>
        </div>
        <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>
        {/* home indicator */}
        <span aria-hidden className="absolute bottom-[7px] left-1/2 h-[4px] w-[96px] -translate-x-1/2 rounded-full bg-ink/80" />
      </div>
    </div>
  );
}
