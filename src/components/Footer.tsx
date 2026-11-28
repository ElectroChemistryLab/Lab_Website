import Image from "next/image";
import Link from "next/link";
import { downloads, lab, nav } from "@/content/site";

export function Footer() {
  return (
    <footer className="on-dark border-t border-line bg-[#05161a] text-ink">
      <div className="mx-auto grid max-w-[1340px] gap-10 px-4 py-16 sm:grid-cols-2 sm:px-[5vw] lg:grid-cols-[1.6fr_1fr_1.2fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3">
            <span className="grid size-14 place-items-center rounded-lg bg-white p-1"><Image src="/images/mmse-logo.png" alt="" width={44} height={52} className="h-12 w-auto" /></span>
            <span className="text-2xl font-bold text-head">{lab.name}</span>
          </div>
          <p className="mt-5 max-w-[44ch] text-mute">{lab.fullName}. {lab.department}, {lab.university}, {lab.city}.</p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            {lab.portals.map((p) => <a key={p.href} href={p.href} target="_blank" rel="noreferrer" className="font-medium text-powder hover:text-head">{p.label} ↗</a>)}
          </div>
        </div>
        <div>
          <h2 className="mb-3 text-xl">Explore</h2>
          <ul className="grid grid-cols-2 gap-x-6 lg:grid-cols-1">
            {nav.map((n) => <li key={n.href}><Link href={n.href} className="block py-1 text-mute hover:text-powder">{n.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-xl">Contact</h2>
          <p className="font-semibold text-head">{lab.contact.person}</p>
          <p className="text-mute">{lab.contact.role}</p>
          <a href={`mailto:${lab.contact.email}`} className="mt-3 block py-1 text-mute hover:text-powder">{lab.contact.email}</a>
          <p className="text-mute">Tel: {lab.contact.phone}</p>
          <p className="text-mute">Mobile: {lab.contact.mobile}</p>
          <h2 className="mb-2 mt-6 text-xl">Downloads</h2>
          {downloads.map((d) => <a key={d.href} href={d.href} download className="block py-1 text-mute hover:text-powder">{d.label} (PDF) ↓</a>)}
        </div>
        <div className="flex flex-wrap justify-between gap-2 border-t border-line pt-5 text-sm text-mute sm:col-span-2 lg:col-span-3">
          <span>© {new Date().getFullYear()} Electrochemistry Lab (MMSE), NEDUET. All rights reserved.</span>
          <a href="#main" className="hover:text-powder">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
