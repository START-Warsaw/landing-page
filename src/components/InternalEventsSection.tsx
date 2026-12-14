"use client";

import { useState } from "react";
import Image from "next/image";
import monthly from "../../public/assets/images/monthly.jpg";
import kickoffSs from "../../public/assets/images/kickoff-ss26.jpg";
import hackerHouse from "../../public/assets/images/hacker-house.jpg";
import inovo from "../../public/assets/images/inovo-visit.jpg";
import summit from "../../public/assets/images/start-summit.jpg";
import kickoffWs from "../../public/assets/images/kickoff-ws2627.jpg";
import { CalendarDots, UsersThree, Hammer, Lightbulb, MapPin, Sparkle } from "@phosphor-icons/react";
import SectionHeader from "@/components/ui/SectionHeader";

const events = [
  {
    Icon: CalendarDots,
    title: "The Monthly",
    cadence: "Monthly",
    description:
      "Each month all active members meet to share updates, pitch their ideas, and connect across the community.",
    image: monthly,
  },
  {
    Icon: UsersThree,
    title: "Department Work",
    cadence: "Weekly",
    description:
      "Meet with your department to align on projects, share progress, and keep things moving forward.",
    image: kickoffSs,
  },
  {
    Icon: Hammer,
    title: "Builders Weekend",
    cadence: "Recurring",
    description:
      "Spend the weekend building your own startup. No slides, just execution, prototyping, and raw energy.",
    image: hackerHouse,
  },
  {
    Icon: Lightbulb,
    title: "Member Workshops",
    cadence: "Recurring",
    description:
      "Hands-on sessions with VCs, founders, and industry professionals. Practical knowledge you actually use.",
    image: inovo,
  },
  {
    Icon: MapPin,
    title: "Startup Visits",
    cadence: "Recurring",
    description:
      "Visit startups and learn from those who've done it. Get behind the scenes of Warsaw's best companies.",
    image: summit,
  },
  {
    Icon: Sparkle,
    title: "And a lot more",
    cadence: null,
    description:
      "Discover many more exciting events and opportunities that come with being part of START Warsaw.",
    image: kickoffWs,
  },
];

export default function InternalEventsSection() {
  const [active, setActive] = useState(0);
  const current = events[active];

  return (
    <section className="section bg-navy-dark">
      <div className="container-site">
        <SectionHeader
          eyebrow="Community life"
          title="Internal events"
          lead="What a regular month inside START Warsaw looks like."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {events.map((e, i) => {
              const on = i === active;
              return (
                <li key={e.title}>
                  <button
                    onClick={() => setActive(i)}
                    aria-expanded={on}
                    className="group flex w-full items-start gap-4 py-5 text-left"
                  >
                    <span className={`icon-tile size-11 transition-colors ${on ? "" : "bg-white/[0.06] text-white/60"}`}>
                      <e.Icon size={22} weight="duotone" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className={`text-[17px] font-bold transition-colors ${on ? "text-white" : "text-white/75 group-hover:text-white"}`}>
                          {e.title}
                        </span>
                        {e.cadence && (
                          <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/70">
                            {e.cadence}
                          </span>
                        )}
                      </span>
                      <span className={`mt-1.5 block text-[14px] leading-relaxed ${on ? "text-white/75" : "text-white/55"}`}>
                        {e.description}
                      </span>
                    </span>
                  </button>
                  {/* Mobile: the photo opens under the active item, so the change is visible where you tapped */}
                  {on && (
                    <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-2xl lg:hidden">
                      <Image src={e.image} alt="" fill className="object-cover" placeholder="blur" sizes="100vw" />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Desktop photo */}
          <div className="relative hidden min-h-[480px] overflow-hidden rounded-2xl lg:block">
            <Image
              key={current.image.src}
              src={current.image}
              placeholder="blur"
              alt={current.title}
              fill
              className="object-cover"
              sizes="55vw"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/60 to-transparent px-8 pb-6 pt-24">
              <span className="text-[20px] font-black uppercase tracking-tight text-white">{current.title}</span>
              <span className="text-[12px] font-semibold tracking-[0.2em] text-white/80">
                {active + 1} / {events.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
