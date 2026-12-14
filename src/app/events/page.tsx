import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import SectionHeader from "@/components/ui/SectionHeader";
import PageHero from "@/components/ui/PageHero";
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
      <main>

      <PageHero
        eyebrow="Events"
        title="Where the community meets"
        lead="Hackathons, demo days, startup visits and late build nights. Every public event goes up on our Luma calendar first."
        actions={
          <a href={LUMA_CALENDAR} target="_blank" rel="noopener noreferrer" className="btn btn-light">
            Follow on Luma
            <ArrowUpRight size={14} weight="bold" />
          </a>
        }
      />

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
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/80">{event.tag}</span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
                    {formatEventDate(event.start)}
                  </span>
                </div>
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

    </div>
  );
}
