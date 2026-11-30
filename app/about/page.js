import Link from "next/link";
import Reveal from "@/components/Reveal";
import { CHIEFS, OPERATIONS } from "@/lib/stacks";
import { DEMO_URL } from "@/lib/site";

export const metadata = {
  title: "About — Technology Districts Own",
  description:
    "K12 Stack builds free, open operations software that school districts own, control, and shape. Our mission, the stack model, how the stacks map to the cabinet, and where we're going.",
};

const PRINCIPLES = [
  { t: "Districts own it", d: "No license you rent forever. The code is open — fork it, host it, change it. Your data and your systems stay yours." },
  { t: "Built for operations", d: "Finance and purchasing, facilities, rentals, construction, HR, technology, governance and communications. The unglamorous work that keeps schools open every single day." },
  { t: "Integrated, not bolted on", d: "Each stack speaks to the others through shared records and events. One cohesive platform instead of a dozen disconnected vendors and manual workarounds." },
  { t: "Free where it counts", d: "Public dollars are scarce. The tools that help you stretch them shouldn't cost a fortune to access." },
];

const ROLES = ["Clerk", "Specialist", "Manager", "Assistant Director", "Director"];

const LINKS = [
  ["Facility Rental", "approves a booking", "Work Order", "opens the setup work and schedules HVAC"],
  ["Finance and Business Office", "releases a purchase order", "Project Management", "commits it to the project budget"],
  ["Finance and Business Office", "hits a contract limit", "Board and Governance", "adds a board item"],
  ["Human Resource", "records a departure", "Information Technology", "removes the person's access"],
];

const ROADMAP = [
  {
    when: "Live now",
    tone: "live",
    items: [
      "Core Stack: people, org chart, approval paths, settings, bulk import and the audit log",
      "Finance and Business Office, Work Order, Facility Rental and Project Management stacks",
      "Free cloud pilot: sign in with Google, create your district, pick your stacks",
      "A private demo sandbox for every visitor",
    ],
  },
  {
    when: "Next",
    tone: "next",
    items: [
      "Human Resource Stack (CHRO): credentials and renewals, background-check clearances, positions and onboarding",
      "Sign in with Microsoft",
      "Invite your team into your district",
    ],
  },
  {
    when: "After that",
    tone: "later",
    items: [
      "Information Technology Stack (CTO)",
      "Board and Governance Stack (Chief of Staff)",
      "Communications Stack (CCO)",
      "Energy Management and Transportation stacks (COO)",
      "Run it all on a district-owned server",
    ],
  },
  {
    when: "Then",
    tone: "later",
    items: ["The Teaching and Student layer, built on the same Core"],
  },
];

