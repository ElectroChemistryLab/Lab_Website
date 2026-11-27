import Image from "next/image";
import { seeded } from "@/lib/rand";

// A project's figure. Shows the real image if one is set in content,
// otherwise a drawn placeholder (lattice, particles or spectrum).
export function Plate({ index, image, alt, priority }: { index: number; image?: string; alt: string; priority?: boolean }) {
  if (image) {
    return (
      <div className="card-img relative aspect-[4/3] overflow-hidden bg-[#06181b]">
        <Image src={image} alt={alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover" priority={priority} />
      </div>
    );
  }
  const r = seeded(11 + index * 97);
  const kind = index % 3;
  const els: React.ReactNode[] = [];
  if (kind === 0) {
    for (let row = 0; row < 7; row++) for (let c = 0; c < 9; c++) {
      const x = 20 + c * 36 + (row % 2) * 18, y = 18 + row * 32;
      const pts = [0, 1, 2, 3, 4, 5].map((k) => { const a = (Math.PI / 3) * k + Math.PI / 6; return `${(x + 15 * Math.cos(a)).toFixed(1)},${(y + 15 * Math.sin(a)).toFixed(1)}`; }).join(" ");
      els.push(<polygon key={`p${row}-${c}`} points={pts} fill="none" stroke="#5a7b88" strokeWidth="1.4" opacity={0.35 + r() * 0.6} />);
      if (r() > 0.86) els.push(<circle key={`a${row}-${c}`} cx={x} cy={y} r="5" fill="#9fc6e9" />);
    }
  } else if (kind === 1) {
    for (let n = 0; n < 110; n++) els.push(<circle key={n} cx={r() * 320} cy={r() * 240} r={3 + r() * 16} fill="#5a7b88" opacity={0.15 + r() * 0.5} />);
    els.push(<circle key="mark" cx="210" cy="96" r="22" fill="none" stroke="#9fc6e9" strokeWidth="2" />);
  } else {
    let d = "M0 200";
    for (let x = 0; x <= 320; x += 4) {
      let y = 200;
      for (const [c, w, h] of [[70, 10, 90], [150, 6, 140], [230, 14, 60], [275, 5, 110]]) y -= (h * w * w) / ((x - c) ** 2 + w * w);
      d += ` L${x} ${(y + r() * 3).toFixed(1)}`;
    }
    els.push(<line key="ax" x1="0" y1="208" x2="320" y2="208" stroke="#5a7b88" opacity=".4" />, <path key="tr" d={d} fill="none" stroke="#9fc6e9" strokeWidth="2" />, <circle key="pk" cx="150" cy="62" r="5" fill="#9fc6e9" />);
  }
  return (
    <div className="card-img aspect-[4/3] overflow-hidden bg-[#06181b]">
      <svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" className="block size-full" role="img" aria-label={alt}>{els}</svg>
    </div>
  );
}
