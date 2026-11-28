import Image from "next/image";
import Link from "next/link";
import { applications, benefits, downloads, events, fields, instruments, internship, lab, membranes, partners, people, publications, specs, testing } from "@/content/site";
import { Lattice } from "@/components/Lattice";
import { Spectrum } from "@/components/Spectrum";
import { Parallax } from "@/components/Parallax";
import { AreaIcon } from "@/components/AreaIcon";
import { Projects } from "@/components/Projects";
import { ContactForm } from "@/components/ContactForm";
import { Section, Heading } from "@/components/Section";
import { CountUp } from "@/components/CountUp";

const kindIcon = { Energy: "curve", Water: "drop", Recovery: "ring", Storage: "grid" } as const;
const card = "rounded-2xl border border-line bg-surface";

export default function Home() {
  return (
    <>
      {/* Hero: fills the first screen; its background stays fixed while the page scrolls over it */}
      <section id="home" className="hero-clip on-dark relative flex min-h-[calc(100svh/var(--zoom)-84px)] xl:min-h-[calc(100svh/var(--zoom)-73px)] bg-[linear-gradient(180deg,var(--darkteal),var(--bg))] text-head">
        <div className="hero-fixed" aria-hidden="true">
          <Parallax className="absolute -inset-6 lg:left-[28%] lg:[mask-image:linear-gradient(to_right,transparent,black_26%)]">
            <Lattice className="size-full" />
          </Parallax>
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/80 to-bg/0 lg:hidden" />
          <div className="absolute inset-x-0 bottom-0 hidden h-[40%] bg-gradient-to-t from-bg/95 to-bg/0 lg:block" />
        </div>
        <div className="relative mx-auto flex w-full max-w-[1340px] flex-col justify-end px-4 pb-20 pt-16 sm:px-[5vw] lg:pb-20">
          <div className="hero-in max-w-[760px]">
            <p className="text-lg font-medium text-powder">{lab.fullName}</p>
            <h1 className="mt-3 text-[clamp(44px,5.4vw,76px)] font-extrabold">{lab.headline}</h1>
            <p className="mt-5 max-w-[60ch] text-xl text-ink/85">{lab.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#membranes" className="inline-flex h-14 items-center rounded-lg bg-powder px-7 text-lg font-semibold text-bg transition-transform hover:-translate-y-0.5">Explore our membranes</Link>
              <Link href="/#testing" className="inline-flex h-14 items-center rounded-lg border border-powder/50 px-7 text-lg font-semibold text-head transition-colors hover:bg-powder/10">Water testing services</Link>
            </div>
          </div>
          <dl className="hero-in mt-10 grid grid-cols-2 gap-y-7 border-t border-powder/20 pt-6 lg:mt-12 lg:grid-cols-4">
            {lab.facts.map((f, i) => (
              <div key={f.label} className={`pr-4 ${i ? "lg:border-l lg:border-powder/15 lg:pl-6" : ""}`} style={{ animationDelay: `${0.45 + i * 0.1}s` }}>
                <dd className="text-[clamp(36px,4.2vw,60px)] font-bold leading-none tracking-tight text-head whitespace-nowrap"><CountUp value={f.value} /></dd>
                <dt className="mt-2 text-lg font-semibold text-powder">{f.label}</dt>
                <p className="text-base text-mute">{f.note}</p>
              </div>
            ))}
          </dl>
        </div>
        <a href="#about" aria-label="Scroll to About us" className="scroll-cue absolute bottom-6 left-1/2 -ml-5 grid size-10 place-items-center rounded-full border border-powder/50 text-powder hover:bg-powder/10">
          <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M3 6l5 5 5-5" /></svg>
        </a>
      </section>

      {/* About us: lab video, then the lab and how work moves through it */}
      <section id="about" className="relative bg-bg px-4 pb-20 pt-20 sm:px-[5vw] sm:pb-28 sm:pt-24">
        <div className="mx-auto max-w-[1240px]">
          <div className="mb-10 grid items-end gap-x-16 gap-y-5 md:grid-cols-2">
            <Heading>{lab.aboutTitle}</Heading>
            <p data-reveal className="max-w-[60ch] text-lg text-mute">{lab.about}</p>
          </div>
          {lab.aboutImage && (
            <figure data-reveal="zoom" className="mb-16">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-surface sm:aspect-[21/9]">
                <Image src={lab.aboutImage.src} alt={lab.aboutImage.alt} fill sizes="(min-width:1240px) 1240px, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-3 text-base text-mute">{lab.aboutImage.caption}</figcaption>
            </figure>
          )}
          <div className="grid gap-12 border-t border-line pt-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <div data-reveal>
              <h3 className="text-[clamp(32px,3.6vw,46px)]">{lab.story.title}</h3>
              <div className="mt-5 grid gap-4 text-[20px] text-ink/85">
                {lab.story.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
              </div>
              <h4 className="mt-10 text-xl font-bold text-head">Working with</h4>
              <ul className="mt-3 grid gap-3">
                {partners.map((p) => (
                  <li key={p.name} className={`${card} flex flex-wrap items-baseline justify-between gap-x-4 px-5 py-3`}>
                    <span className="font-semibold text-head">{p.name}</span><span className="text-base text-mute">{p.role}</span>
                  </li>
                ))}
              </ul>
            </div>
            <ol className="relative border-l-2 border-powder/25 pl-8">
              {lab.story.timeline.map((m, i) => (
                <li key={m.year} data-reveal data-delay={i * 90} className="relative pb-10 last:pb-0">
                  <span className="absolute -left-[43px] top-1 grid size-6 place-items-center rounded-full border-2 border-powder bg-bg" aria-hidden="true" />
                  <span className="text-base font-bold tracking-wide text-powder/80">{m.year}</span>
                  <h4 className="mt-0.5 text-2xl font-bold text-head">{m.title}</h4>
                  <p className="mt-1 text-mute">{m.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <div className="bg-bg"><Spectrum /></div>

      {/* Membranes */}
      <Section id="membranes" title="Membranes" lede="Next-generation smart ion exchange membranes built on patented polymer technology: thin, homogeneous anion and cation exchange membranes with low electrical resistance, broad pH stability and tunable water permeability.">
        <div className="grid gap-6 lg:grid-cols-3">
          {membranes.map((m, i) => (
            <article key={m.name} data-reveal data-delay={i * 100} className={`group relative overflow-hidden p-8 ${card} transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-30px_rgba(0,0,0,.6)]`}>
              <span className="absolute -right-10 -top-10 size-40 rounded-full bg-baltic/20 transition-transform duration-700 group-hover:scale-125" aria-hidden="true" />
              <div className="relative grid size-24 place-items-center rounded-2xl bg-stormy/35 ring-1 ring-powder/15"><AreaIcon icon={(["ring", "drop", "grid"] as const)[i]} /></div>
              <h3 className="relative mt-6 text-[28px]">{m.name}</h3>
              <p className="relative mt-3 text-mute">{m.text}</p>
              <p className="relative mt-5 text-base font-semibold text-powder">Removes</p>
              <ul className="relative mt-2 flex flex-wrap gap-2">
                {m.removes.map((k) => <li key={k} className="rounded-full bg-stormy/45 px-3 py-1 text-[15px] font-semibold text-powder">{k}</li>)}
              </ul>
            </article>
          ))}
        </div>

        <div data-reveal className="mt-16">
          <h3 className="text-[clamp(28px,3vw,38px)]">Physicochemical properties and performance</h3>
          <p className="mt-2 max-w-[70ch] text-mute">Our membranes possess physicochemical properties and performance features best suited for commercial applications.</p>
          <div className={`mt-6 overflow-x-auto ${card}`}>
            <table className="w-full min-w-[640px] border-collapse text-[18px]">
              <thead className="bg-baltic/35 text-left text-head">
                <tr>
                  <th className="px-6 py-4 font-semibold">Property</th>
                  {specs.columns.map((c) => <th key={c} className="px-6 py-4 font-semibold">{c}</th>)}
                </tr>
              </thead>
              <tbody>
                {specs.rows.map(([k, a, b]) => (
                  <tr key={k} className="border-t border-line transition-colors hover:bg-powder/5">
                    <td className="px-6 py-3.5 font-medium text-head">{k}</td>
                    <td className="px-6 py-3.5 tabular-nums">{a}</td>
                    <td className="px-6 py-3.5 tabular-nums">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-[90ch] text-base text-mute">{specs.note}</p>
          <div data-reveal className="mt-12 grid gap-5 sm:grid-cols-2">
            {downloads.map((d) => (
              <a key={d.href} href={d.href} download className={`group flex items-center gap-5 p-6 transition hover:-translate-y-1 hover:border-powder/60 ${card}`}>
                <span aria-hidden="true" className="grid size-14 shrink-0 place-items-center rounded-xl bg-stormy text-head transition group-hover:bg-baltic">
                  <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 21h14" /></svg>
                </span>
                <span>
                  <span className="block text-[22px] font-bold text-head">Download {d.label.toLowerCase()}</span>
                  <span className="block text-base text-mute">{d.detail}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </Section>

      {/* Applications */}
      <Section id="applications" alt title="Applications" lede="Our membranes are the core part of renewable sources and energy devices, and their applications extend to many industrial and electrochemical processes.">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {applications.map((a, i) => (
            <article key={a.title} data-reveal data-delay={(i % 4) * 90} className={`group p-6 ${card} transition-transform duration-500 hover:-translate-y-1`}>
              <div className="flex items-center justify-between">
                <div className="grid size-16 place-items-center rounded-xl bg-stormy/35 ring-1 ring-powder/15 [&_svg]:h-10 [&_svg]:w-12"><AreaIcon icon={kindIcon[a.kind]} /></div>
                <span className="rounded-full bg-slate/30 px-3 py-0.5 text-sm font-semibold text-ink">{a.kind}</span>
              </div>
              <h3 className="mt-5 text-[22px] leading-snug">{a.title}</h3>
              <p className="mt-2 text-[17px] text-mute">{a.use}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div data-reveal>
            <h3 className="text-[clamp(28px,3vw,38px)]">Where our membranes are used</h3>
            <dl className="mt-6 grid gap-3">
              {fields.map((f) => (
                <div key={f.field} className={`grid gap-1 p-5 sm:grid-cols-[14em_1fr] sm:gap-6 ${card}`}>
                  <dt className="font-bold text-head">{f.field}</dt>
                  <dd className="text-[17px] text-mute">{f.uses}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div data-reveal data-delay="120">
            <h3 className="text-[clamp(28px,3vw,38px)]">Our membranes offer</h3>
            <ul className="mt-6 grid gap-3">
              {benefits.map((b) => (
                <li key={b} className={`flex items-center gap-4 p-5 ${card}`}>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-powder text-bg" aria-hidden="true">
                    <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M3 8.5l3 3 7-7" /></svg>
                  </span>
                  <span className="font-semibold text-head">{b}</span>
                </li>
              ))}
            </ul>
            <figure className="mt-6 overflow-hidden rounded-2xl border border-line">
              <Image src="/images/membranes/membrane-sheets.jpg" alt="MMSE membrane sheets and module plates" width={868} height={330} className="w-full" />
            </figure>
          </div>
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" title="Projects" lede="Funded research and industry projects led by the lab. Open one to read more and see its results.">
        <Projects />
      </Section>

      {/* Water testing */}
      <Section id="testing" alt title="Water testing" lede={testing.intro}>
        <div className="grid gap-6 md:grid-cols-3">
          {testing.groups.map((g, i) => (
            <article key={g.title} data-reveal data-delay={i * 100} className={`p-7 ${card}`}>
              <h3 className="text-[24px]">{g.title}</h3>
              <ul className="mt-4 grid gap-2.5">
                {g.items.map((it) => (
                  <li key={it} className="flex items-start gap-3">
                    <span className="mt-2.5 size-2 shrink-0 rounded-full bg-powder" aria-hidden="true" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div data-reveal>
            <h3 className="text-[clamp(28px,3vw,38px)]" id="facilities">Instruments and facilities</h3>
            <div className={`mt-6 overflow-hidden ${card}`}>
              <table className="w-full border-collapse text-[18px]">
                <thead className="hidden bg-baltic/35 text-left text-head sm:table-header-group">
                  <tr><th className="px-6 py-4 font-semibold">Instrument</th><th className="py-4 pr-6 font-semibold">Model / method</th></tr>
                </thead>
                <tbody>
                  {instruments.map((i) => (
                    <tr key={i.name} className="grid border-t border-line px-6 py-4 first:border-0 sm:table-row sm:p-0 sm:first:border-t">
                      <td className="sm:px-6 sm:py-4 sm:align-top"><span className="font-bold text-head">{i.name}</span><span className="block text-base text-mute">{i.use}</span></td>
                      <td className="text-powder sm:py-4 sm:pr-6 sm:align-top">{i.model}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <figure data-reveal data-delay="120" className="lg:sticky lg:top-28">
            <div className="mx-auto aspect-[3/4] max-w-[420px] overflow-hidden rounded-2xl border border-line bg-surface">
              <video className="size-full object-cover" src={testing.video.src} poster={testing.video.poster} controls preload="none" playsInline aria-label={testing.video.caption} />
            </div>
            <figcaption className="mx-auto mt-3 max-w-[420px] text-base text-mute">{testing.video.caption}</figcaption>
          </figure>
        </div>
      </Section>

      {/* Development team */}
      <section id="people" className="bg-bg px-4 py-20 sm:px-[5vw] sm:py-28">
        <div className="mx-auto max-w-[1240px]">
          <div className="mb-12"><Heading>Development team</Heading></div>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(260px,320px))] justify-center gap-8 sm:justify-start">
            {people.map((p, i) => (
              <li key={p.name} data-reveal data-delay={i * 90} className="group flex flex-col items-center rounded-2xl border border-line bg-[linear-gradient(180deg,#163a55,#0c2a36)] p-5 pb-7 text-center shadow-[0_18px_40px_-24px_rgba(0,0,0,0.8)] transition hover:-translate-y-1 hover:border-powder/50">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-powder/20 bg-surface">
                  {p.image
                    ? <Image src={p.image} alt={p.name} fill sizes="300px" className="object-cover object-top transition duration-500 group-hover:scale-[1.04]" />
                    : <span className="grid h-full place-items-center text-5xl font-bold text-powder" aria-hidden="true">{p.name.replace(/^(Dr|Prof)\.\s*/, "").split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>}
                </div>
                <h3 className="mt-5 text-[24px] font-bold leading-snug text-head">{p.name}</h3>
                <p className="mt-1 whitespace-pre-line text-base font-medium tracking-wide text-powder/85">{p.role}</p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {p.links.map((l) => (
                    <a key={l.label} href={l.href} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className="inline-flex items-center gap-1.5 rounded-full border border-powder/40 px-3.5 py-1 text-[15px] font-semibold text-powder transition hover:border-powder hover:bg-powder/10 hover:text-head">
                      {l.label === "LinkedIn"
                        ? <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm7 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.79-1.7-2.79-1.7 0-1.96 1.33-1.96 2.7V21h-4V9.5Z" /></svg>
                        : <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>}
                      {l.label}
                    </a>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Publications */}
      <Section id="publications" alt title="Publications" lede="High-impact research addressing global water quality, spent acid recovery and sustainable membrane engineering.">
        <ol className="grid gap-4">
          {publications.map((p, i) => (
            <li key={p.title} data-reveal data-delay={i * 80} className={`grid gap-3 p-7 transition-colors hover:border-powder/40 sm:grid-cols-[230px_1fr] sm:gap-8 ${card}`}>
              <span className="text-lg font-bold leading-snug text-powder">{p.journal}</span>
              <div>
                <p className="text-[22px] font-bold leading-snug text-head">{p.title}</p>
                <p className="mt-2 text-mute">{p.authors}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* Events */}
      <Section id="events" title="Events" lede="Seminars and training sessions organised by the MMSE Lab with academic and industry partners.">
        <div className="grid gap-8">
          {events.map((e, i) => (
            <article key={e.title} data-reveal data-delay={i * 100} className={`grid overflow-hidden md:grid-cols-[minmax(0,320px)_1fr] ${card}`}>
              <div className="relative aspect-[3/4] bg-bg md:aspect-auto">
                <Image src={e.image} alt={`${e.title} poster`} fill sizes="(min-width:768px) 320px, 100vw" className="object-cover object-top" />
              </div>
              <div className="p-7 sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full bg-stormy px-3 py-1 text-[15px] font-semibold text-head">{e.kind}</span>
                  <span className="font-semibold text-powder">{e.date}</span>
                </div>
                <h3 className="mt-4 text-[clamp(26px,2.6vw,34px)]">{e.title}</h3>
                <p className="mt-3 max-w-[70ch] text-mute">{e.text}</p>
                <dl className="mt-5 grid gap-2 rounded-xl bg-bg/60 p-5">
                  {e.details.map(([k, v]) => (
                    <div key={k} className="grid gap-1 sm:grid-cols-[9em_1fr] sm:gap-4">
                      <dt className="font-semibold text-head">{k}</dt><dd className="text-mute">{v}</dd>
                    </div>
                  ))}
                </dl>
                {e.quote && <p className="mt-5 border-l-4 border-powder pl-4 text-lg italic text-ink">{e.quote}</p>}
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Careers */}
      <Section id="careers" alt title="Careers" lede="Research internships with Alphatron Technologies, in collaboration with the MMSE Lab.">
        <article data-reveal className={`grid overflow-hidden lg:grid-cols-[1fr_minmax(0,380px)] ${card}`}>
          <div className="p-7 sm:p-10">
            <span className="rounded-full bg-powder px-3 py-1 text-[15px] font-semibold text-bg">{internship.batch}</span>
            <h3 className="mt-5 text-[clamp(30px,3.2vw,44px)]">{internship.title}</h3>
            <p className="mt-3 max-w-[64ch] text-mute">{internship.text}</p>
            <h4 className="mt-7 text-lg font-bold text-head">Domains</h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {internship.domains.map((d) => <li key={d} className="rounded-full bg-stormy/45 px-3 py-1 text-[16px] font-semibold text-powder">{d}</li>)}
            </ul>
            <p className="mt-6 text-mute">{internship.eligibility}</p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a href={`mailto:${internship.email}`} className="inline-flex h-14 items-center rounded-lg bg-powder px-7 text-lg font-semibold text-bg transition-transform hover:-translate-y-0.5">Apply by email</a>
              <a href={internship.website} target="_blank" rel="noreferrer" className="font-semibold text-powder underline decoration-powder/50 decoration-4 underline-offset-4">Visit Alphatron Technologies ↗</a>
            </div>
            <p className="mt-3 text-base text-mute">{internship.email}</p>
          </div>
          <div className="relative min-h-[420px] bg-bg">
            <Image src={internship.image} alt="Research Internships 2026 flyer" fill sizes="(min-width:1024px) 380px, 100vw" className="object-cover object-top" />
          </div>
        </article>
      </Section>

      {/* Contact */}
      <section id="contact" className="bg-bg px-4 py-20 sm:px-[5vw] sm:py-28">
        <div className="mx-auto grid max-w-[1240px] gap-14 md:grid-cols-[1fr_1.1fr]">
          <div>
            <Heading>Contact</Heading>
            <p data-reveal className="mt-6 max-w-[52ch] text-lg text-mute">{lab.contact.note}</p>
            <dl data-reveal className="mt-8 grid gap-5">
              <div><dt className="text-base font-semibold text-powder/80">Lab Lead</dt><dd className="font-medium">{lab.contact.person}, {lab.contact.role}</dd></div>
              <div><dt className="text-base font-semibold text-powder/80">Email</dt><dd><a className="font-medium hover:text-powder" href={`mailto:${lab.contact.email}`}>{lab.contact.email}</a></dd></div>
              <div><dt className="text-base font-semibold text-powder/80">Telephone</dt><dd className="font-medium">{lab.contact.phone}</dd></div>
              <div><dt className="text-base font-semibold text-powder/80">Mobile</dt><dd className="whitespace-nowrap font-medium">{lab.contact.mobile}</dd></div>
              <div><dt className="text-base font-semibold text-powder/80">Address</dt><dd className="font-medium">{lab.contact.address.map((l) => <span key={l} className="block">{l}</span>)}</dd></div>
            </dl>
          </div>
          <div data-reveal data-delay="120"><ContactForm /></div>
        </div>
      </section>
    </>
  );
}
