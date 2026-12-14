export type BoardMember = { name: string; role: string; photo: string; linkedin: string };

/** Current board. Single source for the About Us and People pages. */
export const board: BoardMember[] = [
  { name: "Patryk Ostern",     role: "Co-President",         photo: "/assets/members/batch_alpha/patryk_ostern.jpg",     linkedin: "https://www.linkedin.com/in/patrykostern/" },
  { name: "Adam Pasierski",    role: "Co-President",         photo: "/assets/members/batch_alpha/adam_pasierski.jpg",    linkedin: "https://www.linkedin.com/in/adam-pasierski/" },
  { name: "Jakub Tyburski",    role: "Head of FinOps",       photo: "/assets/members/batch_alpha/jakub_tybuski.jpg",     linkedin: "https://www.linkedin.com/in/jakub-tyburski-417245220/" },
  { name: "Julia Nobis",       role: "Head of Events",       photo: "/assets/members/batch_alpha/julia_nobis.jpg",       linkedin: "https://www.linkedin.com/in/julia-nobis-906075294/" },
  { name: "Tomasz Brzezinski", role: "Head of Marketing",    photo: "/assets/members/batch_alpha/tomasz_brzezinski.jpg", linkedin: "https://www.linkedin.com/in/tomaszbrzezinski142/" },
  { name: "Rem Karablin",      role: "Head of People",       photo: "/assets/members/batch_alpha/rem_karablin.jpg",      linkedin: "https://www.linkedin.com/in/rem-karablin/" },
  { name: "Yauheni Futryn",    role: "Head of Partnerships", photo: "/assets/members/batch_alpha/yauheni_futryn.jpg",    linkedin: "https://www.linkedin.com/in/yauhenifutryn/" },
];