export default function About() {
  return (
    <div className="wrap py-16 md:py-24">
      <Reveal>
        <div className="eyebrow mb-4">The mission</div>
      </Reveal>
      <Reveal delay={60}>
        <h1 className="font-display text-4xl md:text-6xl font-bold max-w-4xl leading-[1.05]">
          School districts deserve technology they{" "}
          <span className="gradient-text">own, control, and shape.</span>
        </h1>
      </Reveal>

      <Reveal delay={140}>
        <div className="mt-10 grid md:grid-cols-2 gap-8 max-w-4xl">
          <p className="text-lg text-steel-200">
            Too many districts run on fragmented software that creates
            inefficiency, drives up cost, and quietly limits what their teams can
            do. Every new tool is another login, another contract, another silo.
          </p>
          <p className="text-lg text-steel-200">
            K12 Stack exists to change that — with integrated, open software that
            streamlines operations through automation, deep integration, and
            AI-assisted decisions. When districts control their technology, they
            spend less on systems and more on{" "}
            <span className="text-steel-100 font-medium">students.</span>
          </p>
        </div>
      </Reveal>

      {/* Principles */}
      <div className="mt-20 grid sm:grid-cols-2 gap-5">
        {PRINCIPLES.map((p, i) => (
          <Reveal key={p.t} delay={i * 70}>
            <div className="panel p-7 h-full">
              <div className="font-mono text-accent text-sm">0{i + 1}</div>
              <h3 className="mt-3 font-display text-2xl font-semibold">{p.t}</h3>
              <p className="mt-2 text-steel-300">{p.d}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* The stack model */}
      <Reveal>
        <div className="mt-24 panel silver-edge p-8 md:p-12">
          <div className="eyebrow mb-4">The stack model</div>
          <h2 className="font-display text-3xl md:text-4xl font-bold max-w-2xl">
            What is a stack?
          </h2>
          <p className="mt-4 text-lg text-steel-300 max-w-3xl">
            A stack is a modular, open software solution that streamlines a real
            process through integration, automation, and AI-assisted
            decision-making — where each component works as part of a single,
            cohesive system. Need a work-order system? Deploy a stack. Need
            facility rentals, project management, an LMS? Deploy a stack. Then
            keep stacking.
          </p>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              ["Knowledge Stack", "Free tools and references you can use today."],
              ["Operations Stack", "The systems that run district operations."],
              ["Teaching & Student", "Instruction and the learner experience."],
              ["Core Stack", "A district-owned layer that deploys it all."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-xl border border-[var(--hairline)] p-4">
                <div className="font-display font-semibold text-steel-100">{t}</div>
                <div className="mt-1 text-sm text-steel-400">{d}</div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* How it maps to the cabinet */}
      <section className="mt-24">
        <Reveal>
          <div className="eyebrow mb-4">How it's organized</div>
        </Reveal>
        <Reveal delay={60}>
          <h2 className="font-display text-3xl md:text-4xl font-bold max-w-3xl">
            One chief per stack. No overlap.
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="mt-4 text-lg text-steel-300 max-w-3xl">
            K12 Stack mirrors the cabinet. Six chiefs report to the Superintendent. Each chief owns
            their stacks, each stack owns its departments, and no two stacks share a screen or a
            department. Inside every department, people hold one of five roles, and the server
            checks every approval against them.
          </p>
        </Reveal>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CHIEFS.map((c, i) => (
            <Reveal key={c.id} delay={(i % 3) * 70}>
              <div className="panel p-6 h-full">
                <div className="flex items-center gap-2">
                  {c.short !== c.title && (
                    <span className="text-xs font-mono text-steel-300 border border-[var(--hairline)] rounded-full px-2 py-0.5">{c.short}</span>
                  )}
                  <span className="font-display font-semibold text-steel-100">{c.title}</span>
                </div>
                <ul className="mt-4 space-y-2">
                  {OPERATIONS.filter((s) => s.chief === c.id).map((s) => (
                    <li key={s.id} className="flex items-center justify-between gap-3 text-sm">
                      <span className="text-steel-200">{s.name}</span>
                      <span className={`pill ${s.live ? "pill-live" : "pill-progress"}`}>{s.live ? "Live" : "Coming soon"}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid lg:grid-cols-2 gap-4">
          <Reveal>
            <div className="rounded-xl border border-[var(--hairline)] p-6 h-full">
              <div className="font-display font-semibold text-steel-100">Inside every department</div>
              <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
                {ROLES.map((r, i) => (
                  <span key={r} className="flex items-center gap-2">
                    <span className="rounded-full border border-accent/40 text-accent-400 bg-accent/10 px-3 py-1">{r}</span>
                    {i < ROLES.length - 1 && <span className="text-steel-400">›</span>}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm text-steel-400">
                Clerks enter records. Specialists correct them. Managers and above approve within a
                limit. Directors staff the department. Nobody approves their own work, and the System
                Architect who sets everything up never approves anything.
              </p>
            </div>
          </Reveal>
          <Reveal delay={70}>
            <div className="rounded-xl border border-[var(--hairline)] p-6 h-full">
              <div className="font-display font-semibold text-steel-100">How stacks work together</div>
              <p className="mt-2 text-sm text-steel-400">
                Stacks never reach into each other. One publishes an event; the stack that cares
                acts on it, under the same rules and audit log.
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {LINKS.map(([from, what, to, does]) => (
                  <li key={from + to} className="text-steel-300">
                    When <span className="text-steel-100">{from}</span> {what},{" "}
                    <span className="text-steel-100">{to}</span> {does}.
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Where we're going */}
      <section className="mt-24">
        <Reveal>
          <div className="eyebrow mb-4">Where we're going</div>
        </Reveal>
        <Reveal delay={60}>
          <h2 className="font-display text-3xl md:text-4xl font-bold max-w-3xl">
            Every chief gets a stack. Then the classroom.
          </h2>
        </Reveal>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ROADMAP.map((p, i) => (
            <Reveal key={p.when} delay={i * 70}>
              <div className={`h-full p-6 ${p.tone === "live" ? "panel silver-edge" : "rounded-xl border border-[var(--hairline)]"}`}>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-accent text-sm">0{i + 1}</span>
                  <span className="font-display font-semibold text-steel-100">{p.when}</span>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-steel-300 list-disc pl-4">
                  {p.items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-6 text-sm text-steel-400 max-w-3xl">
            Order, not dates. Founding districts shape what comes next, so if your district needs a
            stack sooner, tell us.
          </p>
        </Reveal>
        <Reveal>
          <div className="mt-10 panel p-6 max-w-3xl">
            <div className="eyebrow mb-2">Who runs K12 Stack</div>
            <p className="text-steel-200">
              K12 Stack is operated by OWNER: [legal name of the operator]. OWNER: [one or two sentences on who built it and why].
            </p>
            <p className="mt-3 text-sm text-steel-400">
              Contact: OWNER: [name and title] · hello@k12stack.org · Security: security@k12stack.org · OWNER: [postal address]
            </p>
          </div>
        </Reveal>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/stacks" className="btn btn-primary">See the Stackverse</Link>
          <a href={`${DEMO_URL}/#/start`} className="btn btn-ghost">Start a free pilot</a>
          <Link href="/tools" className="btn btn-ghost">Use the free tools</Link>
        </div>
      </section>
    </div>
  );
}
