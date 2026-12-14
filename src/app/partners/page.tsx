import Image from "next/image";
import PageHero, { WIDE_IMAGE_SIZES } from "@/components/ui/PageHero";
import warsaw from "../../../public/assets/images/warsaw-day.jpg";
import type { Metadata } from "next";
import SectionHeader from "@/components/ui/SectionHeader";
import {
  GraduationCap,
  Megaphone,
  ChartLineUp,
  HandshakeIcon,
  ArrowUpRight,
  CalendarCheck,
  Users,
  ChalkboardTeacher,
  Buildings,
  LinkedinLogo,
} from "@phosphor-icons/react/dist/ssr";
import FaqAccordion from "@/components/FaqAccordion";
import LogoMarquee from "@/components/LogoMarquee";

export const metadata: Metadata = {
  title: "Partners – START Warsaw",
  description: "Partner with START Warsaw: events, talent, workshops and visibility with Warsaw's student founders.",
};

const whyPillars = [
  {
    Icon: GraduationCap,
    title: "Academic Excellence",
    description:
      "Direct access to Warsaw's top universities. Our network spans WUT, University of Warsaw, SGH and more, connecting your organization with outstanding talent across engineering, business, and applied sciences.",
  },
  {
    Icon: Megaphone,
    title: "Thought Leadership",
    description:
      "Share your expertise through workshops, talks, panels, and hands-on formats. START Warsaw gives your team a credible stage in front of ambitious students, builders, and future founders.",
  },
  {
    Icon: ChartLineUp,
    title: "Branding",
    description:
      "Build sustained visibility across our flagship events, communication channels, and partner activations. We help your brand show up in a context that feels relevant and high-signal.",
  },
  {
    Icon: HandshakeIcon,
    title: "Partner Network",
    description:
      "Become part of a strong Warsaw ecosystem of partners, founders, and student operators. The value goes beyond single events and creates long-term relationships across the network.",
  },
];

const collaborationOptions = [
  {
    Icon: CalendarCheck,
    num: "01",
    title: "Event Sponsorship",
    description:
      "Sponsor flagship formats such as hackathons, demo days and founder nights, and get in front of hundreds of ambitious students.",
  },
  {
    Icon: Users,
    num: "02",
    title: "Recruit Top Talent",
    description:
      "Get direct access to our highly motivated members through personal engagement and exclusive hiring opportunities.",
  },
  {
    Icon: ChalkboardTeacher,
    num: "03",
    title: "Host Workshops",
    description:
      "Share your expertise by hosting workshops, masterclasses, or talks on topics relevant to your industry and our founders.",
  },
  {
    Icon: Buildings,
    num: "04",
    title: "Company Visits",
    description:
      "Invite our members to your offices for tours, info sessions, and networking to build relationships with potential future employees and partners.",
  },
];

const faqs = [
  {
    q: "How long is the timeline to collaboration?",
    a: "We can move fast and sometimes launch within days. Please check our event calendar first. If you want to join a specific event, contact us as early as possible so we can plan it with you.",
  },
  {
    q: "How can we recruit START Warsaw members?",
    a: "Partners get exclusive access to our talent pool through dedicated recruiting events, access to consenting community members and event attendees, and priority placement on our job board. You can also host office tours and info sessions.",
  },
  {
    q: "What events can partners sponsor?",
    a: "Partners can sponsor flagship formats like hackathons, START Sprint, demo days, workshops and networking nights. Reach out and we'll find or build the right format together.",
  },
  {
    q: "What is the partnership duration?",
    a: "Depending on your goals, partnerships can be event-specific or long-term, for example one semester or a full year.",
  },
  {
    q: "How do we get started?",
    a: "Send us a message anytime. We'll quickly set up a short intro call to understand your goals and propose the best next steps.",
  },
];

const proof = [
  { value: "2,600+", label: "START network members and alumni" },
  { value: "23", label: "Cities in the network" },
  { value: "30+", label: "Events per year in Warsaw" },
  { value: "39", label: "Active members in Warsaw" },
];

const CONTACT = "mailto:board@startwarsaw.org";
const LINKEDIN = "https://www.linkedin.com/in/yauhenifutryn/";

