import LogoMarquee from "@/components/LogoMarquee";

export default function PartnersSection() {
  return (
    <section className="border-t border-white/5 bg-navy py-10 sm:py-14">
      <p className="eyebrow mb-6 text-center sm:mb-8">
        Supported by
      </p>
      <LogoMarquee />
    </section>
  );
}
