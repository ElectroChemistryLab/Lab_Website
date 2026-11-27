export function Heading({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={`w-fit justify-self-start text-[clamp(44px,5.6vw,76px)] font-extrabold ${className}`}>
      {children}
      <span className="h-line" aria-hidden="true" />
    </h2>
  );
}

export function Section({ id, title, lede, alt, children }: { id: string; title: string; lede?: string; alt?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} className={`relative px-4 py-20 sm:px-[5vw] sm:py-28 ${alt ? "bg-bg-alt" : "bg-bg"}`}>
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-12 grid items-end gap-x-16 gap-y-5 md:grid-cols-[1fr_1fr]">
          <Heading>{title}</Heading>
          {lede && <p data-reveal className="max-w-[60ch] text-lg text-mute">{lede}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
