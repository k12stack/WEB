import Link from "next/link";
import Reveal from "@/components/Reveal";
import { CORE, OPERATIONS, EXPERIENCE, LIVE_COUNT, CHIEFS, chiefOf, demoLink } from "@/lib/stacks";
import { DEMO_URL } from "@/lib/site";

export const metadata = {
  title: "The Stackverse — Live Demo",
  description:
    "Pick a stack and work in it. Core and four Operations stacks (finance and business office with purchasing, work orders, facility rentals and capital projects) run in a live demo district on the real rules. No sign-up, synthetic data.",
};

function ExtIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Chips({ items, tone = "steel" }) {
  if (!items?.length) return null;
  return (
    <ul className="mt-4 flex flex-wrap gap-1.5">
      {items.map((m) => (
        <li
          key={m}
          className={`text-xs px-2.5 py-1 rounded-full border ${
            tone === "accent"
              ? "border-accent/40 text-accent-400 bg-accent/10"
              : "border-[var(--hairline)] text-steel-300"
          }`}
        >
          {m}
        </li>
      ))}
    </ul>
  );
}

function StackCard({ s, featured = false }) {
  const live = !!s.live;
  const body = (
    <>
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-steel-400">{s.no}</span>
        <span className="flex items-center gap-2">
          {chiefOf(s) && <span className="text-xs font-mono text-steel-300 border border-[var(--hairline)] rounded-full px-2 py-0.5">{chiefOf(s).short}</span>}
          <span className={`pill ${live ? "pill-live" : "pill-progress"}`}>{live ? "Live demo" : "Coming soon"}</span>
        </span>
      </div>
      <h3 className={`mt-4 font-display font-semibold ${featured ? "text-3xl" : "text-xl"}`}>{s.name}</h3>
      <div className="mt-1 text-sm text-accent">{s.tag}</div>
      <p className="mt-3 text-steel-300 text-[0.95rem]">{s.blurb}</p>
      <Chips items={s.modules} />
      {s.roles && (
        <div className="mt-5">
          <div className="font-mono text-[0.68rem] tracking-[0.2em] uppercase text-steel-400">Sign in as</div>
          <Chips items={s.roles} tone="accent" />
        </div>
      )}
      {s.tryThis && (
        <p className="mt-5 text-sm text-steel-200 border-l-2 border-accent/60 pl-3">
          <span className="text-steel-400">Try this: </span>
          {s.tryThis}
        </p>
      )}
      <div className="flex-1" />
      {live && (
        <div className="mt-6 text-accent text-sm flex items-center gap-1.5 group-hover:gap-3 transition-all">
          Open the stack <ExtIcon />
        </div>
      )}
    </>
  );
  return live ? (
    <a href={demoLink(s.id)} target="_blank" rel="noreferrer" className="panel panel-hover silver-edge h-full p-7 flex flex-col group">
      {body}
    </a>
  ) : (
    <div className="panel h-full p-7 flex flex-col opacity-70">{body}</div>
  );
}

