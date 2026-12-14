"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

/**
 * Companion to the View Transition in app/template.tsx.
 *
 * 1. Back/forward: Next.js applies these outside a transition (so it can restore scroll), so the
 *    View Transition does not run. Give them the same fade-in so both directions feel the same.
 * 2. Scroll: pages start below the announcement bar, and Next.js only scrolls to a new page when its
 *    top is out of view. A link clicked while scrolled a little would leave the new page part-way
 *    down, so forward navigations always start at the top.
 */
export default function PageTransitions() {
  const pathname = usePathname();
  const fromHistory = useRef(false);
  const first = useRef(true);

  useEffect(() => {
    const onPop = () => {
      fromHistory.current = true;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          document.querySelector("[data-page]")?.animate(
            [
              { opacity: 0, transform: "translateY(12px)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 280, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
          );
        }),
      );
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Layout effect: runs before the browser captures the new page for the transition, so the
  // scroll reset is part of the new state rather than a visible jump afterwards.
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (fromHistory.current) {
      fromHistory.current = false;
      return;
    }
    if (!window.location.hash) window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
