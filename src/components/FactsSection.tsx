const facts = [
  { value: "€3B", suffix: "+", label: "Raised by network alumni" },
  { value: "23", suffix: "", label: "Cities worldwide" },
  { value: "17", suffix: "", label: "Countries" },
  { value: "2,600", suffix: "+", label: "Members and alumni" },
];

export default function FactsSection() {
  return (
    <section className="border-t border-white/5 bg-navy py-14 sm:py-20">
      <div className="container-site">
        <p className="eyebrow mb-8 text-center sm:mb-10">The START network in numbers</p>
        <dl className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="card flex flex-col-reverse items-center justify-end px-4 py-8 text-center sm:px-8 sm:py-12">
              <dt className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">{f.label}</dt>
              <dd className="text-[clamp(40px,5vw,72px)] font-black leading-none tracking-tight text-white">
                {f.value}
                {f.suffix && <span className="text-heat">{f.suffix}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
