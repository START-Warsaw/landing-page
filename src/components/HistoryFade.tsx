"use client";

import { useEffect } from "react";

/**
 * Next.js applies back/forward navigations outside a transition (so it can restore scroll), which
 * means the View Transition in app/template.tsx does not run for them. Give those the same short
 * fade-in so moving back and forth feels like moving forward.
 */
export default function HistoryFade() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onPop = () => {
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          document.querySelector("[data-page]")?.animate(
            [
              { opacity: 0, transform: "translateY(18px)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 340, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
          );
        }),
      );
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  return null;
}
