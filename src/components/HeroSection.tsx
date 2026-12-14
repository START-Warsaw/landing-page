"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import kickoffWs from "../../public/assets/images/kickoff-ws2627.jpg";
import inovo from "../../public/assets/images/inovo-visit.jpg";
import monthly from "../../public/assets/images/monthly.jpg";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";

const heroImages = [
  { src: kickoffWs, alt: "START Warsaw members at the winter semester kickoff" },
  { src: inovo, alt: "START Warsaw members on a startup visit" },
  { src: monthly, alt: "START Warsaw members at The Monthly" },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  // Only mount a slide's photo once it is about to be shown. Mounting all three at once made every
  // navigation to the homepage wait for two extra full-width photos before the page could appear.
  const [mounted, setMounted] = useState<Set<number>>(() => new Set([0]));

  useEffect(() => {
    const next = (current + 1) % heroImages.length;
    if (mounted.has(next)) return;
    const t = setTimeout(() => setMounted((m) => new Set(m).add(next)), 2500);
    return () => clearTimeout(t);
  }, [current, mounted]);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setCurrent((c) => (c + 1) % heroImages.length), 6000);
    return () => clearTimeout(t);
  }, [current, paused]);

  return (
    <section
      className="relative flex h-[calc(100svh-104px)] min-h-[560px] flex-col items-center justify-center overflow-hidden md:min-h-[680px]"
      aria-roledescription="carousel"
      aria-label="START Warsaw moments"
    >
      {heroImages.map((img, i) => (
        <div
          key={img.alt}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === current ? 1 : 0 }}
          aria-hidden={i !== current}
        >
          {mounted.has(i) && (
            <Image src={img.src} alt={img.alt} fill className="object-cover" priority={i === 0} placeholder="blur" sizes="100vw" />
          )}
        </div>
      ))}

      {/* Readability: darker at the centre and bottom, where the text sits */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,30,0.55),rgba(0,0,30,0.75))]" />

      <div className="container-site relative z-10 text-center">
        <h1 className="mb-6 text-[clamp(56px,11vw,136px)] font-black uppercase leading-[0.9] tracking-[-0.025em] text-white sm:mb-8">
          Dare.<br />Build.<br />Belong.
        </h1>
        <p className="mx-auto mb-10 max-w-2xl text-[clamp(16px,1.5vw,19px)] font-semibold leading-relaxed text-white/90">
          START Warsaw is the largest student-run entrepreneurship community in Warsaw.
          We empower the next generation of founders to dare, build, and belong.
        </p>
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/apply" className="btn btn-light w-full max-w-[260px] sm:w-auto">
            Join the waitlist
            <ArrowRight size={14} weight="bold" />
          </Link>
          <Link href="/about-us" className="btn btn-ghost w-full max-w-[260px] bg-white/5 backdrop-blur-sm sm:w-auto">
            About us
          </Link>
        </div>
      </div>

      {/* Slide controls */}
      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1 sm:bottom-10">
        {heroImages.map((img, i) => (
          <button
            key={img.alt}
            onClick={() => {
              setMounted((m) => new Set(m).add(i));
              setCurrent(i);
              setPaused(true);
            }}
            aria-label={`Show photo ${i + 1} of ${heroImages.length}`}
            aria-current={i === current}
            className="grid h-8 place-items-center px-1.5"
          >
            <span
              className={`block h-1.5 rounded-full transition-all duration-300 ${
                i === current ? "w-10 bg-white" : "w-4 bg-white/35"
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
