import Link from "next/link";
import Reveal from "@/components/Reveal";
import { TOOLS, DOWNLOADS, TEMPLATE_KINDS, TEXAS_RULES, CHECKLISTS } from "@/lib/knowledge";

export const metadata = {
  title: "Knowledge — Free Tools, Templates and Texas References",
  description:
    "Free resources for K-12 operations leaders: calculators, downloadable data templates, a Texas rules quick reference with official sources, and checklists for contract renewals, data migration and bond transparency.",
};

const SECTIONS = [
  ["tools", "Free tools"],
  ["templates", "Templates"],
  ["texas-rules", "Texas rules"],
  ["checklists", "Checklists"],
  ["library", "Library"],
];

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SectionHead({ id, eyebrow, title, note }) {
  return (
    <Reveal>
      <div id={id} className="scroll-mt-28 mb-8">
        <div className="eyebrow mb-3">{eyebrow}</div>
        <h2 className="font-display text-3xl md:text-4xl font-bold">{title}</h2>
        {note && <p className="mt-3 text-steel-300 max-w-2xl">{note}</p>}
      </div>
    </Reveal>
  );
}

export default function Knowledge() {
  return (
    <div className="wrap py-16 md:py-24">
      {/* Hero */}
      <Reveal>
        <div className="eyebrow mb-4">Knowledge</div>
      </Reveal>
      <Reveal delay={60}>
        <h1 className="font-display text-4xl md:text-6xl font-bold max-w-3xl">
          Resources you can use on Monday.
        </h1>
      </Reveal>
      <Reveal delay={120}>
        <p className="mt-5 text-lg text-steel-300 max-w-2xl">
          Free tools, data templates, the Texas rules operations teams work under, and checklists
          for the decisions that come up every year. No login, no sales call.
        </p>
      </Reveal>
      <Reveal delay={160}>
        <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-2">
          {SECTIONS.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="inline-flex min-h-[44px] items-center px-3.5 py-2 rounded-lg border border-[var(--hairline)] text-sm text-steel-300 hover:text-steel-100 hover:border-accent transition-colors">
              {label}
            </a>
          ))}
        </nav>
      </Reveal>

      {/* Tools */}
      <section className="mt-20">
        <SectionHead id="tools" eyebrow="Run it in your browser" title="Free tools" note="Calculators for the deadlines, rules and costs operations offices deal with every week. Nothing to install." />
        <div className="grid sm:grid-cols-2 gap-5">
          {TOOLS.map((t, i) => (
            <Reveal key={t.href} delay={(i % 2) * 80}>
              <Link href={t.href} className="panel panel-hover silver-edge block p-7 h-full group">
                <span className="font-mono text-xs tracking-widest uppercase text-accent">{t.tag}</span>
                <h3 className="mt-3 font-display text-2xl font-semibold">{t.name}</h3>
                <p className="mt-2 text-steel-300">{t.desc}</p>
                <div className="mt-5 text-accent text-sm flex items-center gap-1.5 group-hover:gap-3 transition-all">
                  Open tool <Arrow />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Templates */}
      <section className="mt-24">
        <SectionHead
          id="templates"
          eyebrow="Download"
          title="Data templates"
          note="The same templates K12 Stack uses to load a district. Fill them in now and your data is organized whether or not you ever adopt the platform."
        />
        <div className="grid md:grid-cols-2 gap-5">
          {DOWNLOADS.map((d, i) => (
            <Reveal key={d.href} delay={i * 80}>
              <a href={d.href} download className="panel panel-hover block p-7 h-full group">
                <div className="flex items-center justify-between">
                  <span className="pill pill-live">{d.format}</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-steel-400 group-hover:text-accent transition-colors" aria-hidden>
                    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold">{d.name}</h3>
                <p className="mt-2 text-steel-300">{d.desc}</p>
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="mt-6 rounded-xl border border-[var(--hairline)] p-6">
            <div className="font-mono text-[0.68rem] tracking-[0.2em] uppercase text-steel-400 mb-4">What the templates cover</div>
            <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
              {TEMPLATE_KINDS.map(([k, v]) => (
                <div key={k}>
                  <dt className="font-semibold text-steel-100">{k}</dt>
                  <dd className="text-sm text-steel-400">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </section>

      {/* Texas rules */}
      <section className="mt-24">
        <SectionHead
          id="texas-rules"
          eyebrow="Quick reference"
          title="Texas rules for operations"
          note="Plain-language summaries of the statutes K12 Stack builds into its workflows, each linked to the official source. A summary is not legal advice: confirm the current text and your board policy."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {TEXAS_RULES.map((r, i) => (
            <Reveal key={r.cite} delay={(i % 3) * 60}>
              <div className="panel p-6 h-full flex flex-col">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs tracking-widest uppercase text-accent">{r.area}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold">{r.rule}</h3>
                <p className="mt-2 text-sm text-steel-300 flex-1">{r.summary}</p>
                <a href={r.url} target="_blank" rel="noreferrer" className="mt-4 text-sm text-steel-200 hover:text-accent inline-flex min-h-[44px] items-center gap-1.5 self-start">
                  {r.cite}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Checklists */}
      <section className="mt-24">
        <SectionHead id="checklists" eyebrow="Working checklists" title="For the decisions that come up every year" note="Print them, bring them to the meeting, share them with your team." />
        <div className="grid lg:grid-cols-3 gap-5">
          {CHECKLISTS.map((c, i) => (
            <Reveal key={c.title} delay={i * 80}>
              <div className="panel silver-edge p-7 h-full">
                <h3 className="font-display text-xl font-semibold">{c.title}</h3>
                <div className="mt-1 text-sm text-accent">{c.who}</div>
                <ul className="mt-5 space-y-3">
                  {c.items.map((it) => (
                    <li key={it} className="flex gap-3 text-[0.95rem] text-steel-200">
                      <span className="mt-1.5 h-3.5 w-3.5 shrink-0 rounded border border-[var(--hairline-strong)]" aria-hidden />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Library */}
      <section className="mt-24">
        <Reveal>
          <div id="library" className="scroll-mt-28 panel silver-edge p-8 md:p-12 grid md:grid-cols-[1.4fr_1fr] gap-8 items-center">
            <div>
              <div className="eyebrow mb-3">Resource library</div>
              <h2 className="font-display text-3xl md:text-4xl font-bold">Where Texas operations leaders look things up.</h2>
              <p className="mt-4 text-steel-300">
                TEA, TASBO, TASB, the Texas School Safety Center, the Comptroller and the statutes,
                searchable by area: finance, purchasing, facilities, safety, construction and HR.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <Link href="/tools/resources" className="btn btn-primary justify-center">
                Search the library <Arrow />
              </Link>
              <Link href="/contact" className="btn btn-ghost justify-center">
                Suggest a resource
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
