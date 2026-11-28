"use client";
import Link from "next/link";
import { useState } from "react";
import { projects } from "@/content/site";
import { Plate } from "./Plate";

const filters = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

export function StatusPill({ status }: { status: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold ${status === "Research grant" ? "bg-stormy text-head" : "bg-slate/35 text-ink"}`}>
      {status === "Research grant" && <span className="size-1.5 animate-pulse rounded-full bg-powder" aria-hidden="true" />}
      {status}
    </span>
  );
}

export function Projects() {
  const [cur, setCur] = useState("All");
  const list = projects.map((p, i) => ({ ...p, i })).filter((p) => cur === "All" || p.category === cur);
  return (
    <>
      <div role="group" aria-label="Filter projects" data-reveal className="mb-10 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={f === cur}
            onClick={() => setCur(f)}
            className={`h-11 rounded-full border px-5 text-[17px] font-semibold transition-colors ${f === cur ? "border-powder bg-powder text-bg" : "border-line bg-surface text-ink hover:border-powder/60"}`}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p, k) => (
          <Link
            key={`${cur}-${p.slug}`}
            href={`/projects/${p.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-28px_rgba(0,0,0,.6)]"
            style={{ animation: `rise .7s ${k * 90}ms cubic-bezier(.2,.7,.2,1) both` }}
          >
            <Plate index={p.i} image={p.image} alt={p.figure} />
            <div className="flex flex-1 flex-col p-6">
              <span className="self-start"><StatusPill status={p.category} /></span>
              <h3 className="mt-4 text-[24px] leading-snug">{p.title}</h3>
              <p className="mt-2 line-clamp-4 text-[18px] text-mute">{p.summary}</p>
              <div className="mt-auto pt-5">
                <div className="flex items-center justify-between gap-3 border-t border-line pt-4 text-base">
                  <span className="font-semibold text-head">{[p.funding, p.year].filter(Boolean).join(" · ") || "MMSE Lab"}</span>
                  <span className="font-semibold text-powder transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
