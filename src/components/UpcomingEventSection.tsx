import EventsCarousel from "@/components/EventsCarousel";
import { splitEvents } from "@/data/events";

export default function UpcomingEventSection() {
  const { upcoming, past } = splitEvents();
  return (
    <section className="overflow-hidden border-t border-white/5 bg-navy py-16 sm:py-20">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <EventsCarousel events={[...upcoming, ...past]} upcomingCount={upcoming.length} />
      </div>
    </section>
  );
}
