import Image from "next/image";
import summit from "../../public/assets/images/start-summit.jpg";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

const stats = [
  { value: "39", label: "Active members" },
  { value: "2", label: "Batches so far" },
  { value: "30", suffix: "+", label: "Events per year" },
  { value: "2026", label: "Founded" },
];

const unis = [
  { src: "/assets/unis/sgh.png", alt: "SGH Warsaw School of Economics", w: 120 },
  { src: "/assets/unis/pw.png", alt: "Warsaw University of Technology", w: 120 },
  { src: "/assets/unis/kozminski-white.png", alt: "Kozminski University", w: 70 },
  { src: "/assets/unis/pjatk-mono.svg", alt: "Polish-Japanese Academy of Information Technology", w: 48 },
];

export default function CommunitySection() {
  return (
    <section className="section bg-navy-dark">
      <div className="container-site grid gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Story */}
        <div>
          <p className="eyebrow mb-4">Who we are</p>
          <h2 className="h-section mb-8">
            Driven by <span className="text-heat">passion.</span>
            <br />
            Built by students.
          </h2>
          <p className="body-copy mb-4">
            With 39 active members across two batches, START Warsaw is one of Poland&apos;s leading
            student-run entrepreneurship initiatives. Our mission is to build{" "}
            <strong className="font-bold text-white">a community of students who dare to build, innovate, and lead.</strong>
          </p>
          <p className="body-copy mb-10">
            Members host pitch nights and founder talks, work with industry partners and investors,
            and run hands-on programs that bridge academia and entrepreneurship.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/about-us" className="btn btn-primary">
              How we work
              <ArrowRight size={14} weight="bold" />
            </Link>
            <Link href="/people" className="btn btn-ghost">
              Meet the members
            </Link>
          </div>
        </div>

        {/* Proof */}
        <div className="flex flex-col gap-10">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
            <Image
              src={summit}
              placeholder="blur"
              alt="START Warsaw members at the START Summit"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <dl className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">{s.label}</dt>
                <dd className="text-[clamp(32px,3.4vw,48px)] font-black leading-none text-white">
                  {s.value}
                  {s.suffix && <span className="text-heat">{s.suffix}</span>}
                </dd>
              </div>
            ))}
          </dl>

          <div className="border-t border-white/10 pt-8">
            <p className="eyebrow mb-6">Our members study at</p>
            <ul className="grid grid-cols-2 items-center gap-x-8 gap-y-6 sm:grid-cols-4">
              {unis.map((u) => (
                <li key={u.src} className="flex h-12 items-center justify-center sm:justify-start">
                  <Image
                    src={u.src}
                    alt={u.alt}
                    width={u.w}
                    height={48}
                    unoptimized={u.src.endsWith(".svg")}
                    className="max-h-10 w-auto object-contain opacity-70 brightness-0 invert"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
