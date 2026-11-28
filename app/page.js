import Link from "next/link";
import HeroCanvas from "@/components/HeroCanvas";
import Reveal from "@/components/Reveal";
import { DEMO_URL } from "@/lib/site";

const PROBLEMS = [
  {
    t: "Rented, not owned",
    d: "Most districts lease their operations software year after year. Prices rise, contracts renew, and the district never owns what it pays for.",
  },
  {
    t: "A dozen systems that don't talk",
    d: "Purchasing, finance, maintenance, rentals, construction and HR each live in a separate product. Staff re-key the same data and reconcile it by hand.",
  },
  {
    t: "Rules enforced by memory",
    d: "Procurement thresholds, approval limits and separation of duties depend on people catching mistakes, and audit findings show up after the money is spent.",
  },
  {
    t: "Data locked in someone else's system",
    d: "Your records sit in a vendor's format on a vendor's server. Leaving means a costly migration, so districts stay.",
  },
];

const BELIEFS = [
  {
    t: "Districts should own their systems",
    d: "Open code the district can run, change and keep. No per-seat license and no lock-in. The data stays the district's.",
  },
  {
    t: "Built by the people who run operations",
    d: "Designed by school operations leaders around the work as it really happens: the approvals, the audits and the board meeting.",
  },
  {
    t: "The rules belong in the system",
    d: "Approval limits, separation of duties, Texas procurement and construction law, and a tamper-evident audit log are built into every screen.",
  },
  {
    t: "What one district builds, every district gets",
    d: "Improvements are shared. A fix made for one district's workflow is available to the next one free.",
  },
];

const STEPS = [
  {
    n: "01",
    t: "Start with Core",
    d: "One foundation for people, the org chart, approval paths, settings and the audit log. Set it up once and every stack uses it.",
  },
  {
    n: "02",
    t: "Add the stacks you need",
    d: "Finance and business office (with purchasing), maintenance, facility rentals, capital projects and human resources. Your district decides who runs each one, and every stack shares Core's records and rules.",
  },
  {
    n: "03",
    t: "Run it where you choose",
    d: "In the cloud for a pilot, or on the district's own server so student and staff records stay behind the district firewall.",
  },
];

// What each stack does. The district, not the site, decides who owns each one.
const AUDIENCE = [
  { r: "Core", d: "People, the org chart, approval paths, settings and the audit log that every stack shares." },
  { r: "Finance and Business Office", d: "Purchasing checked against contracts and budget, three-way match, payment runs and the ledger." },
  { r: "Work Orders", d: "Maintenance requests, preventive maintenance, inspections and campus health." },
  { r: "Facility Rentals", d: "Community use requests, insurance, fees and payments, with setup work orders sent to maintenance." },
  { r: "Capital Projects", d: "The bond program from voter authorization to closeout, with a public dashboard." },
  { r: "Human Resources", d: "Positions, credentials, clearances, pay rates and onboarding on one employee record." },
  { r: "Coming next", d: "Energy, Transportation, Information Technology, Board and Governance, and Communications." },
  { r: "Board and community", d: "A public bond dashboard and monthly reports that show where the money went." },
];

