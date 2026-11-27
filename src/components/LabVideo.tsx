"use client";
import { useEffect, useRef } from "react";

// A muted, looping lab video that only plays while on screen (and not at all
// for visitors who prefer reduced motion). The poster image shows until then.
export function LabVideo({ src, poster, label, className = "" }: { src: string; poster: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={ref} className={`size-full object-cover ${className}`} src={src} poster={poster} muted loop playsInline preload="metadata" aria-label={label} />
  );
}
