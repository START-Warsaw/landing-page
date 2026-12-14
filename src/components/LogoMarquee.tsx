import { partnerLogos } from "@/data/partners";

function LogoRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      className="flex shrink-0 items-center gap-12 pr-12 sm:gap-20 sm:pr-20"
      aria-hidden={hidden || undefined}
    >
      {partnerLogos.map((p) => (
        <li key={p.name} className="flex h-16 shrink-0 items-center">
          <a
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={hidden ? -1 : undefined}
            aria-label={hidden ? undefined : `${p.name} (opens in a new tab)`}
            className="group flex h-full items-center rounded-md outline-offset-4 focus-visible:outline-2 focus-visible:outline-white"
          >
            {/* Explicit height plus intrinsic width/height attributes: every logo gets a real box, so nothing can overlap. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.src}
              alt=""
              width={Math.round(p.h * p.ratio)}
              height={p.h}
              loading="eager"
              decoding="async"
              draggable={false}
              style={{ "--logo-h": `${p.h}px` } as React.CSSProperties}
              className="h-[calc(var(--logo-h)*0.8)] w-auto select-none opacity-70 brightness-0 invert transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 sm:h-[var(--logo-h)]"
            />
          </a>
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
