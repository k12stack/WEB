import Link from "next/link";
import Reveal from "@/components/Reveal";
import AppWindow, { SCREENS, SCREEN_FOR_STACK } from "@/components/home/AppWindow";
import { CORE, GROUPS, stacksIn, liveStacks, shortName, listOf, demoLink } from "@/lib/stacks";
import { DEMO_URL, SHOW_DEMO, SITE } from "@/lib/site";

export const metadata = {
  title: SHOW_DEMO ? "The Stackverse — Live Demo" : "The Stackverse",
  description: SHOW_DEMO ? `Pick a stack and work in it. Core and ${liveStacks().length} stacks (${listOf(
    liveStacks().map((s) => shortName(s).toLowerCase())
  )}) run in a live demo district on the real rules. No sign-up, synthetic data.` : `Core and ${liveStacks().length} stacks (${listOf(
    liveStacks().map((s) => shortName(s).toLowerCase())
  )}), free and open source. Copy the repository and run your own.`,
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
        <span className={`pill ${live ? "pill-live" : "pill-progress"}`}>{live ? "Try in demo" : "Coming soon"}</span>
      </div>
      <h3 className={`mt-4 font-display font-semibold ${featured ? "text-3xl" : "text-xl"}`}>{s.name}</h3>
      {SCREENS[SCREEN_FOR_STACK[s.id]] && (
        <AppWindow screen={SCREEN_FOR_STACK[s.id]} className="mt-4" sizes={featured ? "(min-width: 1120px) 1040px, 100vw" : "(min-width: 768px) 520px, 100vw"} />
      )}
      <div className="mt-1 text-sm text-accent">{s.tag}</div>
      <p className="mt-3 text-steel-300 text-[0.95rem]">{s.blurb}</p>
      <Chips items={s.modules} />
      {s.roles && (
        <div className="mt-5">
          <div className="text-sm font-semibold text-steel-400">{SHOW_DEMO ? "Sign in as" : "Built for"}</div>
          <Chips items={s.roles} tone="accent" />
        </div>
      )}
      {SHOW_DEMO && s.tryThis && (
        <p className="mt-5 text-sm text-steel-200 border-l-2 border-accent/60 pl-3">
          <span className="text-steel-400">Try this: </span>
          {s.tryThis}
        </p>
      )}
      <div className="flex-1" />
      {SHOW_DEMO && live && (
        <div className="mt-6 text-accent text-sm flex items-center gap-1.5 group-hover:gap-3 transition-all">
          Open the stack <ExtIcon />
        </div>
      )}
    </>
  );
  if (live && !SHOW_DEMO) return <div className="panel silver-edge h-full p-7 flex flex-col">{body}</div>;
  return live ? (
    <a href={demoLink(s.id)} target="_blank" rel="noreferrer" className="panel panel-hover silver-edge h-full p-7 flex flex-col group">
      {body}
    </a>
  ) : (
    <div className="panel h-full p-7 flex flex-col">{body}</div>
  );
}

