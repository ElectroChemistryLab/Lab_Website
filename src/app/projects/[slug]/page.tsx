import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/site";
import { Plate } from "@/components/Plate";
import { Spectrum } from "@/components/Spectrum";
import { StatusPill } from "@/components/Projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  return (
    <article>
      <header className="on-dark border-b border-line bg-[linear-gradient(180deg,var(--darkteal),var(--bg))] px-4 pb-14 pt-10 text-head sm:px-[5vw] sm:pt-14">
        <div className="mx-auto max-w-[1240px]">
          <Link href="/#projects" className="text-[18px] font-medium text-powder hover:text-head">← Projects</Link>
          <h1 className="mt-6 max-w-[24ch] text-[clamp(38px,5vw,66px)] font-extrabold leading-tight">{p.title}</h1>
          {p.funding && <p className="mt-5 inline-block rounded-full border border-powder/40 px-4 py-1.5 text-lg font-semibold text-powder">{p.funding}{p.year ? ` · ${p.year}` : ""}</p>}
        </div>
      </header>
      <Spectrum />
      <div className="mx-auto grid max-w-[1240px] gap-12 px-4 py-14 sm:px-[5vw] lg:grid-cols-[1.3fr_1fr] lg:px-0">
        <div>
          <div className="overflow-hidden rounded-2xl"><Plate index={i} image={p.image} alt={p.figure} priority /></div>
          <p className="mt-2 text-[16px] text-mute">{p.figure}</p>
          <div className="mt-8 grid max-w-[64ch] gap-5 text-[20px]">
            {p.body.map((para) => <p key={para.slice(0, 24)}>{para}</p>)}
          </div>
          {p.lists?.map((l) => (
            <section key={l.heading} className="mt-10 max-w-[64ch]">
              <h2 className="text-[clamp(26px,2.6vw,32px)] text-head">{l.heading}</h2>
              <ul className="mt-4 grid gap-3 text-[19px]">
                {l.items.map((it) => (
                  <li key={it} className="flex gap-3"><span className="mt-[0.6em] size-2 shrink-0 rounded-full bg-powder" aria-hidden="true" /><span>{it}</span></li>
                ))}
              </ul>
            </section>
          ))}
          {p.closing && <p className="mt-10 max-w-[64ch] border-l-4 border-powder/60 pl-5 text-[20px] text-ink/90">{p.closing}</p>}
        </div>
        <aside className="self-start rounded-2xl border border-line bg-surface p-6 lg:sticky lg:top-24">
          <dl className="grid">
            {([["Type", p.category], ...(p.funding ? [["Funding", p.funding]] : []), ...(p.year ? [["Year", p.year]] : [])] as [string, string][]).map(([k, v]) => (
              <div key={k} className="grid grid-cols-[7em_1fr] items-center gap-4 border-b border-line py-3.5 last:border-0">
                <dt className="text-base font-semibold text-powder/80">{k}</dt>
                <dd>{k === "Type" ? <StatusPill status={v} /> : <span className="font-semibold text-head">{v}</span>}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
      <div className="border-t border-line px-4 py-10 sm:px-[5vw]">
        <Link href={`/projects/${next.slug}`} className="group mx-auto block max-w-[1240px]">
          <span className="text-mute">Next project</span>
          <span className="mt-1 block text-[clamp(31px,3.6vw,46px)] font-extrabold text-head">{next.title} →</span>
        </Link>
      </div>
    </article>
  );
}
