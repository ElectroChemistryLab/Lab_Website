"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Adds `.in` to every [data-reveal] element (and section heading) as it scrolls into view.
// Set data-delay="150" on an element to stagger it.
export function ScrollReveal() {
  const path = usePathname();
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.in), .h-line:not(.in)");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          if (el.dataset.delay) el.style.transitionDelay = `${el.dataset.delay}ms`;
          el.classList.add("in");
          io.unobserve(el);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);
  return null;
}
