"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { UsersThree, Megaphone, ChartLineUp, Handshake, CalendarStar } from "@phosphor-icons/react";
import SectionHeader from "@/components/ui/SectionHeader";

const departments = [
  {
    name: "People",
    Icon: UsersThree,
    description: "Build and nurture the START Warsaw community from the inside out.",
    responsibilities: [
      "Lead recruitment and onboarding of new members",
      "Drive member engagement and internal culture",
      "Coordinate internal communications and rituals",
      "Support member growth and wellbeing",
    ],
  },
  {
    name: "Marketing",
    Icon: Megaphone,
    description: "Shape START Warsaw's voice and grow our presence in Warsaw's startup scene.",
    responsibilities: [
      "Manage social media and brand voice",
      "Create content: visuals, copy, video",
      "Build awareness around START Warsaw events",
      "Grow our audience and community online",
    ],
  },
  {
    name: "FinOps",
    Icon: ChartLineUp,
    description: "Keep START Warsaw financially healthy and build the tools that power us.",
    responsibilities: [
      "Budget planning and financial reporting",
      "Grant and funding applications",
      "Handle contracts and compliance",
      "Build internal tools like financial dashboards",
    ],
  },
  {
    name: "Partnerships",
    Icon: Handshake,
    description: "Build the relationships that fuel START Warsaw's growth and give members exclusive access.",
    responsibilities: [
      "Source and manage corporate sponsors",
      "Build relationships with investors and VCs",
      "Negotiate deals and perks for members",
      "Represent START Warsaw at external events",
    ],
  },
  {
    name: "Events",
    Icon: CalendarStar,
    description: "Plan and execute START Warsaw's events from first idea to final applause.",
    responsibilities: [
      "Plan and run pitch nights and founder talks",
      "Handle logistics, venues, and vendors",
      "Coordinate internal and external events end-to-end",
      "Own the member experience on the ground",
    ],
  },
];

export default function DepartmentsSection() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const dept = departments[active];

  function onKey(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const next = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!next) return;
    e.preventDefault();
    const j = (i + next + departments.length) % departments.length;
    setActive(j);
    tabs.current[j]?.focus();
  }

  return (
    <section className="section">
      <div className="container-site">
        <SectionHeader
          eyebrow="Where you fit"
          title="Our departments"
          lead="Every member joins one department and shapes START Warsaw from the inside."
        />

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Department list: horizontal scroll on mobile, vertical list on desktop */}
          <div
            role="tablist"
            aria-label="Departments"
            aria-orientation="vertical"
            className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0"
          >
            {departments.map((d, i) => {
              const on = i === active;
              return (
                <button
                  key={d.name}
                  ref={(el) => { tabs.current[i] = el; }}
                  role="tab"
                  id={`dept-tab-${i}`}
                  aria-selected={on}
                  aria-controls="dept-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`shrink-0 rounded-full border px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.14em] transition-colors lg:flex lg:items-center lg:gap-4 lg:rounded-none lg:border-0 lg:border-b lg:border-white/10 lg:px-0 lg:py-5 lg:text-left lg:text-[clamp(26px,2.6vw,40px)] lg:font-black lg:tracking-tight ${
                    on
                      ? "border-white bg-white text-navy lg:bg-transparent lg:text-white"
                      : "border-white/20 text-white/70 hover:text-white lg:text-white/30"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`hidden h-[3px] shrink-0 rounded-full bg-heat transition-all duration-300 lg:block ${on ? "w-10" : "w-0"}`}
                  />
                  {d.name}
                </button>
              );
            })}
          </div>

          {/* Detail */}
          <div id="dept-panel" role="tabpanel" aria-labelledby={`dept-tab-${active}`} className="card p-7 sm:p-10">
            <span className="icon-tile mb-6">
              <dept.Icon size={24} weight="duotone" />
            </span>
            <h3 className="mb-3 text-[24px] font-black uppercase tracking-tight text-white sm:text-[28px]">
              {dept.name}
            </h3>
            <p className="body-copy mb-8 max-w-lg">{dept.description}</p>
            <p className="eyebrow mb-4">Responsibilities</p>
            <ul className="space-y-3">
              {dept.responsibilities.map((r) => (
                <li key={r} className="flex items-start gap-3 text-[15px] leading-relaxed text-white/75">
                  <span aria-hidden className="mt-[9px] size-1.5 shrink-0 rounded-full bg-heat" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
