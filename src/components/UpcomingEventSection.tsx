import EventsCarousel from "@/components/EventsCarousel";
import { splitEvents } from "@/data/events";

export default function UpcomingEventSection() {
  const { upcoming, past } = splitEvents();
  return (
    <section className="section overflow-hidden bg-navy">
      <div className="container-site">
        <EventsCarousel events={[...upcoming, ...past]} upcomingCount={upcoming.length} />
      </div>
    </section>
  );
}
