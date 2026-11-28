import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { DEMO_URL } from "@/lib/site";
import {
  MotionRoot,
  Hero,
  FlowScene,
  RulesReplay,
  Showcases,
  MissionReveal,
  NextLayers,
} from "@/components/home/Scenes";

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
    t: "Your district decides who runs each part",
    d: "Every district is organized differently. Assign each stack to the department that runs that work, and change it whenever your organization changes.",
  },
  {
    t: "What one district builds, every district gets",
    d: "Improvements are shared. A fix made for one district's workflow is available to the next one free.",
  },
];

export default function Home() {
  return (
    <MotionRoot>
      <Hero />

      {/* The problem */}
      <section className="py-20 md:py-28">
        <div className="wrap">
          <div className="mb-12 grid items-end gap-6 md:grid-cols-2">
            <h2 className="text-4xl font-bold leading-tight tracking-[-0.02em] text-fg md:text-5xl">
              Districts pay too much for software they don&rsquo;t control.
            </h2>
            <p className="text-lg text-fg-secondary">
              The work that keeps schools open (paying vendors, fixing buildings, renting gyms,
              building new campuses) runs on fragmented, rented systems. That costs money, time and
              trust.
            </p>
          </div>
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {PROBLEMS.map((p) => (
              <div key={p.t} className="border-t border-line pt-6">
                <h3 className="text-xl font-semibold text-fg">{p.t}</h3>
                <p className="mt-2 text-fg-secondary">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FlowScene />
      <RulesReplay />
      <Showcases />
      <MissionReveal />

      {/* What we believe */}
      <section className="py-20 md:py-28">
        <div className="wrap">
          <h2 className="mb-12 max-w-3xl text-4xl font-bold leading-tight tracking-[-0.02em] text-fg md:text-5xl">
            Four commitments behind every line of code.
          </h2>
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {BELIEFS.map((b) => (
              <div key={b.t} className="border-t border-line pt-6">
                <h3 className="text-2xl font-semibold text-fg">{b.t}</h3>
                <p className="mt-2 text-fg-secondary">{b.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <NextLayers />

      {/* Call to action */}
      <section className="pb-28">
        <div className="wrap">
          <div className="rounded-md border border-line bg-surface-subtle p-10 text-center md:p-16">
            <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-tight tracking-[-0.02em] text-fg md:text-5xl">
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
        </div>
      </section>
    </MotionRoot>
  );
}
