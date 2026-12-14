import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/ui/SectionHeader";
import EventsCarousel from "@/components/EventsCarousel";
import { formatEventDate, splitEvents } from "@/data/events";

export const metadata = {
  title: "Events – START Warsaw",
  description: "Hackathons, demo days, startup visits and build nights by START Warsaw.",
};

const LUMA_CALENDAR = "https://luma.com/startwarsaw";

export default function EventsPage() {
  const { upcoming, past } = splitEvents();

  return (
    <div className="bg-navy">
      <Navbar />
      <div className="h-[68px]" />
      <main>

      {/* Hero */}
      <section className="pb-12 pt-14 sm:pb-16 sm:pt-20">
        <div className="container-site grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow mb-5">Events</p>
            <h1 className="h-page">
              Where the<br />community meets
            </h1>
          </div>
          <div>
            <p className="lead mb-8 max-w-md">
              Hackathons, demo days, startup visits and late build nights. Every public event goes up
              on our Luma calendar first.
            </p>
            <a href={LUMA_CALENDAR} target="_blank" rel="noopener noreferrer" className="btn btn-light">
              Follow on Luma
              <ArrowUpRight size={14} weight="bold" />
            </a>
          </div>
        </div>
      </section>

      {/* Upcoming */}
      {upcoming.length > 0 && (
        <section className="section overflow-hidden">
          <div className="container-site">
            <EventsCarousel events={upcoming} upcomingCount={upcoming.length} />
          </div>
        </section>
      )}

      {/* Past */}
      <section className="section bg-navy-dark">
        <div className="container-site">
          <SectionHeader eyebrow="Archive" title="Past events" />

          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
            {past.map((event) => (
              <a
                key={event.lumaUrl}
                href={event.lumaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-navy-dark">
                  <Image
                    src={event.cover}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 340px"
                                      />
                  <span className="absolute left-3 top-3 rounded-full bg-navy/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                    {event.tag}
                  </span>
                </div>
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
                  {formatEventDate(event.start)}
                </p>
                <h3 className="mt-1.5 text-[15px] sm:text-[17px] font-bold leading-snug text-white">
                  {event.title}
                </h3>
                <p className="mt-1.5 hidden text-[14px] leading-relaxed text-white/65 sm:block">
                  {event.summary}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      </main>

      <Footer />
    </div>
  );
}
