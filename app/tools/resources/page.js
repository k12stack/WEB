"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { RESOURCES, RESOURCE_CATEGORIES, RESOURCE_TYPES } from "@/lib/resources";

const TYPE_LABEL = {
  guide: "Guide",
  template: "Template",
  calculator: "Calculator",
  regulation: "Regulation",
  tool: "Tool",
  org: "Organization",
};

export default function ResourcesPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [type, setType] = useState("All");

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    return RESOURCES.filter((r) => {
      const matchQ = !query || (r.title + " " + r.desc).toLowerCase().includes(query);
      const matchCat = cat === "All" || r.category === cat;
      const matchType = type === "All" || r.type === type;
      return matchQ && matchCat && matchType;
    });
  }, [q, cat, type]);

  return (
    <div className="wrap py-14 md:py-20">
      <div className="text-sm text-steel-400 font-mono">
        <Link href="/tools" className="hover:text-accent">Knowledge Stack</Link>
        <span className="mx-2 opacity-50" aria-hidden="true">/</span>
        <span className="text-steel-200">Resource Library</span>
      </div>
      <h1 className="font-display text-4xl md:text-5xl font-bold mt-3">Resource Library</h1>
      <p className="mt-4 text-lg text-steel-300 max-w-2xl">
        A curated, TASBO-style library of Texas K-12 operations references —
        finance, transportation, facilities, safety, procurement, and bonds.
        Search it, filter it, use it.
      </p>

      <div className="mt-8 grid md:grid-cols-[1fr_auto_auto] gap-3">
        <div className="relative">
          <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 text-steel-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" /><path d="M21 21l-4-4" strokeLinecap="round" />
          </svg>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search resources…"
            className="field !pl-11"
          />
        </div>
        <select value={cat} onChange={(e) => setCat(e.target.value)} className="field md:!w-56">
          <option value="All">All categories</option>
          {RESOURCE_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={type} onChange={(e) => setType(e.target.value)} className="field md:!w-44">
          <option value="All">All types</option>
          {RESOURCE_TYPES.filter((t) => RESOURCES.some((r) => r.type === t)).map((t) => <option key={t} value={t}>{TYPE_LABEL[t]}</option>)}
        </select>
      </div>

      <div className="mt-4 text-sm text-steel-400 font-mono">
        {results.length} resource{results.length === 1 ? "" : "s"}
      </div>

      <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {results.map((r) => {
          const internal = r.url.startsWith("/");
          const Card = (
            <div className="panel panel-hover h-full p-6 flex flex-col">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[0.65rem] tracking-widest uppercase text-accent">{r.category}</span>
                <span className="pill pill-soon">{TYPE_LABEL[r.type]}</span>
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold leading-snug">{r.title}</h3>
              <p className="mt-2 text-sm text-steel-300 flex-1">{r.desc}</p>
              <div className="mt-4 text-accent text-sm flex items-center gap-1.5">
                {internal ? "Open tool" : "Visit resource"}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  {internal
                    ? <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                    : <><path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" /></>}
                </svg>
              </div>
            </div>
          );
          return internal ? (
            <Link key={r.title} href={r.url}>{Card}</Link>
          ) : (
            <a key={r.title} href={r.url} target="_blank" rel="noreferrer">{Card}</a>
          );
        })}
      </div>

      {results.length === 0 && (
        <div className="mt-10 panel p-10 text-center text-steel-400">
          No resources match your filters. Try clearing the search or category.
        </div>
      )}

      <p className="mt-8 text-xs text-steel-400 max-w-2xl">
        Links open in a new tab. Know one that belongs here? <Link href="/contact" className="underline hover:text-accent">Send it to us</Link>.
      </p>
    </div>
  );
}
