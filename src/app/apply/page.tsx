import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WaitlistForm from "@/components/WaitlistForm";
import FaqAccordion from "@/components/FaqAccordion";
import SectionHeader from "@/components/ui/SectionHeader";
import {
  PencilLine,
  PhoneCall,
  RocketLaunch,
  Users,
  Lightbulb,
  Globe,
  Trophy,
} from "@phosphor-icons/react/dist/ssr";

export const metadata = {
  title: "Apply – START Warsaw",
  description: "How to join START Warsaw, what members get, and the waitlist for the next batch.",
};

const process = [
  {
    step: "01",
    Icon: PencilLine,
    title: "Written Application",
    description:
      "Fill out our application form. Tell us who you are, what drives you, and what you want to build. No CV needed: we care about mindset, not grades.",
  },
  {
    step: "02",
    Icon: PhoneCall,
    title: "Interview",
    description:
      "A 30-minute conversation with our team. We want to get to know you: your ideas, your ambitions and how you think. Casual but real.",
  },
  {
    step: "03",
    Icon: RocketLaunch,
    title: "Onboarding Sprint",
    description:
      "Welcome to START Warsaw. Your first month is an intensive sprint: build something real, meet your cohort, and find your place in the community.",
  },
];

const benefits = [
  {
    Icon: Users,
    title: "Tight-Knit Community",
    description: "Join a small, high-quality cohort of builders, thinkers, and founders who push each other forward.",
  },
  {
    Icon: Lightbulb,
    title: "Real Projects",
    description: "Work on things that matter. Every department runs live projects with visible impact. No busy work.",
  },
  {
    Icon: Globe,
    title: "Global Network",
    description: "Connect with the wider START network across 17 countries: 600+ active members and 2,000+ alumni.",
  },
  {
    Icon: Trophy,
    title: "Exclusive Access",
    description: "VIP entry to events, investor introductions, partner perks, and opportunities you won't find elsewhere.",
  },
];

const faqs = [
  {
    q: "Who can apply?",
    a: "Any student currently enrolled at a Warsaw university, regardless of faculty, year, or background. We value curiosity and drive over grades or pedigree.",
  },
  {
    q: "How competitive is the process?",
    a: "We accept a small cohort each semester to keep the community tight and high-quality. We're not looking for a type; we're looking for people who genuinely want to build.",
  },
  {
    q: "How much time does it require?",
    a: "Expect around 4–6 hours per week. Enough to be meaningfully involved, not enough to crowd out your studies or other commitments.",
  },
  {
    q: "Can I apply if I don't have a startup idea?",
    a: "Absolutely. Most members join without one. What matters is that you're curious, collaborative, and ready to contribute.",
  },
  {
    q: "When is the next application window?",
    a: "Applications for the winter 2026 cohort are now closed. The next window for the summer semester opens in early 2027. Join the waitlist on this page and we'll notify you the moment they open.",
  },
];

export default function ApplyPage() {
  return (
    <>
      <Navbar />
      <div className="h-[68px]" />
      <main className="bg-navy">
        {/* Hero */}
        <section className="relative flex min-h-[78svh] items-center overflow-hidden">
          <Image
            src="/assets/images/kickoff-ws2627.jpg"
            alt=""
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/45" />
          <div className="container-site relative z-10 py-20 sm:py-28">
            <p className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85 backdrop-blur-sm">
              <span aria-hidden className="size-2 rounded-full bg-heat" />
              Applications closed. Next batch opens in 2027
            </p>
            <h1 className="h-page mb-6 max-w-4xl sm:mb-8">
              Join bold.<br />Stay ahead.
            </h1>
            <p className="lead mb-10 max-w-xl">
              START Warsaw is selective, ambitious, and built for people who want to build things that
              matter. Leave your email and we&apos;ll tell you when the next batch opens.
            </p>
            <WaitlistForm />
          </div>
        </section>

        {/* Process */}
        <section className="section bg-navy-dark">
          <div className="container-site">
            <SectionHeader eyebrow="The process" title="How to join" />
            <ol className="grid gap-3 sm:gap-4 md:grid-cols-3">
              {process.map((step) => (
                <li key={step.step} className="card flex flex-col gap-5 p-7 sm:p-10">
                  <div className="flex items-start justify-between">
                    <span className="icon-tile">
                      <step.Icon size={24} weight="duotone" />
                    </span>
                    <span className="text-[44px] font-black leading-none text-heat">{step.step}</span>
                  </div>
                  <h3 className="h-card">{step.title}</h3>
                  <p className="body-copy">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Benefits */}
        <section className="section">
          <div className="container-site">
            <SectionHeader eyebrow="Membership" title="What you get" />
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
              {benefits.map((b) => (
                <div key={b.title} className="card flex flex-col gap-5 p-7 sm:p-8">
                  <span className="icon-tile">
                    <b.Icon size={24} weight="duotone" />
                  </span>
                  <h3 className="h-card">{b.title}</h3>
                  <p className="body-copy">{b.description}</p>
                </div>
              ))}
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

        {/* Waitlist, repeated at the end of a long page */}
        <section className="section">
          <div className="container-site">
            <div className="card flex flex-col gap-8 p-7 sm:p-12 lg:flex-row lg:items-center lg:justify-between lg:p-14">
              <div>
                <p className="eyebrow mb-4">Next batch</p>
                <h2 className="h-section mb-4">Be first to know</h2>
                <p className="body-copy max-w-md">
                  One email when applications open. Nothing else.
                </p>
              </div>
              <div className="w-full lg:max-w-md">
                <WaitlistForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