export default function Stacks() {
  return (
    <div className="wrap py-16 md:py-24">
      {/* Hero */}
      <Reveal>
        <div className="eyebrow mb-4">{SHOW_DEMO ? "Live demo" : "The Stackverse"}</div>
      </Reveal>
      <Reveal delay={60}>
        <h1 className="font-display text-4xl md:text-6xl font-bold max-w-3xl">
          Just keep stacking.
        </h1>
      </Reveal>
      <Reveal delay={120}>
        <p className="mt-5 text-lg text-steel-300 max-w-2xl">
          {SHOW_DEMO
            ? "Pick a stack and work in it. Every screen runs on the real server rules: approval limits, separation of duties, Texas procurement thresholds and the audit log. No sign-up and no password. The district is synthetic, so nothing here is real data."
            : "Take the stacks you need and leave the rest. They all run on the same server rules: approval limits, separation of duties, Texas procurement thresholds and the audit log. The code is free on GitHub. The screens show a made-up district, so nothing here is real data."}
        </p>
      </Reveal>

      {/* Core */}
      <section className="mt-20">
        <SectionHead title={CORE.name} note="The foundation every other stack plugs into." />
        <Reveal>
          <StackCard s={CORE} featured />
        </Reveal>
      </section>

      {/* The stacks, by the kind of work they do. Live first, then what's coming. Your district decides who runs each. */}
      {GROUPS.map((g) => {
        const live = stacksIn(g.id).filter((s) => s.live);
        const coming = stacksIn(g.id).filter((s) => !s.live);
        if (!live.length && !coming.length) return null;
        return (
          <section key={g.id} className="mt-20">
            <SectionHead title={g.name} />
            {live.length > 0 && (
              <div className="grid md:grid-cols-2 gap-5">
                {live.map((s, i) => (
                  <Reveal key={s.id} className={live.length % 2 === 1 && i === live.length - 1 ? "md:col-span-2" : ""}>
                    <StackCard s={s} />
                  </Reveal>
                ))}
              </div>
            )}
            {coming.length > 0 && (
              <div className={`${live.length ? "mt-5 " : ""}grid sm:grid-cols-2 lg:grid-cols-3 gap-4`}>
                {coming.map((s) => (
                  <div key={s.id} className="rounded-xl border border-[var(--hairline)] p-5 h-full">
                    <span className="pill pill-progress">Coming soon</span>
                    <div className="mt-3 font-display font-semibold text-steel-100">{s.name}</div>
                    <p className="mt-1 text-sm text-steel-400">{s.blurb}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        );
      })}

      {/* How the demo works */}
      <Reveal>
        <div className="mt-20 panel silver-edge p-8 md:p-12 grid md:grid-cols-[1.2fr_1fr] gap-10 items-center">
          <div>
            <div className="eyebrow mb-3">{SHOW_DEMO ? "About the demo" : "Get your copy"}</div>
            <h2 className="font-display text-3xl md:text-4xl font-bold">{SHOW_DEMO ? "A whole district, made up." : "Copy it, run it, make it yours."}</h2>
            {!SHOW_DEMO && (
              <p className="mt-4 text-steel-300">
                Every stack on this page is in one repository. Fork it or download it, run it on your own
                servers and change what you need. The code comes with a made-up district to test with. It&rsquo;s
                a seed, built to keep growing — download it and customize it for your own use, and test with made-up data, not real records.
              </p>
            )}
            {SHOW_DEMO && <p className="mt-4 text-steel-300">
              Demo ISD has a budget, vendors, contracts, work orders, rentals and a $110 million bond
              program, all synthetic. The data was created by running real workflows through the same
              rules a district would use, so approvals, stopped requisitions and overdue work are
              exactly what the system produced. Switch roles inside any stack to see who can do what.
            </p>}
          </div>
          <div className="flex flex-col gap-3">
            {SHOW_DEMO && (
              <a href={DEMO_URL} target="_blank" rel="noreferrer" className="btn btn-primary justify-center">
                Open the full demo <ExtIcon />
              </a>
            )}
            <a href={SITE.githubRepoUrl} target="_blank" rel="noopener" className={`btn ${SHOW_DEMO ? "btn-ghost" : "btn-primary"} justify-center`}>
              {SHOW_DEMO ? "Read the code on GitHub" : "Get the code on GitHub"} <ExtIcon />
            </a>
            <Link href="/community" className="btn btn-ghost justify-center">
              Ask for a stack, or contribute one
            </Link>
            {SHOW_DEMO && (
              <Link href="/contact" className="btn btn-ghost justify-center">
                Ask for a guided walkthrough
              </Link>
            )}
          </div>
        </div>
      </Reveal>
    </div>
  );
}

function SectionHead({ title, note }) {
  return (
    <div className="mb-8 flex flex-col gap-2">
      <h2 className="font-display text-2xl md:text-3xl font-bold">{title}</h2>
      {note && <p className="text-steel-400">{note}</p>}
    </div>
  );
}
