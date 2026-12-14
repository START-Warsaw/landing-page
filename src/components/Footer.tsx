import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import gradient from "../../public/assets/images/footer-gradient.jpg";

type FooterLink = { label: string; href: string; external?: boolean };

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "About us", href: "/about-us" },
      { label: "People", href: "/people" },
      { label: "Events", href: "/events" },
      { label: "Partners", href: "/partners" },
    ],
  },
  {
    title: "Get involved",
    links: [
      { label: "Apply", href: "/apply" },
      { label: "Partner with us", href: "/partners" },
    ],
  },
  {
    title: "Follow",
    links: [
      { label: "Luma", href: "https://luma.com/startwarsaw", external: true },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/startwarsaw", external: true },
      { label: "Instagram", href: "https://www.instagram.com/startwarsaw", external: true },
      { label: "Facebook", href: "https://www.facebook.com/startwarsaw", external: true },
    ],
  },
];

const linkClass =
  "group inline-flex items-center gap-1 py-1 text-[15px] text-white/70 transition-colors hover:text-white sm:text-[14px]";

export default function Footer() {
  return (
    <footer className="bg-navy-dark">
      <div className="mx-auto max-w-[1400px] px-4 pt-4 sm:px-6 sm:pt-8 lg:px-10">
        {/* Closing call to action on the approved START brand gradient */}
        <div className="relative isolate overflow-hidden rounded-2xl">
          <Image
            src={gradient}
            alt=""
            fill
            sizes="(min-width: 1400px) 1320px, 100vw"
            placeholder="blur"
            className="footer-drift -z-10 object-cover object-[75%_60%]"
          />
          <div className="flex flex-col gap-8 px-6 py-10 sm:px-12 sm:py-14 lg:flex-row lg:items-end lg:justify-between lg:px-16 lg:py-20">
            <div>
              <h2 className="text-[clamp(34px,5.2vw,72px)] font-black uppercase leading-[0.95] tracking-tight text-white">
                Build something
                <br />
                with us.
              </h2>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/75 sm:mt-5 sm:max-w-md sm:text-[16px]">
                Join as a student builder, or partner with us to back the next generation of
                founders in Warsaw.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link
                href="/apply"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.16em] text-navy transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
              >
                Join the community
                <ArrowRight size={14} weight="bold" className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/partners"
                className="group inline-flex items-center gap-1.5 py-2 text-[12px] font-bold uppercase tracking-[0.16em] text-white"
              >
                Partner with us
                <ArrowUpRight size={14} weight="bold" className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Identity and links */}
        <div className="grid gap-10 px-2 py-12 sm:px-0 sm:py-16 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="START Warsaw" width={86} height={40} className="h-10 w-auto" />
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-white/55">
              The student-run entrepreneurship community of Warsaw, part of the START network.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">
                  {col.title}
                </p>
                <ul className="space-y-1.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      {l.external ? (
                        <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                          {l.label}
                          <ArrowUpRight
                            size={12}
                            weight="bold"
                            aria-hidden
                            className="text-white/30 transition-colors group-hover:text-white"
                          />
                        </a>
                      ) : (
                        <Link href={l.href} className={linkClass}>
                          {l.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Legal */}
        <div className="flex items-center justify-between gap-4 border-t border-white/10 px-2 py-6 text-[12px] text-white/45 sm:px-0">
          <p>© {new Date().getFullYear()} START Warsaw</p>
          <div className="flex items-center gap-5">
            <Link href="/legal-notice" className="transition-colors hover:text-white">
              Legal notice
            </Link>
            <Link href="/privacy-policy" className="transition-colors hover:text-white">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
