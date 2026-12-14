"use client";

import { useId, useState } from "react";
import { Plus } from "@phosphor-icons/react";

interface FaqItem {
  q: string;
  a: string;
}

export default function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();

  return (
    <div className="max-w-3xl divide-y divide-white/10 border-y border-white/10">
      {faqs.map((faq, i) => {
        const isOpen = open === i;
        return (
          <div key={faq.q}>
            <h3>
              <button
                className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`${id}-${i}`}
              >
                <span className="text-[17px] font-bold leading-snug text-white">{faq.q}</span>
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-full border transition-[transform,border-color,background-color] duration-300 ${
                    isOpen ? "rotate-45 border-white bg-white text-navy" : "border-white/25 text-white group-hover:border-white/60"
                  }`}
                >
                  <Plus size={16} weight="bold" />
                </span>
              </button>
            </h3>
            <div
              id={`${id}-${i}`}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p className="body-copy pb-6 pr-12">{faq.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
