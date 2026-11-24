import Link from "next/link";
import Reveal from "@/components/Reveal";
import { EXPERIENCE_STACKS, OPERATIONS_REPOS } from "@/lib/stacks";
import { DEMO_URL } from "@/lib/site";

export const metadata = {
  title: "The Stackverse — Open K-12 Operations Software",
  description:
    "Modular, district-owned software for K-12 operations. Core and five Operations stacks (business office, purchasing, work orders, facility rentals and capital projects) are running in a live demo.",
};

function ExtIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Stacks() {
  const live = OPERATIONS_REPOS.filter((r) => r.status === "live").length;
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
          Core and {live} Operations stacks are running today in a live demo district. Open any
          one to work in it: every screen runs on the real rules, from approval limits and
          separation of duties to Texas procurement law. The data is synthetic.
        </p>
      </Reveal>
      <Reveal delay={160}>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={DEMO_URL} target="_blank" rel="noreferrer" className="btn btn-primary">
            Open the live demo <ExtIcon />
          </a>
          <a href={`${DEMO_URL}/#/public`} target="_blank" rel="noreferrer" className="btn btn-ghost">
            Public bond dashboard <ExtIcon />
          </a>
        </div>
      </Reveal>

      {/* Experience stacks */}
      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {EXPERIENCE_STACKS.map((s, i) => {
          const body = (
            <>
              <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full blur-3xl opacity-20" style={{ background: s.accent }} />
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs" style={{ color: s.accent }}>0{i + 1}</span>
                <span className={`pill ${s.status === "live" ? "pill-live" : "pill-soon"}`}>
                  {s.status === "live" ? "Live" : "Soon"}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold">{s.name}</h3>
              <p className="mt-2 text-sm text-steel-300">{s.blurb}</p>
            </>
          );
          return (
            <Reveal key={s.id} delay={i * 70}>
              {s.url ? (
                <a href={s.url} target="_blank" rel="noreferrer" className="panel panel-hover p-6 h-full relative overflow-hidden block">{body}</a>
              ) : (
                <div className="panel p-6 h-full relative overflow-hidden">{body}</div>
              )}
            </Reveal>
          );
        })}
      </div>

      {/* Operations stacks */}
      <div className="mt-20">
        <Reveal>
          <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
            <div>
              <div className="eyebrow mb-2">Operations Stack</div>
              <h2 className="font-display text-3xl md:text-4xl font-bold">The stacks</h2>
            </div>
            <a href={DEMO_URL} target="_blank" rel="noreferrer" className="btn btn-ghost">
              All stacks in the demo <ExtIcon />
            </a>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {OPERATIONS_REPOS.map((r, i) => {
            const isLive = r.status === "live";
            const body = (
              <>
                <div className="flex items-center justify-between">
                  <span className={`pill ${isLive ? "pill-live" : "pill-progress"}`}>
                    {isLive ? "Live demo" : "In progress"}
                  </span>
                  {isLive && <span className="text-steel-400 group-hover:text-accent transition-colors"><ExtIcon /></span>}
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold">{r.name}</h3>
                {r.tag && <div className="mt-1 text-sm text-accent">{r.tag}</div>}
                <p className="mt-2 text-sm text-steel-300 flex-1">{r.desc}</p>
                <div className="mt-4 font-mono text-xs text-steel-400">
                  {isLive ? "Open the stack →" : "Coming to the demo"}
                </div>
              </>
            );
            return (
              <Reveal key={r.slug} delay={(i % 3) * 70}>
                {isLive ? (
                  <a href={r.url} target="_blank" rel="noreferrer" className="panel panel-hover h-full p-6 flex flex-col group">{body}</a>
                ) : (
                  <div className="panel h-full p-6 flex flex-col opacity-70">{body}</div>
                )}
                {r.extra && (
                  <a href={r.extra.href} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm text-steel-300 hover:text-accent">
                    {r.extra.label} <ExtIcon />
                  </a>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Teaching/Student note */}
      <Reveal>
        <div className="mt-16 panel p-8 text-center">
          <h3 className="font-display text-2xl font-semibold">Teaching &amp; Student Stacks</h3>
          <p className="mt-2 text-steel-300 max-w-xl mx-auto">
            Coming after Operations. Want to help shape them, or sponsor a stack?
          </p>
          <Link href="/contact" className="btn btn-ghost mt-5">Get in touch</Link>
        </div>
      </Reveal>
    </div>
  );
}
