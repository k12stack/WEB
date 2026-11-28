import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import StackDiagram from "@/components/StackDiagram";
import { buttonVariants } from "@/components/ui/button";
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
    n: "1",
    t: "Start with Core",
    d: "One foundation for people, the org chart, approval paths, settings and the audit log. Set it up once and every stack uses it.",
  },
  {
    n: "2",
    t: "Add the stacks you need",
    d: "Finance and business office (with purchasing), maintenance, facility rentals, capital projects and human resources. Your district decides who runs each one, and every stack shares Core's records and rules.",
  },
  {
    n: "3",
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
      {/* Hero: the mission, with the stack itself as the picture */}
      <section className="border-b border-line">
        <div className="wrap grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="mb-5 text-[15px] font-semibold text-brand">Open software for public schools</p>
            <h1 className="text-[clamp(2.5rem,6vw,4rem)] font-bold leading-[1.04] tracking-[-0.02em] text-fg">
              Invest in students,
              <br /> not systems.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-fg-secondary">
              K12 Stack is building the operations software public education should have had all
              along: open, integrated and owned by the districts that use it. Every dollar a
              district stops spending on licenses is a dollar it can spend on students.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/stacks" className={buttonVariants({ size: "lg" })}>
                See it working
                <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <Link href="/about" className={buttonVariants({ variant: "secondary", size: "lg" })}>
                Read the mission
              </Link>
            </div>
          </div>
          <StackDiagram />
        </div>
      </section>

      {/* The problem */}
      <section className="py-20 md:py-28">
        <div className="wrap">
          <div className="mb-12 grid items-end gap-6 md:grid-cols-2">
            <h2 className="text-4xl font-bold leading-tight tracking-[-0.015em] text-fg md:text-5xl">
              Districts pay too much for software they don&rsquo;t control.
            </h2>
            <p className="text-fg-secondary">
              The work that keeps schools open (paying vendors, fixing buildings, renting gyms,
              building new campuses) runs on fragmented, rented systems. That costs money, time
              and trust.
            </p>
          </div>
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {PROBLEMS.map((p) => (
              <div key={p.t} className="h-full border-t border-line pt-6">
                <h3 className="text-xl font-semibold text-fg">{p.t}</h3>
                <p className="mt-2 text-fg-secondary">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission statement */}
      <section className="border-y border-line bg-surface-subtle py-16 md:py-24">
        <div className="wrap">
          <p className="mx-auto max-w-4xl text-center text-3xl font-bold leading-[1.2] tracking-[-0.015em] text-fg md:text-5xl">
            Give every school district technology it owns, controls and shapes, so more of every
            public dollar reaches the classroom.
          </p>
        </div>
      </section>

      {/* What we believe */}
      <section className="py-20 md:py-28">
        <div className="wrap">
          <h2 className="mb-12 max-w-3xl text-4xl font-bold leading-tight tracking-[-0.015em] text-fg md:text-5xl">
            Four commitments behind every line of code.
          </h2>
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {BELIEFS.map((b) => (
              <div key={b.t} className="h-full border-t border-line pt-6">
                <h3 className="text-2xl font-semibold text-fg">{b.t}</h3>
                <p className="mt-2 text-fg-secondary">{b.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works: a real sequence, so the steps are numbered */}
      <section className="border-y border-line bg-surface-subtle py-16 md:py-24">
        <div className="wrap">
          <h2 className="mb-12 max-w-3xl text-4xl font-bold leading-tight tracking-[-0.015em] text-fg md:text-5xl">
            Just keep stacking.
          </h2>
          <ol className="grid gap-x-10 gap-y-8 md:grid-cols-3">
            {STEPS.map((s) => (
              <li key={s.n} className="h-full border-t border-line pt-6">
                <div className="text-sm font-semibold text-fg-muted">Step {s.n}</div>
                <h3 className="mt-2 text-2xl font-semibold text-fg">{s.t}</h3>
                <p className="mt-2 text-fg-secondary">{s.d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <Link href="/stacks" className={buttonVariants({ variant: "secondary" })}>
              Explore the stacks
              <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* The stacks */}
      <section className="py-20 md:py-28">
        <div className="wrap">
          <h2 className="max-w-3xl text-4xl font-bold leading-tight tracking-[-0.015em] text-fg md:text-5xl">
            One platform. Your district decides who runs each part.
          </h2>
          <p className="mb-12 mt-4 max-w-2xl text-fg-secondary">
            Every district is organized differently. Assign each stack to the department that runs
            that work, and change it whenever your organization changes.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCE.map((a) => (
              <div key={a.r} className="h-full rounded-md border border-line bg-surface p-6">
                <h3 className="text-lg font-semibold text-fg">{a.r}</h3>
                <p className="mt-1.5 text-fg-secondary">{a.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="pb-28">
        <div className="wrap">
          <Reveal>
            <div className="rounded-md border border-line bg-surface-subtle p-10 text-center md:p-16">
              <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-tight tracking-[-0.015em] text-fg md:text-5xl">
                Built by operators. Owned by districts.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-fg-secondary">
                We are looking for founding districts to pilot the stacks, shape what comes next and
                share what they build.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link href="/contact" className={buttonVariants({ size: "lg" })}>
                  Become a founding district
                </Link>
                <a href={`${DEMO_URL}/#/start`} className={buttonVariants({ variant: "secondary", size: "lg" })}>
                  Start a free pilot
                </a>
                <Link href="/stacks" className={buttonVariants({ variant: "ghost", size: "lg" })}>
                  Try the live demo
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
