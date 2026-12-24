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
        <span className="dot bg-line-strong" />
        <span className="dot bg-line-strong" />
        <span className="dot bg-line-strong" />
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

/** A real mobile screenshot inside a simple phone frame. */
export function PhoneFrame({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  return (
    <div className="relative w-[290px] max-w-full rounded-phone bg-ink p-2.5 shadow-phone">
      <div className="absolute left-1/2 top-[16px] z-[2] h-[18px] w-[74px] -translate-x-1/2 rounded-xl bg-ink" />
      <div className="overflow-hidden rounded-[30px] bg-surface pt-9">
        <Image src={src} alt={alt} width={width} height={height} sizes="290px" className="block h-auto w-full" />
      </div>
    </div>
  );
}
