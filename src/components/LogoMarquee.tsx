import { partnerLogos } from "@/data/partners";

function LogoRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      className="flex shrink-0 items-center gap-14 pr-14 sm:gap-24 sm:pr-24"
      aria-hidden={hidden || undefined}
    >
      {partnerLogos.map((p) => (
        <li key={p.name} className="flex h-12 shrink-0 items-center">
          {/* Explicit height plus intrinsic width/height attributes: every logo gets a real box, so nothing can overlap. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={p.src}
            alt={hidden ? "" : p.name}
            width={Math.round(p.h * p.ratio)}
            height={p.h}
            loading="eager"
            decoding="async"
            draggable={false}
            style={{ "--logo-h": `${p.h}px` } as React.CSSProperties}
            className="h-[calc(var(--logo-h)*0.78)] w-auto select-none opacity-75 brightness-0 invert transition-opacity duration-300 hover:opacity-100 sm:h-[var(--logo-h)]"
          />
        </li>
      ))}
    </ul>
  );
}

/** Seamless partner logo loop: two identical rows, the track shifts by exactly one row (-50%). */
export default function LogoMarquee() {
  return (
    <div className="marquee-mask overflow-hidden" role="region" aria-label="Partners">
      <div className="marquee-logos flex w-max">
        <LogoRow />
        <LogoRow hidden />
      </div>
    </div>
  );
}
