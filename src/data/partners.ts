export type PartnerLogo = {
  name: string;
  src: string;
  href: string;
  /** width / height of the artwork (tight crop) */
  ratio: number;
  /**
   * Display height in px at desktop size. Base rule: equal visual area, h = sqrt(3136 / ratio),
   * so a 4:1 wordmark is 28px tall. Stacked or multi-line lockups get a little extra for legibility.
   */
  h: number;
};

export const partnerLogos: PartnerLogo[] = [
  { name: "OpenAI",     src: "/assets/brands/openai.svg",     href: "https://openai.com",           ratio: 3.74,  h: 29 },
  { name: "ElevenLabs", src: "/assets/brands/elevenlabs.svg", href: "https://elevenlabs.io",        ratio: 7.71,  h: 20 },
  { name: "Lovable",    src: "/assets/brands/lovable.svg",    href: "https://lovable.dev",          ratio: 3.92,  h: 28 },
  { name: "Cursor",     src: "/assets/brands/cursor.svg",     href: "https://cursor.com",           ratio: 4.21,  h: 27 },
  { name: "EWOR",       src: "/assets/brands/ewor.png",       href: "https://www.ewor.com",         ratio: 4.07,  h: 26 },
  { name: "PKO Bank Polski", src: "/assets/brands/pko-bp.svg", href: "https://www.pkobp.pl",        ratio: 0.949, h: 60 },
  { name: "Coca-Cola",  src: "/assets/brands/cocacola.svg",   href: "https://www.coca-cola.com",    ratio: 3.04,  h: 32 },
  { name: "Uniwersytet WSB Merito Warszawa", src: "/assets/brands/wsb-merito.png", href: "https://www.merito.pl/warszawa", ratio: 3.905, h: 34 },
];
