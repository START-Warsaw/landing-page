import Image from "next/image";

type Partner = { name: string; src: string; width: number; height: number };

// width/height are the intrinsic box; the logo keeps its aspect ratio via object-contain.
const partners: Partner[] = [
  { name: "Lovable",    src: "/assets/brands/lovable.svg",             width: 140, height: 40 },
  { name: "Cursor",     src: "/assets/brands/cursor.svg",              width: 150, height: 40 },
  { name: "OpenAI",     src: "/assets/brands/openai-white-lockup.png", width: 150, height: 40 },
  { name: "ElevenLabs", src: "/assets/brands/elevenlabs.png",          width: 190, height: 28 },
  { name: "EWOR",       src: "/assets/brands/ewor.png",                width: 130, height: 34 },
  { name: "PKO BP",     src: "/assets/brands/PKO.svg",                 width: 130, height: 44 },
  { name: "Coca-Cola",  src: "/assets/brands/cocacola.svg",            width: 150, height: 52 },
  { name: "WSB",        src: "/assets/brands/wsb.svg",                 width: 130, height: 40 },
];

function LogoRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      className="flex shrink-0 items-center gap-12 pr-12 sm:gap-20 sm:pr-20"
      aria-hidden={hidden || undefined}
    >
      {partners.map((p) => (
        <li key={p.name} className="flex h-14 shrink-0 items-center">
          <Image
            src={p.src}
            alt={hidden ? "" : p.name}
            width={p.width}
            height={p.height}
            className="h-auto max-h-8 w-auto max-w-[120px] object-contain opacity-60 brightness-0 invert sm:max-h-11 sm:max-w-[170px]"
            unoptimized
          />
        </li>
      ))}
    </ul>
  );
}

export default function PartnersSection() {
  return (
    <section className="border-t border-white/5 bg-navy py-14 sm:py-20">
      <p className="mb-8 text-center text-[11px] font-semibold uppercase tracking-[0.25em] text-white/40 sm:mb-12">
        Supported by
      </p>

      {/* Two identical rows: the track moves by exactly one row (-50%), so the loop is seamless at any screen width. */}
      <div className="marquee-mask overflow-hidden">
        <div className="marquee-logos flex w-max">
          <LogoRow />
          <LogoRow hidden />
        </div>
      </div>
    </section>
  );
}