export default function Stacks() {
  const live = OPERATIONS.filter((s) => s.live);
  const coming = OPERATIONS.filter((s) => !s.live);
  return (
    <div className="wrap py-16 md:py-24">
      {/* Hero */}
      <Reveal>
        <div className="eyebrow mb-4">The K-12 Operations Stackverse · Live demo</div>
      </Reveal>
      <Reveal delay={60}>
        <h1 className="font-display text-4xl md:text-6xl font-bold max-w-3xl">
          Just keep <span className="gradient-text">stacking.</span>
        </h1>
      </Reveal>
      <Reveal delay={120}>
        <p className="mt-5 text-lg text-steel-300 max-w-2xl">
          Pick a stack and work in it. Every screen runs on the real server rules: approval limits,
          separation of duties, Texas procurement thresholds and the audit log. No sign-up and no
          password. The district is synthetic, so nothing here is real data.
        </p>
      </Reveal>
      <Reveal delay={160}>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={DEMO_URL} target="_blank" rel="noreferrer" className="btn btn-primary">
            Open the full demo <ExtIcon />
          </a>
          <a href={demoLink("public")} target="_blank" rel="noreferrer" className="btn btn-ghost">
            Public bond dashboard <ExtIcon />
          </a>
        </div>
      </Reveal>
      <Reveal delay={200}>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-steel-400">
          <Stat n={1 + LIVE_COUNT} label="stacks live" />
          <Stat n="16" label="demo roles to try" />
          <Stat n="0" label="passwords" />
        </div>
      </Reveal>

      {/* Layer 1 */}
      <section className="mt-20">
        <LayerHead n="1" title="Core Stack" note="The foundation every other stack plugs into." />
        <Reveal>
          <StackCard s={CORE} featured />
        </Reveal>
      </section>

      {/* Layer 2 */}
      <section className="mt-20">
        <LayerHead
          n="2"
          title="Operations Stack"
          note="The day-to-day engine. Each stack belongs to one chief, and no two stacks share a screen or a department. They work together through Core's people, records and events."
        />
        <div className="grid md:grid-cols-2 gap-5">
          {live.map((s, i) => (
            <Reveal
              key={s.id}
              delay={(i % 2) * 80}
              className={live.length % 2 === 1 && i === live.length - 1 ? "md:col-span-2" : ""}
            >
              <StackCard s={s} />
            </Reveal>
          ))}
        </div>
        <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {coming.map((s, i) => (
            <Reveal key={s.id} delay={i * 60}>
              <div className="rounded-xl border border-[var(--hairline)] p-5 h-full">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-steel-400">{s.no}</span>
                  <span className="pill pill-progress">Coming soon</span>
                </div>
                <div className="mt-2 text-xs font-mono text-steel-400">{chiefOf(s)?.title}</div>
                <div className="mt-3 font-display font-semibold text-steel-100">{s.name}</div>
                <p className="mt-1 text-sm text-steel-400">{s.blurb}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="mt-10 panel p-6 overflow-x-auto">
            <div className="eyebrow mb-4">Who owns what</div>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-steel-400">
                  <th className="py-2 pr-4 font-medium">Chief</th>
                  <th className="py-2 font-medium">Stacks</th>
                </tr>
              </thead>
              <tbody>
                {CHIEFS.map((c) => (
                  <tr key={c.id} className="border-t border-[var(--hairline)] align-top">
                    <td className="py-2.5 pr-4 text-steel-100 whitespace-nowrap">{c.title}</td>
                    <td className="py-2.5 text-steel-300">
                      {OPERATIONS.filter((s) => s.chief === c.id)
                        .map((s) => s.name + (s.live ? "" : " (coming soon)"))
                        .join(", ")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      {/* Layer 3 */}
      <section className="mt-20">
        <LayerHead n="3" title="Teaching & Student Stacks" note="Coming after Operations." />
        <div className="grid sm:grid-cols-2 gap-4">
          {EXPERIENCE.map((s, i) => (
            <Reveal key={s.id} delay={i * 70}>
              <div className="rounded-xl border border-[var(--hairline)] p-6 h-full">
                <div className="flex items-center justify-between">
                  <div className="font-display text-lg font-semibold text-steel-100">{s.name}</div>
                  <span className="pill pill-soon">Planned</span>
                </div>
                <p className="mt-2 text-steel-400">{s.blurb}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How the demo works */}
      <Reveal>
        <div className="mt-20 panel silver-edge p-8 md:p-12 grid md:grid-cols-[1.2fr_1fr] gap-10 items-center">
          <div>
            <div className="eyebrow mb-3">About the demo</div>
            <h2 className="font-display text-3xl md:text-4xl font-bold">A whole district, made up.</h2>
            <p className="mt-4 text-steel-300">
              Demo ISD has a budget, vendors, contracts, work orders, rentals and a $110 million bond
              program, all synthetic. The data was created by running real workflows through the same
              rules a district would use, so approvals, stopped requisitions and overdue work are
              exactly what the system produced. Switch roles inside any stack to see who can do what.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <a href={DEMO_URL} target="_blank" rel="noreferrer" className="btn btn-primary justify-center">
              Open the full demo <ExtIcon />
            </a>
            <Link href="/contact" className="btn btn-ghost justify-center">
              Ask for a guided walkthrough
            </Link>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

function LayerHead({ n, title, note }) {
  return (
    <Reveal>
      <div className="mb-6 flex flex-col md:flex-row md:items-baseline gap-x-4 gap-y-1">
        <span className="eyebrow">Layer {n}</span>
        <h2 className="font-display text-2xl md:text-3xl font-bold">{title}</h2>
        <p className="text-steel-400">{note}</p>
      </div>
    </Reveal>
  );
}

function Stat({ n, label }) {
  return (
    <div className="flex items-baseline gap-2">
      <span className="font-display text-2xl font-bold text-steel-100">{n}</span>
      <span>{label}</span>
    </div>
  );
}
