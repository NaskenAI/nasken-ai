"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Fades in elements marked with data-reveal as they scroll into view.
// Content is visible by default: only elements that start below the fold are
// hidden, and only once JavaScript has run, so nothing is lost without JS and
// nothing above the fold flickers. Skipped entirely for reduced motion.
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const els = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    ).filter((el) => el.getBoundingClientRect().top > window.innerHeight);

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.remove("reveal-hidden");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );

    for (const el of els) {
      el.classList.add("reveal-hidden");
      io.observe(el);
    }

    return () => {
      io.disconnect();
      for (const el of els) el.classList.remove("reveal-hidden");
    };
  }, [pathname]);

  return null;
}
