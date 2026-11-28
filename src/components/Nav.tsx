"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { lab, nav } from "@/content/site";
import Image from "next/image";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`sticky top-0 z-40 bg-bg/85 backdrop-blur transition-[border-color] ${scrolled || open ? "border-b border-line" : "border-b border-transparent"}`}>
      <div className="mx-auto flex max-w-[1440px] items-center gap-6 px-4 py-3 sm:px-[4vw]">
        <Link href="/" className="flex items-center gap-2.5 font-bold text-head" onClick={() => setOpen(false)}>
          <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-white p-1"><Image src="/images/mmse-logo.png" alt="MMSE Lab logo" width={40} height={48} className="h-10 w-auto" priority /></span>
          <span className="leading-tight">
            {lab.name}
            <small className="block max-w-[26ch] text-[14px] font-normal text-mute xl:hidden 2xl:block">{lab.tagline}</small>
          </span>
          <span className="hidden size-11 shrink-0 place-items-center overflow-hidden rounded-full bg-white sm:grid"><Image src="/images/chemistry-dept-logo.png" alt="NED Department of Chemistry logo" width={44} height={44} className="size-11 scale-[1.04]" /></span>
          <span className="ml-1 hidden h-9 w-px bg-line sm:block" aria-hidden="true" />
          <span className="hidden size-11 shrink-0 place-items-center rounded-full bg-white sm:grid"><Image src="/images/ned-logo.png" alt="NED University logo" width={40} height={40} className="size-10" /></span>
        </Link>
        <nav aria-label="Main" className="ml-auto hidden xl:block">
          <ul className="flex gap-x-4 text-[15px] 2xl:gap-x-5 2xl:text-[16px]">
            {nav.map((n) => (
              <li key={n.href}><Link className="whitespace-nowrap py-2 font-medium text-mute transition-colors hover:text-head" href={n.href}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>
        <button
          className="ml-auto h-11 rounded-md border border-line px-4 xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-line px-4 pb-4 sm:px-[5vw] xl:hidden">
          <ul className="grid">
            {nav.map((n) => (
              <li key={n.href}><Link className="block border-b border-line py-3 text-lg" href={n.href} onClick={() => setOpen(false)}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
