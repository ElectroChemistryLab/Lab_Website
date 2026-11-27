"use client";
import { useEffect, useRef, useState } from "react";

// An absorption-spectrum trace used as a section divider. Draws in on scroll.
const PEAKS: [number, number, number][] = [[.12, .006, .5], [.2, .012, .8], [.34, .004, .35], [.47, .02, .9], [.58, .005, .55], [.71, .008, .7], [.79, .003, .4], [.9, .015, .6]];
const W = 1200, H = 60;
const D = (() => {
  let d = `M0 ${H - 6}`;
  for (let x = 0; x <= W; x += 2) {
    const u = x / W;
    let y = H - 6;
    for (const [c, w, a] of PEAKS) y -= (H - 14) * a * w * w / ((u - c) ** 2 + w * w);
    d += ` L${x} ${y.toFixed(1)}`;
  }
  return d;
})();

export function Spectrum({ className = "text-head" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <svg ref={ref} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className={`spectrum block h-14 w-full ${on ? "on" : ""} ${className}`} aria-hidden="true">
      <defs><clipPath id="spec-clip"><rect className="reveal" width={W} height={H} /></clipPath></defs>
      <path className="trace" clipPath="url(#spec-clip)" d={D} fill="none" stroke="currentColor" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
      <line x1="0" y1={H - 5} x2={W} y2={H - 5} stroke="currentColor" opacity=".25" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