export default function PartnersPage() {
  return (
    <main className="bg-navy">
      <PageHero
        eyebrow="Partnerships"
        title="Partner with START Warsaw"
        lead="Work with Warsaw's leading student entrepreneurship community and meet the founders, engineers and operators of the next generation."
        actions={
          <>
            <a href={CONTACT} className="btn btn-primary">
              Get in touch
              <ArrowUpRight size={14} weight="bold" />
            </a>
            <a href="#formats" className="btn btn-ghost">
              See formats
            </a>
          </>
        }
        media={
          <Image
            src={warsaw}
            placeholder="blur"
            alt="Warsaw city centre skyline by day"
            fill
            priority
            className="object-cover object-[60%_50%]"
            sizes={WIDE_IMAGE_SIZES}
          />
        }
      >
        <dl className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {proof.map((item) => (
            <div key={item.label} className="card flex flex-col-reverse gap-2 p-5 sm:p-6">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60">{item.label}</dt>
              <dd className="text-[32px] font-black leading-none text-white sm:text-[40px]">{item.value}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      {/* Logos: a compact band, not a full section */}
      <section className="border-t border-white/5 bg-navy-dark py-10 sm:py-14">
        <p className="eyebrow container-site mb-6 sm:mb-8">Backed by</p>
        <LogoMarquee />
      </section>

      {/* Why partner */}
      <section className="section">
        <div className="container-site">
          <SectionHeader
            eyebrow="Why START"
            title={<>Why partner<br />with us</>}
            lead="A practical partnership model built around academic excellence, thought leadership, branding and strong network effects in Warsaw."
          />
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {whyPillars.map((pillar) => (
              <div key={pillar.title} className="card flex flex-col gap-4 p-6 sm:p-7">
                <span className="icon-tile">
                  <pillar.Icon size={24} weight="duotone" />
                </span>
                <h3 className="h-card">{pillar.title}</h3>
                <p className="body-copy">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formats */}
      <section id="formats" className="section scroll-mt-20 bg-navy-dark">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeader
              className="mb-0! sm:mb-0!"
              eyebrow="Collaboration"
              title={<>What partners<br />can do with us</>}
              lead="Several ways to engage with our community, from one evening to a full year."
            />
          </div>
          <ol className="divide-y divide-white/10 border-y border-white/10">
            {collaborationOptions.map((opt) => (
              <li key={opt.title} className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 py-7 sm:gap-x-8 sm:py-9">
                <span className="icon-tile row-span-2">
                  <opt.Icon size={24} weight="duotone" />
                </span>
                <h3 className="h-card flex items-baseline gap-3">
                  <span className="text-[13px] font-bold tracking-[0.2em] text-heat">{opt.num}</span>
                  {opt.title}
                </h3>
                <p className="body-copy max-w-xl">{opt.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ with the contact pinned beside it */}
      <section className="section">
        <div className="container-site grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div>
            <SectionHeader eyebrow="FAQ" title={<>Frequently asked<br />questions</>} />
            <FaqAccordion faqs={faqs} />
          </div>
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="card p-7 sm:p-8">
              <p className="eyebrow mb-5">Get in touch</p>
              <div className="mb-6 flex items-center gap-4">
                <div className="relative size-16 shrink-0 overflow-hidden rounded-full">
                  <Image
                    src="/assets/members/batch_alpha/yauheni_futryn.jpg"
                    alt=""
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
                <div>
                  <a
                    href={LINKEDIN}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[17px] font-bold text-white underline-offset-4 transition-colors hover:text-pink hover:underline"
                  >
                    Yauheni Futryn
                    <LinkedinLogo size={16} weight="fill" aria-hidden />
                    <span className="sr-only">(LinkedIn, opens in a new tab)</span>
                  </a>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60">
                    Head of Partnerships
                  </p>
                </div>
              </div>
              <p className="body-copy mb-7">
                Tell us what you want to achieve and we&apos;ll propose the right format, from a single
                workshop to a semester-long partnership.
              </p>
              {/* Desktop only: on a phone you are already holding the device you would scan with */}
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="group mb-7 hidden items-center gap-5 rounded-xl border border-white/10 p-3 transition-colors hover:border-white/25 lg:flex"
              >
                <Image
                  src="/assets/qr-linkedin-yauheni.svg"
                  alt="QR code linking to Yauheni Futryn on LinkedIn"
                  width={96}
                  height={96}
                  unoptimized
                  className="size-24 shrink-0 rounded-lg"
                />
                <span className="text-[13px] font-semibold leading-snug text-white/70 group-hover:text-white">
                  Scan to connect on LinkedIn
                </span>
              </a>
              <a href={CONTACT} className="btn btn-primary w-full">
                Email us
                <ArrowUpRight size={14} weight="bold" />
              </a>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
