// Source: the public START Warsaw Luma calendar (luma.com/startwarsaw), pulled 14 December 2026.
// Online info sessions are left out. Newest first. Add new events at the top.

export type StartEvent = {
  title: string;
  /** ISO start time (UTC) from Luma */
  start: string;
  venue: string | null;
  tag: string;
  summary: string;
  cover: string;
  lumaUrl: string;
  membersOnly?: boolean;
};

export const events: StartEvent[] = [
  {
    title: "Samba TV Hackathon",
    start: "2026-12-03T14:00:00.000Z",
    venue: "Theta Space, Warsaw",
    tag: "Hackathon",
    summary: "Build something real in one evening, side by side with Samba TV's engineers, CTO and COO.",
    cover: "https://images.lumacdn.com/uploads/ks/4893f64e-c2e0-4c30-9361-d647450c4775.png",
    lumaUrl: "https://luma.com/yqy2119p",
  },
  {
    title: "Why becoming an operator is the best career bet for my 20s?",
    start: "2026-12-03T16:30:00.000Z",
    venue: "SGH Building C, Warsaw",
    tag: "Talk",
    summary: "Founders' associates, chiefs of staff and ops people on the career path few students hear about.",
    cover: "https://images.lumacdn.com/uploads/ay/47735271-ada6-4347-b739-dad97ab6cdaf.png",
    lumaUrl: "https://luma.com/aay1lxfj",
  },
  {
    title: "START Sprint Demo Day",
    start: "2026-11-26T17:00:00.000Z",
    venue: "The Heart, Warsaw",
    tag: "Demo Day",
    summary: "Six teams of new members demo the products they built in three weeks of START Sprint.",
    cover: "https://images.lumacdn.com/uploads/5v/fd241e09-ebdd-4414-ae60-afc12263d7de.gif",
    lumaUrl: "https://luma.com/xdkvlxu7",
  },
  {
    title: "Agent Observability Night",
    start: "2026-11-25T19:30:00.000Z",
    venue: "Warsaw",
    tag: "Tech Talk",
    summary: "An evening for founders and engineers on testing, tracing and measuring AI agents in production.",
    cover: "https://images.lumacdn.com/uploads/f3/b234ce92-f830-480f-85f7-899119d5044d.jpg",
    lumaUrl: "https://luma.com/ny1xopq3",
  },
  {
    title: "Build & Grill",
    start: "2026-11-21T11:00:00.000Z",
    venue: "Hacker Bloc, Warsaw",
    tag: "Build Day",
    summary: "Four hours of building and experimenting, then the grill comes on.",
    cover: "https://images.lumacdn.com/uploads/ed/83e281af-0ee2-4243-9054-30a7b3ebc646.jpg",
    lumaUrl: "https://luma.com/nswm3wzr",
  },
  {
    title: "Boski x START Warsaw Startup Visit",
    start: "2026-11-17T18:00:00.000Z",
    venue: "Boski office, Warsaw",
    tag: "Startup Visit",
    summary: "Inside one of Warsaw's most ambitious consumer AI startups.",
    cover: "https://images.lumacdn.com/uploads/d0/a7d9dc73-97de-42f8-861b-1cfdc6904daa.jpg",
    lumaUrl: "https://luma.com/0hni201w",
    membersOnly: true,
  },
  {
    title: "START Build Night at Hacker Bloc",
    start: "2026-11-12T17:00:00.000Z",
    venue: "Hacker Bloc, Warsaw",
    tag: "Build Night",
    summary: "Members meet Hacker Bloc and build together on their Sprint projects.",
    cover: "https://images.lumacdn.com/uploads/mh/f4bd663a-3285-4bff-a239-45eec8355818.jpg",
    lumaUrl: "https://luma.com/5xyxuoqh",
    membersOnly: true,
  },
  {
    title: "Workshop with Petter Made (EWOR, SumUp)",
    start: "2026-11-10T16:30:00.000Z",
    venue: null,
    tag: "Workshop",
    summary: "The EWOR partner and SumUp co-founder on picking the right problem and building fast.",
    cover: "https://images.lumacdn.com/uploads/cp/0c097b90-e2c8-4244-811e-3f8601c43627.png",
    lumaUrl: "https://luma.com/xwnwxw3n",
    membersOnly: true,
  },
  {
    title: "START Warsaw x Poland Tech Week Hackathon",
    start: "2026-10-30T17:00:00.000Z",
    venue: "Warsaw",
    tag: "Hackathon",
    summary: "Builders, founders, designers and engineers on real company challenges during Poland Tech Week.",
    cover: "https://images.lumacdn.com/uploads/qt/86a96b01-7324-4ed6-85b1-011e9bae9e3d.png",
    lumaUrl: "https://luma.com/n3yb17kl",
  },
  {
    title: "Warsaw Sales Battle",
    start: "2026-10-20T16:00:00.000Z",
    venue: "The Brunchery, Warsaw",
    tag: "Competition",
    summary: "Live sales challenges with feedback from the hiring teams at fonio, Viktor, Mimira and Pocket.",
    cover: "https://images.lumacdn.com/uploads/hg/2fac0692-59a8-44d3-9626-233f4dc68036.png",
    lumaUrl: "https://luma.com/wtjf39x6",
  },
  {
    title: "Meet START Warsaw",
    start: "2026-10-16T17:00:00.000Z",
    venue: "Chicas & Gorillas, Warsaw",
    tag: "Meetup",
    summary: "Our first open community meetup before recruitment closed.",
    cover: "https://images.lumacdn.com/uploads/21/ca0d099d-874d-4360-aba8-9290b4fc3115.png",
    lumaUrl: "https://luma.com/c2sinant",
  },
  {
    title: "VC Insights with Market One Capital",
    start: "2026-10-15T16:00:00.000Z",
    venue: "Market One Capital, Warsaw",
    tag: "VC Talk",
    summary: "Raw, honest insights into early-stage venture capital, then networking over pizza and drinks.",
    cover: "https://images.lumacdn.com/uploads/8g/84ff2d1c-1790-49bf-a4af-7f701efe2688.jpg",
    lumaUrl: "https://luma.com/8fd5xrdr",
  },
  {
    title: "OpenAI x START Warsaw Hackathon",
    start: "2026-07-11T06:00:00.000Z",
    venue: "Solidgate, Warsaw",
    tag: "Hackathon",
    summary: "The second OpenAI hackathon in Poland: 100+ builders and seven hours to ship with OpenAI's tools.",
    cover: "https://images.lumacdn.com/uploads/zp/0937fd08-d809-4271-a0f7-5fb4d695573e.jpg",
    lumaUrl: "https://luma.com/2awu6fuu",
  },
  {
    title: "START Warsaw Demo Day: Batch Alpha",
    start: "2026-05-30T10:00:00.000Z",
    venue: "PKO Bank Polski, Warsaw",
    tag: "Demo Day",
    summary: "Our first cohort presents the startups built in the inaugural three-week Sprint.",
    cover: "https://images.lumacdn.com/uploads/jb/edde21b5-ede0-47c2-ba9d-5c3cd73b8331.jpg",
    lumaUrl: "https://luma.com/na2nxob0",
  },
  {
    title: "After Hours: No Slides, No Decks, Just People",
    start: "2026-04-16T17:00:00.000Z",
    venue: "Alternatywa, Warsaw",
    tag: "Networking",
    summary: "An informal evening for students who build, or want to.",
    cover: "https://images.lumacdn.com/event-covers/o0/3fdca25f-3b62-44a4-8dbc-8345bbbba11e.jpg",
    lumaUrl: "https://luma.com/nj4ycht7",
  },
];

const fmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Europe/Warsaw" });
export const formatEventDate = (iso: string) => fmt.format(new Date(iso));

export function splitEvents(now = new Date()) {
  const sorted = [...events].sort((a, b) => +new Date(b.start) - +new Date(a.start));
  return {
    upcoming: sorted.filter((e) => new Date(e.start) >= now).reverse(),
    past: sorted.filter((e) => new Date(e.start) < now),
  };
}
