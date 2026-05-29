import Link from "next/link";
import HeroCanvas from "@/components/HeroCanvas";
import Reveal from "@/components/Reveal";
import SponsorBand from "@/components/SponsorBand";
import { EXPERIENCE_STACKS } from "@/lib/stacks";

const TOOLS = [
  {
    href: "/tools/transportation",
    name: "Transportation Calculators",
    desc: "Route cost, cost-per-rider, and fleet replacement scenarios in seconds.",
    tag: "Calculators",
    icon: "bus",
  },
  {
    href: "/tools/bond-dashboard",
    name: "Bond Project Dashboard",
    desc: "Track program budget, spend, and completion across every capital project.",
    tag: "Dashboard",
    icon: "chart",
  },
  {
    href: "/tools/safety",
    name: "School Safety Tools",
    desc: "Emergency supply math, reunification throughput, and drill compliance tracking.",
    tag: "Safety",
    icon: "shield",
  },
  {
    href: "/tools/resources",
    name: "Resource Library",
    desc: "A searchable, TASBO-style library of Texas K-12 operations references.",
    tag: "Library",
    icon: "book",
  },
];

export default function Home() {
  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <HeroCanvas />
        </div>
        <div className="wrap pt-20 pb-24 md:pt-28 md:pb-32 grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
          <div>
            <Reveal>
              <div className="eyebrow mb-5">The K-12 Operations Stackverse</div>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="font-display text-[clamp(2.6rem,6vw,4.6rem)] font-extrabold leading-[1.02]">
                Invest in <span className="gradient-text">students</span>,
                <br /> not systems.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 text-lg text-steel-300 max-w-xl">
                Free, open operations tools built for the people who actually run
                school districts. Calculators, dashboards, and references you can
                use today — and source code you can own forever.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/tools" className="btn btn-primary">
                  Open the Knowledge Stack
                  <Arrow />
                </Link>
                <Link href="/stacks" className="btn btn-ghost">
                  Explore the Stackverse
                </Link>
              </div>
            </Reveal>
            <Reveal delay={320}>
              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-steel-400">
                <Stat n="4" label="live tools" />
                <Stat n="9" label="operations stacks" />
                <Stat n="100%" label="free & open" />
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} className="hidden lg:block">
            <FloatingStack />
          </Reveal>
        </div>
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[var(--hairline-strong)] to-transparent" />
      </section>

      {/* ---------------- KNOWLEDGE STACK ---------------- */}
      <section className="py-20 md:py-28">
        <div className="wrap">
          <Reveal>
            <div className="eyebrow mb-4">The Knowledge Stack</div>
          </Reveal>
          <Reveal delay={60}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <h2 className="font-display text-4xl md:text-5xl font-bold max-w-2xl">
                Tools you can use right now.
              </h2>
              <p className="text-steel-300 max-w-md">
                No login, no license, no sales call. Every tool runs in your
                browser and is free for any district to use.
              </p>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 gap-5">
            {TOOLS.map((t, i) => (
              <Reveal key={t.href} delay={i * 80}>
                <Link href={t.href} className="panel panel-hover silver-edge block p-7 h-full group">
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/30 grid place-items-center text-accent">
                      <Icon name={t.icon} />
                    </div>
                    <span className="pill pill-live">Live</span>
                  </div>
                  <div className="mt-6 font-mono text-xs tracking-widest uppercase text-accent">
                    {t.tag}
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-semibold">{t.name}</h3>
                  <p className="mt-2 text-steel-300">{t.desc}</p>
                  <div className="mt-5 text-accent text-sm flex items-center gap-1.5 group-hover:gap-3 transition-all">
                    Open tool <Arrow />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- STACKVERSE OVERVIEW ---------------- */}
      <section className="py-12 md:py-20 border-y border-[var(--hairline)] bg-ink-950/40">
        <div className="wrap">
          <Reveal>
            <div className="eyebrow mb-4">The Stackverse</div>
          </Reveal>
          <Reveal delay={60}>
            <div className="grid md:grid-cols-[1fr_1fr] gap-6 items-end mb-12">
              <h2 className="font-display text-4xl md:text-5xl font-bold">
                Just keep stacking.
              </h2>
              <p className="text-steel-300">
                Districts deserve technology they own, control, and shape. The
                Stackverse is a set of modular, open systems — each one solves a
                real operational problem, and they snap together into the
                platform your district actually needs.
              </p>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {EXPERIENCE_STACKS.map((s, i) => (
              <Reveal key={s.id} delay={i * 70}>
                <div className="panel p-6 h-full relative overflow-hidden">
                  <div
                    className="absolute -top-16 -right-16 w-40 h-40 rounded-full blur-3xl opacity-20"
                    style={{ background: s.accent }}
                  />
                  <div className="flex items-center justify-between">
                    <span
                      className="font-mono text-xs"
                      style={{ color: s.accent }}
                    >
                      0{i + 1}
                    </span>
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

          <Reveal delay={120}>
            <div className="mt-10">
              <Link href="/stacks" className="btn btn-ghost">
                Browse all stacks on GitHub
                <Arrow />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <SponsorBand />

      {/* ---------------- CTA ---------------- */}
      <section className="pb-28">
        <div className="wrap">
          <Reveal>
            <div className="panel silver-edge p-10 md:p-16 text-center relative overflow-hidden">
              <div className="absolute inset-0 -z-10 opacity-40 bg-[radial-gradient(600px_300px_at_50%_-20%,rgba(77,159,255,0.35),transparent)]" />
              <h2 className="font-display text-3xl md:text-5xl font-bold max-w-3xl mx-auto">
                Built by operators. Free for every district.
              </h2>
              <p className="mt-5 text-steel-300 max-w-xl mx-auto">
                Use the tools, fork the code, and help build the operations layer
                public education should have had all along.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 justify-center">
                <Link href="/tools" className="btn btn-primary">Start with the tools<Arrow /></Link>
                <Link href="/about" className="btn btn-ghost">Read the mission</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ---------------- small pieces ---------------- */

function Stat({ n, label }) {
  return (
    <div className="flex items-baseline gap-2">
      <span className="font-display text-2xl font-bold text-steel-100">{n}</span>
      <span>{label}</span>
    </div>
  );
}

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FloatingStack() {
  const layers = [
    { y: 0, c: "#7CC4FF", d: "0s", label: "Knowledge" },
    { y: 46, c: "#4D9FFF", d: "0.6s", label: "Operations" },
    { y: 92, c: "#2E7BE0", d: "1.2s", label: "Core" },
    { y: 138, c: "#9AA7B8", d: "1.8s", label: "Data" },
  ];
  return (
    <div className="relative h-[420px] w-full">
      <svg viewBox="0 0 360 380" className="w-full h-full overflow-visible">
        {layers.map((l, i) => (
          <g key={i} className="stack-layer" style={{ animationDelay: l.d }}>
            <g transform={`translate(40 ${30 + l.y})`}>
              <path
                d="M140 0 L280 56 L140 112 L0 56 Z"
                fill={l.c}
                opacity={0.16}
                stroke={l.c}
                strokeOpacity="0.6"
              />
              <path
                d="M0 56 L140 112 L140 132 L0 76 Z"
                fill={l.c}
                opacity={0.28}
              />
              <path
                d="M280 56 L140 112 L140 132 L280 76 Z"
                fill={l.c}
                opacity={0.14}
              />
              <text
                x="140"
                y="60"
                textAnchor="middle"
                fontFamily="var(--font-mono)"
                fontSize="13"
                fill="#EAF0F8"
                opacity="0.85"
              >
                {l.label}
              </text>
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}

function Icon({ name }) {
  const common = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" };
  switch (name) {
    case "bus":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="12" rx="2" />
          <path d="M3 11h18M7 17v2M17 17v2M7 8h4" />
          <circle cx="7.5" cy="17.5" r="0.5" /><circle cx="16.5" cy="17.5" r="0.5" />
        </svg>
      );
    case "chart":
      return (
        <svg {...common}>
          <path d="M4 19V5M4 19h16M8 16v-4M12 16V8M16 16v-6" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case "book":
      return (
        <svg {...common}>
          <path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2V5z" />
          <path d="M19 19H6a2 2 0 00-2 2" />
        </svg>
      );
    default:
      return null;
  }
}
