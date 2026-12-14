import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  FacebookLogo,
  InstagramLogo,
  LinkedinLogo,
} from "@phosphor-icons/react/dist/ssr";

const columns = [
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
      { label: "Jobs board", href: "/jobs" },
      { label: "Donate", href: "/donate" },
    ],
  },
  {
    title: "Follow",
    links: [
      { label: "Luma calendar", href: "https://luma.com/startwarsaw", external: true },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/startwarsaw", external: true },
      { label: "Instagram", href: "https://www.instagram.com/startwarsaw", external: true },
      { label: "Facebook", href: "https://www.facebook.com/startwarsaw", external: true },
    ],
  },
] as const;

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/startwarsaw", Icon: LinkedinLogo },
  { label: "Instagram", href: "https://www.instagram.com/startwarsaw", Icon: InstagramLogo },
  { label: "Facebook", href: "https://www.facebook.com/startwarsaw", Icon: FacebookLogo },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-navy-dark">
      {/* Closing call to action */}
      <div className="mx-auto grid max-w-[1400px] gap-8 px-6 py-14 sm:py-20 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:px-10">
        <h2 className="text-[clamp(36px,6vw,84px)] font-black uppercase leading-[0.95] tracking-tight text-white">
          Build something
          <br />
          <span className="text-pink">with us.</span>
        </h2>
        <div className="lg:pb-2">
          <p className="mb-6 max-w-md text-[15px] leading-relaxed text-white/65">
            Students who want to build, founders looking for talent, companies that want
            to back the next generation: there is a seat at the table.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/apply"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-pink px-7 py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-90"
            >
              Join the community
              <ArrowRight size={14} weight="bold" className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/partners"
              className="inline-flex items-center justify-center rounded-xl border border-white/25 px-7 py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:border-white/60"
            >
              Partner with us
            </Link>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/10 py-12 sm:grid-cols-4 sm:py-14">
          <div className="col-span-2 sm:col-span-1">
            <p className="max-w-[240px] text-[14px] leading-relaxed text-white/60">
              The largest student-run entrepreneurship community in Warsaw. Part of the START
              network across Europe and beyond.
            </p>
            <div className="mt-5 flex gap-2">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-white/50 hover:text-white"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">
                {col.title}
              </p>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {"external" in l ? (
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1 text-[14px] text-white/75 transition-colors hover:text-white"
                      >
                        {l.label}
                        <ArrowUpRight size={12} weight="bold" className="text-white/35 transition-colors group-hover:text-white" />
                      </a>
                    ) : (
                      <Link href={l.href} className="text-[14px] text-white/75 transition-colors hover:text-white">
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

      {/* Signature: the full lockup, edge to edge */}
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.svg" alt="START Warsaw" className="mx-auto block h-auto w-full max-w-[560px] select-none py-4 opacity-95" draggable={false} />
      </div>

      {/* Bottom bar */}
      <div className="mx-auto flex max-w-[1400px] flex-col gap-3 px-6 py-6 text-[12px] text-white/45 sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <p>© {new Date().getFullYear()} START Warsaw</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link href="/legal-notice" className="transition-colors hover:text-white">
            Legal notice
          </Link>
          <Link href="/privacy-policy" className="transition-colors hover:text-white">
            Privacy policy
          </Link>
          <a href="https://startmunich.de" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
            Inspired by START Munich
          </a>
        </div>
      </div>
    </footer>
  );
}
