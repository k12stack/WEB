import Link from "next/link";
import Reveal from "@/components/Reveal";
import { EXPERIENCE_STACKS, OPERATIONS_REPOS } from "@/lib/stacks";
import { SITE, GITHUB_USER } from "@/lib/site";

export const metadata = {
  title: "The Stackverse — Open K-12 Operations Software",
  description:
    "Modular, open software stacks for K-12 districts. The Operations Stack ships first — work orders, facility rentals, projects, and more, free on GitHub.",
};

function ExtIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Stacks() {
  const placeholder = GITHUB_USER === "YOUR_GITHUB_USERNAME";
  return (
    <div className="wrap py-16 md:py-24">
      <Reveal>
        <div className="eyebrow mb-4">The Stackverse</div>
      </Reveal>
      <Reveal delay={60}>
        <h1 className="font-display text-4xl md:text-6xl font-bold max-w-3xl">
          Open software, one stack at a time.
        </h1>
      </Reveal>
      <Reveal delay={120}>
        <p className="mt-5 text-lg text-steel-300 max-w-2xl">
          Every stack is a free, open repository you can fork and run. The
          Operations Stack is shipping first — the rest are on the way.
        </p>
      </Reveal>

      {placeholder && (
        <Reveal delay={160}>
          <div className="mt-6 rounded-xl border border-signal-amber/40 bg-signal-amber/10 px-4 py-3 text-sm text-signal-amber max-w-2xl">
            Heads up: repo links point to a placeholder. Set your GitHub handle in
            <span className="font-mono"> lib/site.js</span> (the
            <span className="font-mono"> GITHUB_USER</span> value) and every link below updates automatically.
          </div>
        </Reveal>
      )}

      {/* Experience stacks */}
      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {EXPERIENCE_STACKS.map((s, i) => (
          <Reveal key={s.id} delay={i * 70}>
            <div className="panel p-6 h-full relative overflow-hidden">
              <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full blur-3xl opacity-20" style={{ background: s.accent }} />
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs" style={{ color: s.accent }}>0{i + 1}</span>
                <span className={`pill ${s.status === "live" ? "pill-live" : "pill-soon"}`}>
                  {s.status === "live" ? "Live" : "Soon"}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold">{s.name}</h3>
              <p className="mt-2 text-sm text-steel-300">{s.blurb}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Operations repos */}
      <div className="mt-20">
        <Reveal>
          <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
            <div>
              <div className="eyebrow mb-2">Operations Stack</div>
              <h2 className="font-display text-3xl md:text-4xl font-bold">Repositories</h2>
            </div>
            <a href={SITE.githubOrgUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">
              View all on GitHub <ExtIcon />
            </a>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {OPERATIONS_REPOS.map((r, i) => (
            <Reveal key={r.slug} delay={(i % 3) * 70}>
              <a href={r.url} target="_blank" rel="noreferrer" className="panel panel-hover h-full p-6 flex flex-col group">
                <div className="flex items-center justify-between">
                  <span className={`pill ${r.status === "live" ? "pill-live" : "pill-progress"}`}>
                    {r.status === "live" ? "Live" : "In progress"}
                  </span>
                  <span className="text-steel-400 group-hover:text-accent transition-colors"><ExtIcon /></span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold">{r.name}</h3>
                <p className="mt-2 text-sm text-steel-300 flex-1">{r.desc}</p>
                <div className="mt-4 font-mono text-xs text-steel-400">
                  /{r.slug}
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Teaching/Student note */}
      <Reveal>
        <div className="mt-16 panel p-8 text-center">
          <h3 className="font-display text-2xl font-semibold">Teaching & Student Stacks</h3>
          <p className="mt-2 text-steel-300 max-w-xl mx-auto">
            Coming after Operations. Want to help shape them, or sponsor a stack?
          </p>
          <Link href="/contact" className="btn btn-ghost mt-5">Get in touch</Link>
        </div>
      </Reveal>
    </div>
  );
}
