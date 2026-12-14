import LogoMarquee from "@/components/LogoMarquee";

export default function PartnersSection() {
  return (
    <section className="border-t border-white/5 bg-navy py-10 sm:py-14">
      <p className="mb-6 text-center text-[11px] font-semibold uppercase tracking-[0.25em] text-white/45 sm:mb-8">
        Supported by
      </p>
      <LogoMarquee />
    </section>
  );
}
