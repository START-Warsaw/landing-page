// 23 chapters per startglobal.org (homepage) and the START Warsaw board. The chapters page lists 22;
// Innsbruck appears only in the homepage network strip. Checked 2026-12-14.
const cities = [
  "St. Gallen", "Berlin", "Barcelona", "Bogotá", "Hamburg", "Helsinki", "Innsbruck",
  "Lausanne", "Lima", "Lisbon", "London", "Maastricht", "Mexico City",
  "Milan", "Munich", "Nuremberg", "Paris", "Quito", "São Paulo",
  "Stuttgart", "Vaduz", "Vienna", "Warsaw",
];

const networkStats = [
  { value: String(cities.length), label: "Cities" },
  { value: "17", label: "Countries" },
  { value: "2,600+", label: "Members and alumni" },
];

function CityList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} aria-label={hidden ? undefined : "START chapters"}>
      {cities.map((city) => (
        <li
          key={city}
          className={`text-right text-[clamp(36px,4.5vw,68px)] font-black uppercase leading-tight tracking-tight ${
            city === "Warsaw" ? "text-heat" : "text-white/20"
          }`}
        >
          {city}
        </li>
      ))}
    </ul>
  );
}

export default function NetworkSection() {
  return (
    <section className="section overflow-hidden bg-navy-dark">
      <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-24">
        <div>
          <p className="eyebrow mb-4">Global community</p>
          <h2 className="h-section mb-8">
            Part of the<br />START network
          </h2>
          <p className="body-copy mb-10 max-w-xl">
            START Warsaw is one chapter of the START network. Members share founders, mentors and
            opportunities across Europe and Latin America, and every chapter learns from the others.
          </p>
          <dl className="flex gap-10 sm:gap-14">
            {networkStats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">{s.label}</dt>
                <dd className="text-[clamp(32px,3.5vw,52px)] font-black leading-none text-white">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          className="relative h-[300px] overflow-hidden sm:h-[360px]"
          style={{
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
            maskImage: "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
          }}
        >
          <div className="marquee-vertical-down">
            <CityList />
            <CityList hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
