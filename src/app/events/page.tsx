import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EventsCarousel from "@/components/EventsCarousel";
import { formatEventDate, splitEvents } from "@/data/events";

export const metadata = { title: "Events – START Warsaw" };

const LUMA_CALENDAR = "https://luma.com/startwarsaw";

export default function EventsPage() {
  const { upcoming, past } = splitEvents();

  return (
    <div className="bg-navy min-h-screen">
      <Navbar />
      <div className="h-[68px]" />

      {/* Hero */}
      <section className="border-b border-white/5 pt-16 pb-12 sm:pt-24 sm:pb-16">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h1 className="text-[clamp(44px,7vw,96px)] font-black text-white uppercase leading-[0.95] tracking-tight">
            Where the<br />community meets
          </h1>
          <div>
            <p className="text-white/65 text-[16px] leading-relaxed max-w-md mb-6">
              Hackathons, demo days, startup visits and late build nights. Every public
              event goes up on our Luma calendar first.
            </p>
            <a
              href={LUMA_CALENDAR}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-navy px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.18em] hover:bg-white/90 transition-colors rounded-xl"
            >
              Follow on Luma <ArrowUpRight size={14} weight="bold" />
            </a>
          </div>
        </div>
      </section>

      {/* Upcoming */}
      {upcoming.length > 0 && (
        <section className="overflow-hidden py-14 sm:py-20 border-b border-white/5">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <EventsCarousel events={upcoming} upcomingCount={upcoming.length} />
          </div>
        </section>
      )}

      {/* Past */}
      <section className="py-14 sm:py-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <h2 className="text-[clamp(30px,4vw,52px)] font-black text-white uppercase leading-none tracking-tight mb-8 sm:mb-10">
            Past events
          </h2>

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
                    unoptimized={event.cover.endsWith(".gif")}
                  />
                  <span className="absolute left-3 top-3 rounded-md bg-navy/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                    {event.tag}
                  </span>
                </div>
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">
                  {formatEventDate(event.start)}
                </p>
                <h3 className="mt-1.5 text-[15px] sm:text-[17px] font-bold leading-snug text-white">
                  {event.title}
                </h3>
                <p className="mt-1.5 hidden text-[13px] leading-relaxed text-white/55 sm:block">
                  {event.summary}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>


      <Footer />
    </div>
  );
}
