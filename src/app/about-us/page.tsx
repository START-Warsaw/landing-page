import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InternalEventsSection from "@/components/InternalEventsSection";
import DepartmentsSection from "@/components/DepartmentsSection";
import SectionHeader from "@/components/ui/SectionHeader";
import PersonCard from "@/components/ui/PersonCard";
import { board } from "@/data/board";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us – START Warsaw",
  description:
    "Learn about START Warsaw: our mission, vision, board, and how membership works.",
};

const journey = [
  { step: "01", title: "Application", intro: "Your entry into START Warsaw.", bullets: ["Apply in spring or autumn", "Stage 1: Written application", "Stage 2: One interview, 30 min"] },
  { step: "02", title: "Onboarding Sprint", intro: "Your first month. Get to know ambitious people and build something real together.",
    bullets: ["Develop your own idea from concept to MVP", "Get to know key players in Warsaw's startup scene", "Spend an unforgettable weekend with the community"] },
  { step: "03", title: "Pick Department", intro: "Develop yourself and shape START Warsaw. What happens here depends on what you do.",
    bullets: ["Choose one of our departments", "Work on real projects with visible impact", "Learn startup skills in practice", "Initiate new formats"] },
  { step: "04", title: "Active Member", intro: "Enjoy the benefits of START and expand your network with exclusive opportunities.",
    bullets: ["Active for at least 2 semesters", "1 semester break allowed (e.g. Erasmus)", "Join events, speaker nights, and workshops", "Become part of the 4,000+ member START network", "Find co-founders within the community"] },
  { step: "05", title: "Alumni", intro: "Stay part of the network for life and give back to the next generation.",
    bullets: ["Mentor incoming members", "Access the global START alumni network", "Stay connected to Warsaw's startup scene"] },
];

const pillars = [
  {
    label: "Mission",
    title: "Empowering founders of tomorrow.",
    text: "A self-driven community where learning happens by doing, and every member gets what they need to build things that truly matter.",
  },
  {
    label: "Vision",
    title: "Being the launchpad for innovation.",
    text: "We envision START Warsaw as the place for ambitious students in Warsaw, where ideas turn into real innovations that shape the future.",
  },
];

export default function AboutUsPage() {
  return (
    <>
      <Navbar />
      <div className="h-[68px]" />
      <main className="bg-navy text-white">

        {/* Hero */}
        <section className="overflow-hidden pt-14 sm:pt-20">
          <div className="container-site grid items-end gap-10 lg:grid-cols-2 lg:gap-20">
            <div className="pb-4 lg:pb-20">
              <p className="eyebrow mb-5">Who we are</p>
              <h1 className="h-page mb-6 sm:mb-8">
                A community<br />built on<br />ambition.
              </h1>
              <p className="lead mb-8 max-w-xl">
                A student-led community at the heart of Warsaw&apos;s startup scene, turning bold ideas into real ventures since 2026.
              </p>
              <div>
                <div className="text-[clamp(44px,5vw,72px)] font-black leading-none text-white">
                  39
                </div>
                <div className="eyebrow mt-2">Members</div>
              </div>
            </div>
            <div className="relative h-[300px] overflow-hidden rounded-2xl sm:h-[440px] lg:h-[640px] lg:rounded-b-none">
              <Image
                src="/assets/images/kickoff-ws2627.jpg"
                alt="START Warsaw members at the winter semester kickoff"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </div>
        </section>

        {/* Mission and vision */}
        <section className="section bg-navy-dark">
          <div className="container-site grid gap-3 sm:gap-4 md:grid-cols-2">
            {pillars.map((p) => (
              <div key={p.label} className="card p-7 sm:p-12 lg:p-14">
                <p className="eyebrow mb-5">{p.label}</p>
                <h2 className="mb-5 break-words text-[clamp(28px,3.6vw,52px)] font-black uppercase leading-[0.95] tracking-tight text-white">
                  {p.title}
                </h2>
                <p className="body-copy">{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Board */}
        <section className="section">
          <div className="container-site">
            <SectionHeader eyebrow="Leadership" title="Founders and board" />
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 xl:grid-cols-7">
              {board.map((m) => (
                <PersonCard
                  key={m.name}
                  name={m.name}
                  role={m.role}
                  photo={m.photo}
                  linkedin={m.linkedin}
                  sizes="(max-width: 768px) 50vw, (max-width: 1280px) 25vw, 15vw"
                />
              ))}
            </div>
          </div>
        </section>

        {/* Member journey */}
        <section className="section bg-navy-dark">
          <div className="container-site">
            <SectionHeader
              eyebrow="Your path"
              title="Member journey"
              lead="The five milestones of your time at START Warsaw."
            />
            <ol className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-5">
              {journey.map((item) => (
                <li key={item.step} className="card flex flex-col gap-4 p-6 sm:p-7">
                  <span className="text-[44px] font-black leading-none text-heat">{item.step}</span>
                  <h3 className="text-[16px] font-black uppercase leading-snug tracking-tight text-white">{item.title}</h3>
                  <p className="text-[14px] leading-relaxed text-white/70">{item.intro}</p>
                  <ul className="space-y-2.5 border-t border-white/10 pt-4">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-white/65">
                        <span aria-hidden className="mt-[7px] size-1.5 shrink-0 rounded-full bg-heat" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <DepartmentsSection />

        <InternalEventsSection />
      </main>
      <Footer />
    </>
  );
}
