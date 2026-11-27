export function Logo({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 34 34" className={className} aria-hidden="true">
      <polygon points="17,3 29,10 29,24 17,31 5,24 5,10" fill="none" stroke="currentColor" strokeWidth="2.4" />
      <circle cx="17" cy="17" r="5.5" fill="var(--powder)" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
