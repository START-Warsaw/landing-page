import Image from "next/image";
import type { Metadata } from "next";
import SectionHeader from "@/components/ui/SectionHeader";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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

export default function PartnersPage() {
  return (
    <>
      <Navbar />
      <div className="h-[68px]" />

      <main className="bg-navy">
        {/* Hero */}
        <section className="relative overflow-hidden py-20 sm:py-28">
          <Image
            src="/assets/images/warsaw_skyline.png"
            alt=""
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/50" />
          <div className="container-site relative z-10">
            <p className="eyebrow mb-5">Partnerships</p>
            <h1 className="h-page mb-6 max-w-4xl sm:mb-8">Partner with<br />START Warsaw</h1>
            <p className="lead mb-10 max-w-2xl">
              Work with Warsaw&apos;s leading student entrepreneurship community and meet the founders,
              engineers and operators of the next generation.
            </p>
            <a href="mailto:board@startwarsaw.org" className="btn btn-primary">
              Get in touch
              <ArrowUpRight size={14} weight="bold" />
            </a>
          </div>
        </section>

        {/* Logos */}
        <section className="section bg-navy-dark">
          <div className="container-site">
            <SectionHeader eyebrow="Selected partners" title={<>Organisations<br />that back us</>} />
          </div>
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
            <div className="grid gap-3 sm:gap-4 md:grid-cols-2">
              {whyPillars.map((pillar) => (
                <div key={pillar.title} className="card flex flex-col gap-5 p-7 sm:p-10">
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

        {/* Collaboration options */}
        <section className="section bg-navy-dark">
          <div className="container-site">
            <SectionHeader
              eyebrow="Collaboration"
              title={<>What partners<br />can do with us</>}
              lead="Several ways to engage with our community, from one evening to a full year."
            />
            <div className="grid gap-3 sm:gap-4 md:grid-cols-2">
              {collaborationOptions.map((opt) => (
                <div key={opt.title} className="card flex flex-col gap-5 p-7 sm:p-10">
                  <div className="flex items-start justify-between">
                    <span className="icon-tile">
                      <opt.Icon size={24} weight="duotone" />
                    </span>
                    <span className="text-[13px] font-bold tracking-[0.2em] text-white/40">{opt.num}</span>
                  </div>
                  <h3 className="h-card">{opt.title}</h3>
                  <p className="body-copy">{opt.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="section">
          <div className="container-site">
            <div className="card grid items-center gap-8 p-7 sm:p-12 lg:grid-cols-[1.3fr_1fr] lg:p-14">
              <div>
                <p className="eyebrow mb-4">Get in touch</p>
                <h2 className="h-section mb-5">Let&apos;s build<br />something together</h2>
                <p className="body-copy max-w-lg">
                  Tell us what you want to achieve and we&apos;ll propose the right format, from a single
                  workshop to a semester-long partnership.
                </p>
              </div>
              <div className="flex items-center gap-5 lg:justify-end">
                <div className="relative size-20 shrink-0 overflow-hidden rounded-full sm:size-24">
                  <Image
                    src="/assets/members/batch_alpha/yauheni_futryn.jpg"
                    alt="Yauheni Futryn"
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </div>
                <div>
                  <p className="text-[18px] font-bold text-white">Yauheni Futryn</p>
                  <p className="mb-4 mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60">
                    Head of Partnerships
                  </p>
                  <a href="mailto:board@startwarsaw.org" className="btn btn-primary">
                    Email us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section bg-navy-dark">
          <div className="container-site">
            <SectionHeader eyebrow="FAQ" title={<>Frequently asked<br />questions</>} />
            <FaqAccordion faqs={faqs} />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
