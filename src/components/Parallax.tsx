"use client";
import { useEffect, useRef } from "react";

// Moves its child a few pixels against the pointer, for depth. Off for touch and reduced motion.
export function Parallax({ children, strength = 14, className = "" }: { children: React.ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    const host = el.parentElement ?? el;
    const move = (e: PointerEvent) => {
      const b = host.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
      el.style.transform = `translate3d(${(-x * strength).toFixed(1)}px, ${(-y * strength).toFixed(1)}px, 0)`;
    };
    const reset = () => { el.style.transform = ""; };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", reset);
    return () => { host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", reset); };
  }, [strength]);
  return <div ref={ref} className={`parallax ${className}`}>{children}</div>;
}
