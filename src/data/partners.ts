export type PartnerLogo = {
  name: string;
  src: string;
  /** width / height of the artwork */
  ratio: number;
  /** optical height in px at desktop size; tuned so the marks read at a similar visual weight */
  h: number;
};

export const partnerLogos: PartnerLogo[] = [
  { name: "OpenAI",     src: "/assets/brands/openai.svg",     ratio: 3.74, h: 32 },
  { name: "ElevenLabs", src: "/assets/brands/elevenlabs.svg", ratio: 7.71, h: 20 },
  { name: "Lovable",    src: "/assets/brands/lovable.svg",    ratio: 3.92, h: 30 },
  { name: "Cursor",     src: "/assets/brands/cursor.svg",     ratio: 4.21, h: 30 },
  { name: "EWOR",       src: "/assets/brands/ewor.png",       ratio: 4.07, h: 24 },
  { name: "PKO BP",     src: "/assets/brands/PKO.svg",        ratio: 0.688, h: 46 },
  { name: "Coca-Cola",  src: "/assets/brands/cocacola.svg",   ratio: 3.25, h: 44 },
  { name: "WSB",        src: "/assets/brands/wsb.svg",        ratio: 3.25, h: 44 },
];
