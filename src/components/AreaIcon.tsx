type Icon = "ring" | "curve" | "drop" | "grid";

// Line icons in Teal Waters with Spring Meadow accents (outlined so they read on light cards).
const dot = { fill: "var(--powder)", stroke: "var(--bg)", strokeWidth: 1.6 };

export function AreaIcon({ icon }: { icon: Icon }) {
  const common = { viewBox: "0 0 120 96", fill: "none", stroke: "currentColor", strokeWidth: 2.2, className: "h-14 w-[72px] text-powder transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110", "aria-hidden": true } as const;
  if (icon === "ring") return (
    <svg {...common}><polygon points="60,12 88,28 88,60 60,76 32,60 32,28" /><polygon points="60,24 78,34 78,54 60,64 42,54 42,34" strokeDasharray="3 4" /><line x1="88" y1="28" x2="108" y2="16" /><line x1="32" y1="60" x2="12" y2="72" /><circle cx="108" cy="16" r="7" {...dot} /><circle cx="12" cy="72" r="7" {...dot} /></svg>
  );
  if (icon === "curve") return (
    <svg {...common}><line x1="8" y1="84" x2="114" y2="84" /><line x1="8" y1="84" x2="8" y2="8" /><path d="M8 80 C40 80 52 78 64 66 S84 20 112 10" /><path d="M8 82 C50 82 70 80 84 66 S100 36 112 28" strokeDasharray="5 5" /><circle cx="112" cy="10" r="7" {...dot} /></svg>
  );
  if (icon === "drop") return (
    <svg {...common}><path d="M60 8 C76 32 88 46 88 62 a28 28 0 0 1 -56 0 C32 46 44 32 60 8z" /><circle cx="52" cy="60" r="7" {...dot} /><circle cx="70" cy="70" r="3" fill="currentColor" stroke="none" /><circle cx="66" cy="48" r="2.5" fill="currentColor" stroke="none" /></svg>
  );
  return (
    <svg {...common} strokeWidth={1.8}>
      {[0, 1, 2, 3].flatMap((r) => [0, 1, 2, 3, 4].map((c) => (
        <circle key={`${r}${c}`} cx={16 + c * 22} cy={14 + r * 22} r={r * 5 + c === 7 ? 8 : (r + c) % 3 ? 3 : 6} {...(r * 5 + c === 7 ? dot : {})} />
      )))}
    </svg>
  );
}
