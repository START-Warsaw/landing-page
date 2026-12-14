"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { formatEventDate, type StartEvent } from "@/data/events";

const AUTOPLAY_MS = 4500;
const RESUME_AFTER_MS = 8000;

export default function EventsCarousel({
  events,
  upcomingCount = 0,
}: {
  events: StartEvent[];
  upcomingCount?: number;
}) {
  const track = useRef<HTMLDivElement>(null);
  const pausedUntil = useRef(0);
  const hovering = useRef(false);
  const visible = useRef(false);
  const [progress, setProgress] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const step = useCallback(() => {
    const el = track.current;
    const card = el?.querySelector<HTMLElement>("[data-card]");
    if (!el || !card) return 0;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    return card.offsetWidth + gap;
  }, []);

  const go = useCallback(
    (dir: 1 | -1, user = true) => {
      const el = track.current;
      if (!el) return;
      if (user) pausedUntil.current = Date.now() + RESUME_AFTER_MS;
      const max = el.scrollWidth - el.clientWidth;
      if (dir === 1 && el.scrollLeft >= max - 4) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: dir * step(), behavior: "smooth" });
      }
    },
    [step],
  );

  // Track scroll position for the progress bar and arrow states.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 1);
      setAtStart(el.scrollLeft <= 4);
      setAtEnd(el.scrollLeft >= max - 4);
    };
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Gentle autoplay: only while on screen, not hovered, not recently touched, and never with reduced motion.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    const id = window.setInterval(() => {
      if (!visible.current || hovering.current || document.hidden) return;
      if (Date.now() < pausedUntil.current) return;
      go(1, false);
    }, AUTOPLAY_MS);
    return () => {
      io.disconnect();
      window.clearInterval(id);
    };
  }, [go]);

  const pause = () => (pausedUntil.current = Date.now() + RESUME_AFTER_MS);

  return (
    <div>
      <div className="mb-8 flex items-end justify-between gap-6 sm:mb-12">
        <div>
          <p className="eyebrow mb-4">What we do</p>
          <h2 className="h-section">{upcomingCount > 0 ? "Events" : "Recent events"}</h2>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/events"
            className="mr-2 hidden text-[12px] font-bold uppercase tracking-[0.16em] text-white/70 transition-colors hover:text-white sm:inline"
          >
            All events
          </Link>
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={atStart}
            aria-label="Previous events"
            className="grid size-11 place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-white/60 hover:bg-white/5 disabled:opacity-30 disabled:hover:border-white/20 disabled:hover:bg-transparent"
          >
            <ArrowLeft size={18} weight="bold" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={atEnd ? "Back to the first event" : "Next events"}
            className="grid size-11 place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-white/60 hover:bg-white/5"
          >
            <ArrowRight size={18} weight="bold" />
          </button>
        </div>
      </div>

      <div
        ref={track}
        onPointerEnter={(e) => e.pointerType === "mouse" && (hovering.current = true)}
        onPointerLeave={() => (hovering.current = false)}
        onPointerDown={pause}
        onWheel={pause}
        onFocus={pause}
        className="no-scrollbar -mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 sm:gap-5 lg:mx-0 lg:scroll-px-0 lg:px-0"
        aria-label="START Warsaw events"
        role="region"
      >
        {events.map((e, i) => {
          const upcoming = i < upcomingCount;
          return (
            <a
              key={e.lumaUrl}
              data-card
              href={e.lumaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-[78%] shrink-0 snap-start sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-60px)/4)]"
            >
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-navy-dark">
                <Image
                  src={e.cover}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 78vw, (max-width: 1024px) 48vw, 340px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              {/* Labels sit under the cover, never on top of the event artwork */}
              <div className="pt-4">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span
                    className={upcoming
                      ? "rounded-full bg-pink px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white"
                      : "rounded-full border border-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/80"}
                  >
                    {upcoming ? "Upcoming" : e.tag}
                  </span>
                  {e.membersOnly && <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/80">Members</span>}
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60">
                    {formatEventDate(e.start)}
                    {e.venue ? `, ${e.venue}` : ""}
                  </span>
                </div>
                <h3 className="mt-2 line-clamp-2 text-[17px] font-bold leading-snug text-white">
                  {e.title}
                  <ArrowUpRight
                    size={14}
                    weight="bold"
                    className="ml-1 inline -translate-y-px text-white/40 transition-colors group-hover:text-white"
                  />
                </h3>
              </div>
            </a>
          );
        })}
      </div>

      {/* Scroll position */}
      <div className="mt-6 h-px w-full bg-white/10" aria-hidden>
        <div
          className="h-px origin-left bg-heat transition-transform duration-300 ease-out"
          style={{ transform: `scaleX(${Math.max(progress, 0.06)})` }}
        />
      </div>

      <Link
        href="/events"
        className="mt-6 inline-flex min-h-11 items-center text-[12px] font-bold uppercase tracking-[0.16em] text-white/70 transition-colors hover:text-white sm:hidden"
      >
        All events <ArrowRight size={12} weight="bold" className="ml-1 inline -translate-y-px" />
      </Link>
    </div>
  );
}
