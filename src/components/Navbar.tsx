"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { startTransition, useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about-us" },
  { label: "People", href: "/people" },
  { label: "Events", href: "/events" },
  { label: "Partners", href: "/partners" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // Close inside the navigation's transition, so the menu stays up until the new page is ready and
  // then fades out with the page change instead of flashing the old page first.
  const closeWithPage = () => startTransition(() => setMenuOpen(false));

  // Close on Escape and lock page scroll while the mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <nav className="fixed inset-x-0 top-0 z-40 [view-transition-name:site-nav] border-b border-white/10 bg-navy/95 backdrop-blur-md" aria-label="Main">
      <div className="container-site flex h-[68px] items-center justify-between">
        <Link href="/" className="shrink-0" aria-label="START Warsaw home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" width={121} height={56} className="h-14 w-auto" />
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`relative py-2 text-[12px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                  isActive(link.href) ? "text-white" : "text-white/65 hover:text-white"
                }`}
              >
                {link.label}
                {isActive(link.href) && (
                  <span aria-hidden className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-heat" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <Link href="/apply" className="btn btn-primary hidden min-h-10 px-6 py-2 lg:inline-flex">
          Apply
        </Link>

        <button
          className="grid size-11 place-items-center text-white lg:hidden"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span className="space-y-1.5">
            <span className={`block h-0.5 w-6 bg-white transition-transform ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-6 bg-white transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-6 bg-white transition-transform ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full h-[calc(100svh-68px)] overflow-y-auto border-t border-white/10 bg-navy [view-transition-name:mobile-menu] lg:hidden"
        >
          <ul className="container-site py-6">
            {navLinks.map((link) => (
              <li key={link.href} className="border-b border-white/10">
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  onClick={closeWithPage}
                  className={`flex items-center justify-between py-4 text-[26px] font-black uppercase tracking-tight ${
                    isActive(link.href) ? "text-white" : "text-white/70"
                  }`}
                >
                  {link.label}
                  {isActive(link.href) && <span aria-hidden className="size-2 rounded-full bg-heat" />}
                </Link>
              </li>
            ))}
          </ul>
          <div className="container-site pb-10">
            <Link href="/apply" onClick={closeWithPage} className="btn btn-primary w-full">
              Join the waitlist
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