export default function Home() {
  return (
    <>
      {/* ---------------- HERO: the mission ---------------- */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <HeroCanvas />
        </div>
        <div className="wrap pt-20 pb-24 md:pt-28 md:pb-32 grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
          <div>
            <Reveal>
              <div className="eyebrow mb-5">Open software for public schools</div>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="font-display text-[clamp(2.6rem,6vw,4.6rem)] font-extrabold leading-[1.02]">
                Invest in <span className="gradient-text">students</span>,
                <br /> not systems.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 text-lg text-steel-300 max-w-xl">
                K12 Stack is building the operations software public education should have had all
                along: open, integrated and owned by the districts that use it. Every dollar a
                district stops spending on licenses is a dollar it can spend on students.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/stacks" className="btn btn-primary">
                  See it working
                  <Arrow />
                </Link>
                <Link href="/about" className="btn btn-ghost">
                  Read the mission
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} className="hidden lg:block">
            <FloatingStack />
          </Reveal>
        </div>
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[var(--hairline-strong)] to-transparent" />
      </section>

      {/* ---------------- THE PROBLEM ---------------- */}
      <section className="py-20 md:py-28">
        <div className="wrap">
          <Reveal>
            <div className="eyebrow mb-4">Why we exist</div>
          </Reveal>
          <Reveal delay={60}>
            <div className="grid md:grid-cols-[1fr_1fr] gap-6 items-end mb-12">
              <h2 className="font-display text-4xl md:text-5xl font-bold">
                Districts pay too much for software they don&rsquo;t control.
              </h2>
              <p className="text-steel-300">
                The work that keeps schools open (paying vendors, fixing buildings, renting gyms,
                building new campuses) runs on fragmented, rented systems. That costs money, time
                and trust.
              </p>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-5">
            {PROBLEMS.map((p, i) => (
              <Reveal key={p.t} delay={i * 70}>
                <div className="panel p-7 h-full">
                  <h3 className="font-display text-xl font-semibold">{p.t}</h3>
                  <p className="mt-2 text-steel-300">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- MISSION STATEMENT ---------------- */}
      <section className="py-16 md:py-24 border-y border-[var(--hairline)] bg-ink-950/40">
        <div className="wrap">
          <Reveal>
            <div className="max-w-4xl mx-auto text-center">
              <div className="eyebrow mb-6">Our mission</div>
              <p className="font-display text-3xl md:text-5xl font-bold leading-[1.15]">
                Give every school district technology it{" "}
                <span className="gradient-text">owns, controls and shapes</span>, so more of
                every public dollar reaches the classroom.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- WHAT WE BELIEVE ---------------- */}
      <section className="py-20 md:py-28">
        <div className="wrap">
          <Reveal>
            <div className="eyebrow mb-4">What we believe</div>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="font-display text-4xl md:text-5xl font-bold max-w-3xl mb-12">
              Four commitments behind every line of code.
            </h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-5">
            {BELIEFS.map((b, i) => (
              <Reveal key={b.t} delay={i * 70}>
                <div className="panel silver-edge p-7 h-full">
                  <div className="font-mono text-accent text-sm">0{i + 1}</div>
                  <h3 className="mt-3 font-display text-2xl font-semibold">{b.t}</h3>
                  <p className="mt-2 text-steel-300">{b.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- HOW IT WORKS ---------------- */}
      <section className="py-16 md:py-24 border-y border-[var(--hairline)] bg-ink-950/40">
        <div className="wrap">
          <Reveal>
            <div className="eyebrow mb-4">How it works</div>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="font-display text-4xl md:text-5xl font-bold max-w-3xl mb-12">
              Just keep stacking.
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-5">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 80}>
                <div className="panel p-7 h-full">
                  <div className="font-mono text-accent text-sm">{s.n}</div>
                  <h3 className="mt-3 font-display text-2xl font-semibold">{s.t}</h3>
                  <p className="mt-2 text-steel-300">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <div className="mt-10">
              <Link href="/stacks" className="btn btn-ghost">
                Explore the Stackverse
                <Arrow />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- THE STACKS ---------------- */}
      <section className="py-20 md:py-28">
        <div className="wrap">
          <Reveal>
            <div className="eyebrow mb-4">What each stack does</div>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="font-display text-4xl md:text-5xl font-bold max-w-3xl mb-12">
              One platform. Your district decides who runs each part.
            </h2>
            <p className="-mt-8 mb-12 text-steel-300 max-w-2xl">
              Every district is organized differently. Assign each stack to the
              department that runs that work, and change it whenever your
              organization changes.
            </p>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {AUDIENCE.map((a, i) => (
              <Reveal key={a.r} delay={(i % 4) * 70}>
                <div className="rounded-xl border border-[var(--hairline)] p-6 h-full">
                  <div className="font-display text-lg font-semibold text-steel-100">{a.r}</div>
                  <p className="mt-1.5 text-steel-300">{a.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="pb-28">
        <div className="wrap">
          <Reveal>
            <div className="panel silver-edge p-10 md:p-16 text-center relative overflow-hidden">
              <div className="absolute inset-0 -z-10 opacity-40 bg-[radial-gradient(600px_300px_at_50%_-20%,rgba(77,159,255,0.35),transparent)]" />
              <h2 className="font-display text-3xl md:text-5xl font-bold max-w-3xl mx-auto">
                Built by operators. Owned by districts.
              </h2>
              <p className="mt-5 text-steel-300 max-w-xl mx-auto">
                We are looking for founding districts to pilot the stacks, shape what comes next and
                share what they build.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 justify-center">
                <Link href="/contact" className="btn btn-primary">Become a founding district<Arrow /></Link>
                <a href={`${DEMO_URL}/#/start`} className="btn btn-ghost">Start a free pilot</a>
                <Link href="/stacks" className="btn btn-ghost">Try the live demo</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ---------------- small pieces ---------------- */

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FloatingStack() {
  const layers = [
    { y: 0, c: "#7CC4FF", d: "0s", label: "Teaching & Student" },
    { y: 46, c: "#4D9FFF", d: "0.6s", label: "Operations" },
    { y: 92, c: "#2E7BE0", d: "1.2s", label: "Core" },
    { y: 138, c: "#9AA7B8", d: "1.8s", label: "Your data" },
  ];
  return (
    <div className="relative h-[420px] w-full">
      <svg viewBox="0 0 360 380" className="w-full h-full overflow-visible">
        {layers.map((l, i) => (
          <g key={i} className="stack-layer" style={{ animationDelay: l.d }}>
            <g transform={`translate(40 ${30 + l.y})`}>
              <path d="M140 0 L280 56 L140 112 L0 56 Z" fill={l.c} opacity={0.16} stroke={l.c} strokeOpacity="0.6" />
              <path d="M0 56 L140 112 L140 132 L0 76 Z" fill={l.c} opacity={0.28} />
              <path d="M280 56 L140 112 L140 132 L280 76 Z" fill={l.c} opacity={0.14} />
              <text x="140" y="60" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="13" fill="#EAF0F8" opacity="0.85">
                {l.label}
              </text>
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}
