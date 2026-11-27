import { seeded } from "@/lib/rand";

// A skeletal honeycomb lattice, like a drawn sheet of fused aromatic rings,
// with a few marked atoms. Rendered once on the server; no client JS.
export function Lattice({ className = "" }: { className?: string }) {
  const W = 1200, H = 900, s = 46;
  const dx = s * Math.sqrt(3), dy = s * 1.5;
  const r = seeded(3);
  const rings: string[] = [];
  const circles: { x: number; y: number; o: number }[] = [];
  const atoms: { x: number; y: number; d: number }[] = [];
  const orbits: { d: string; dur: number; delay: number; rev: boolean }[] = [];
  const glows: { d: string; delay: number }[] = [];
  for (let row = -1; row * dy < H + s * 2; row++) {
    for (let col = -1; col * dx < W + dx * 2; col++) {
      const cx = col * dx + (row % 2 ? dx / 2 : 0), cy = row * dy;
      if (r() < 0.16) continue;
      const pts = [0, 1, 2, 3, 4, 5].map((k) => {
        const a = (Math.PI / 3) * k + Math.PI / 6;
        return [cx + s * Math.cos(a), cy + s * Math.sin(a)];
      });
      const ring = `M${pts.map((p) => p.map((v) => v.toFixed(1)).join(",")).join("L")}Z`;
      rings.push(ring);
      // a few rings carry a travelling "electron"; a few others glow and fade
      const roll = r();
      if (roll > 0.9) orbits.push({ d: ring, dur: 4 + r() * 5, delay: -r() * 8, rev: r() > 0.5 });
      else if (roll < 0.07) glows.push({ d: ring, delay: r() * 9 });
      if (r() > 0.8) circles.push({ x: cx, y: cy, o: 0.3 + r() * 0.3 });
      if (r() > 0.9) {
        const p = pts[Math.floor(r() * 6)];
        atoms.push({ x: p[0], y: p[1], d: r() * 4 });
      }
    }
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <g className="lattice-drift">
        <path d={rings.join("")} fill="none" stroke="#5a7b88" strokeWidth="1.5" opacity="0.55" />
        {circles.map((c, i) => (
          <circle key={i} cx={c.x} cy={c.y} r={s * 0.32} fill="none" stroke="#5a7b88" strokeWidth="1.2" opacity={c.o} />
        ))}
        {glows.map((g, i) => (
          <path key={`g${i}`} className="ring-glow" d={g.d} fill="#076159" fillOpacity="0.35" stroke="#9fc6e9" strokeWidth="2" style={{ animationDelay: `${g.delay.toFixed(1)}s` }} />
        ))}
        {orbits.map((o, i) => (
          <path
            key={`o${i}`}
            className="orbit"
            d={o.d}
            pathLength={1}
            fill="none"
            stroke="#9fc6e9"
            strokeWidth="3"
            strokeLinecap="round"
            style={{ animationDuration: `${o.dur.toFixed(1)}s`, animationDelay: `${o.delay.toFixed(1)}s`, animationDirection: o.rev ? "reverse" : "normal" }}
          />
        ))}
        {atoms.map((a, i) => (
          <circle key={i} className="atom-pulse" cx={a.x} cy={a.y} r="6.5" fill="#9fc6e9" style={{ animationDelay: `${a.d.toFixed(1)}s` }} />
        ))}
      </g>
    </svg>
  );
}
