"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  MotionConfig,
  animate,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowRight, Check, Loader2, OctagonX } from "lucide-react";
import AppWindow from "@/components/home/AppWindow";
import { buttonVariants } from "@/components/ui/button";

const EASE = [0.22, 1, 0.36, 1];

// Every scene honors the reduced-motion setting: transforms are skipped and
// content is shown in its final state.
export function MotionRoot({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/* ------------------------------------------------------------------ */
/* Hero: three real windows rise fanned open in a tilted stack, then   */
/* flatten and close into one system as the page scrolls.              */
/* ------------------------------------------------------------------ */
const HERO_LAYERS = [
  { screen: "core", label: "Core", rest: "-46%", open: "-12%", scale: 0.9 },
  { screen: "finance", label: "Finance and Business Office", rest: "-23%", open: "-6%", scale: 0.95 },
  { screen: "capital", label: "Capital Projects", rest: "0%", open: "0%", scale: 1 },
];

function HeroLayer({ layer, i, progress, reduce }) {
  const y = useTransform(progress, [0, 0.55], [layer.rest, layer.open]);
  const front = i === HERO_LAYERS.length - 1;
  return (
    <motion.div
      className={front ? "relative" : "absolute inset-x-0 top-0"}
      style={{ y: reduce ? layer.open : y, scale: layer.scale, zIndex: i, transformOrigin: "50% 0%" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 90 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.45 + i * 0.15, ease: EASE }}
      >
        <AppWindow screen={layer.screen} priority={front} />
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const tilt = useTransform(scrollYProgress, [0, 0.55], [20, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.55], [0.92, 1]);

  return (
    <section ref={ref} className="relative overflow-hidden border-b border-line">
      <div className="wrap pt-12 text-center md:pt-16">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="text-[15px] font-semibold text-brand"
        >
          Open operations software for public schools
        </motion.p>
        <h1 className="mx-auto mt-4 max-w-4xl text-[clamp(2.75rem,6.4vw,4.75rem)] font-bold leading-[1.02] tracking-[-0.03em] text-fg">
          {["Invest in students,", "not systems."].map((line, i) => (
            <span key={line} className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: EASE }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: EASE }}
          className="mx-auto mt-5 max-w-2xl text-lg text-fg-secondary md:text-xl"
        >
          One district-owned system for the work that keeps schools open: purchasing, maintenance,
          facility rentals, bond construction and HR, all on the same people, rules and records.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          <Link href="/stacks" className={buttonVariants({ size: "lg" })}>
            See it working
            <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
          </Link>
          <Link href="/about" className={buttonVariants({ variant: "secondary", size: "lg" })}>
            Read the mission
          </Link>
        </motion.div>
      </div>

      {/* The stack: separate systems fanned open, closing into one as the page scrolls */}
      <div className="wrap relative mt-6 pb-16 md:mt-8 md:pb-24" style={{ perspective: "1800px" }}>
        <div className="mx-auto max-w-[1000px]" style={{ paddingTop: "21%" }}>
          <motion.div
            className="relative"
            style={reduce ? undefined : { rotateX: tilt, scale, transformOrigin: "50% 100%" }}
          >
            {HERO_LAYERS.map((layer, i) => (
              <HeroLayer key={layer.screen} layer={layer} i={i} progress={scrollYProgress} reduce={reduce} />
            ))}
          </motion.div>
        </div>
        <ul className="mx-auto mt-10 flex max-w-[1000px] flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-fg-muted">
          {HERO_LAYERS.map((l) => (
            <li key={l.label} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              {l.label}
            </li>
          ))}
          <li>Real screens from the live demo district</li>
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* One record, every stack: a pinned scene that walks one real flow.   */
/* ------------------------------------------------------------------ */
const FLOW = [
  {
    screen: "core",
    stack: "Core",
    title: "Set the district up once.",
    body: "People, departments and approval rules live in Core. The demo district has 51 approval rules, with spending limits and no self-approval, and every stack uses them.",
  },
  {
    screen: "rentals",
    stack: "Facility Rentals",
    title: "A community group books the gym.",
    body: "Insurance is verified, published rates apply by rate class, and district use comes first under policy GKD(LOCAL).",
  },
  {
    screen: "workOrders",
    stack: "Work Orders",
    title: "Setup goes to Maintenance on its own.",
    body: "The approved rental sends a setup work order automatically. Its deadline comes from priority, and overdue work escalates every hour.",
  },
  {
    screen: "audit",
    stack: "Audit log",
    title: "Every step is on the record.",
    body: "Every change and every refusal is written to a hash chain. Altering any past row breaks every row after it.",
  },
];

export function FlowScene() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(FLOW.length - 1, Math.floor(v * FLOW.length)));
  });

  const intro = (
    <div className="max-w-2xl">
      <h2 className="text-4xl font-bold leading-tight tracking-[-0.02em] text-fg md:text-5xl">
        One record, every stack.
      </h2>
      <p className="mt-4 text-lg text-fg-secondary">
        The stacks don't pass spreadsheets to each other. They share Core's people, rules and
        events, so one action carries through the district.
      </p>
    </div>
  );

  if (reduce) {
    return (
      <section className="bg-surface-subtle py-20 md:py-28">
        <div className="wrap">
          {intro}
          <ol className="mt-12 grid gap-12">
            {FLOW.map((s) => (
              <li key={s.stack} className="grid items-center gap-6 md:grid-cols-[0.8fr_1.2fr]">
                <div>
                  <div className="text-sm font-semibold text-brand">{s.stack}</div>
                  <h3 className="mt-1 text-2xl font-semibold text-fg">{s.title}</h3>
                  <p className="mt-2 text-fg-secondary">{s.body}</p>
                </div>
                <AppWindow screen={s.screen} sizes="(min-width: 768px) 640px, 170vw" />
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative bg-surface-subtle" style={{ height: `${FLOW.length * 90 + 40}vh` }}>
      <div className="sticky top-16 flex h-[calc(100svh-4rem)] flex-col justify-center overflow-hidden">
        <div className="wrap w-full">
          {intro}
          <div className="mt-8 grid items-center gap-8 md:mt-12 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
            <ol className="order-2 md:order-1">
              {FLOW.map((s, i) => (
                <li
                  key={s.stack}
                  className={`border-l-2 py-3 pl-5 transition-colors duration-300 ${
                    i === active ? "border-brand" : "border-line"
                  } ${i === active ? "" : "hidden md:block"}`}
                >
                  <div className={`text-sm font-semibold ${i === active ? "text-brand" : "text-fg-muted"}`}>
                    {s.stack}
                  </div>
                  <h3 className={`mt-0.5 text-xl font-semibold transition-colors ${i === active ? "text-fg" : "text-fg-muted"}`}>
                    {s.title}
                  </h3>
                  <motion.div
                    initial={false}
                    animate={{ height: i === active ? "auto" : 0, opacity: i === active ? 1 : 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <p className="pt-1.5 text-[15px] text-fg-secondary">{s.body}</p>
                  </motion.div>
                </li>
              ))}
            </ol>
            <div className="relative order-1 md:order-2">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={FLOW[active].screen}
                  initial={{ opacity: 0, y: 40, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -30, scale: 0.98 }}
                  transition={{ duration: 0.55, ease: EASE }}
                >
                  <AppWindow screen={FLOW[active].screen} sizes="(min-width: 768px) 640px, 170vw" />
                </motion.div>
              </AnimatePresence>
              <div className="mt-5 h-0.5 w-full overflow-hidden rounded-full bg-line" aria-hidden="true">
                <motion.div className="h-full bg-brand" style={{ width: bar }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* The rules run themselves: replay real demo requisitions.            */
/* ------------------------------------------------------------------ */
const REQS = [
  {
    id: "REQ-1045",
    what: "Custodial chemicals, quarterly order",
    vendor: "Bayou Janitorial Products",
    amount: "$6,300",
    checks: [
      { ok: true, note: "Cooperative contract, board-approved. $133,700.00 left after this purchase." },
      { ok: true, note: "Covered by the contract." },
      { ok: true, note: "Budget available in custodial supplies." },
    ],
    result: { tone: "pending", text: "Sent for approval" },
  },
  {
    id: "REQ-1046",
    what: "Classroom supplies, spring order",
    vendor: "Lone Star School Supply",
    amount: "$52,000",
    checks: [
      { ok: false, note: "$48,000.00 left of the $450,000 board-approved limit. The board must raise the limit or the district must rebid." },
    ],
    result: { tone: "stop", text: "Stopped: over contract limit" },
  },
  {
    id: "REQ-1052",
    what: "Chiller CH-1 compressor overhaul",
    vendor: "Coastal HVAC Supply",
    amount: "$41,000",
    checks: [
      { ok: true, note: "Cooperative contract, board-approved. $151,580.00 left after this purchase." },
      { ok: true, note: "Covered by the contract." },
      { ok: true, note: "Budget available in HVAC repair parts." },
    ],
    result: { tone: "ok", text: "Purchase order issued" },
  },
];
const CHECK_NAMES = ["Contract with room left", "Competitive threshold (TEC 44.031)", "Budget available"];

export function RulesReplay() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const [sel, setSel] = useState(1);
  const [step, setStep] = useState(0);
  const req = REQS[sel];
  const done = step > req.checks.length;

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setStep(req.checks.length + 1);
      return;
    }
    setStep(0);
    const timers = [];
    for (let i = 1; i <= req.checks.length + 1; i++) timers.push(setTimeout(() => setStep(i), i * 650));
    return () => timers.forEach(clearTimeout);
  }, [sel, inView, reduce, req.checks.length]);

  const tone = {
    ok: "bg-success/10 text-success",
    pending: "bg-brand-subtle text-brand",
    stop: "bg-danger/10 text-danger",
  }[req.result.tone];

  return (
    <section className="py-20 md:py-28">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <h2 className="text-4xl font-bold leading-tight tracking-[-0.02em] text-fg md:text-5xl">
            The rules run themselves.
          </h2>
          <p className="mt-4 text-lg text-fg-secondary">
            Every requisition runs three checks, in order, before a person ever sees it. When one
            fails, the system says exactly why and what has to happen next.
          </p>
          <p className="mt-6 text-sm font-semibold text-fg-muted">Replay a real request from the demo district</p>
          <div className="mt-3 flex flex-wrap gap-2" role="tablist" aria-label="Demo requisitions">
            {REQS.map((r, i) => (
              <button
                key={r.id}
                role="tab"
                aria-selected={i === sel}
                onClick={() => setSel(i)}
                className={`rounded-sm border px-3 py-2 text-left text-sm transition-colors ${
                  i === sel ? "border-brand bg-brand-subtle text-fg" : "border-line bg-surface text-fg-secondary hover:border-line-strong"
                }`}
              >
                <span className="block font-semibold">{r.id}</span>
                <span className="block text-fg-muted">{r.amount}</span>
              </button>
            ))}
          </div>
        </div>

        <div ref={ref} className="rounded-md border border-line bg-surface p-6 shadow-window md:p-8" aria-live="polite">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <div className="text-sm font-semibold text-fg-muted">{req.id}</div>
              <div className="mt-1 text-xl font-semibold text-fg">{req.what}</div>
              <div className="text-sm text-fg-muted">{req.vendor}</div>
            </div>
            <div className="tabular text-2xl font-bold text-fg">{req.amount}</div>
          </div>
          <ol className="mt-6 divide-y divide-line border-y border-line">
            {CHECK_NAMES.map((name, i) => {
              const c = req.checks[i];
              const state = !c ? "skipped" : step > i + 1 || (step === i + 1 && done) ? "done" : step === i + 1 ? "running" : step > i ? "done" : "waiting";
              const shown = c && step >= i + 1;
              return (
                <li key={name} className="flex gap-4 py-4">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center" aria-hidden="true">
                    {!c ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-line-strong" />
                    ) : !shown ? (
                      <Loader2 size={18} className={`text-fg-muted ${step === i ? "animate-spin" : "opacity-40"}`} />
                    ) : c.ok ? (
                      <motion.span initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex h-6 w-6 items-center justify-center rounded-full bg-success text-white">
                        <Check size={14} strokeWidth={3} />
                      </motion.span>
                    ) : (
                      <motion.span initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-danger">
                        <OctagonX size={22} strokeWidth={1.75} />
                      </motion.span>
                    )}
                  </span>
                  <div className="min-w-0">
                    <div className={`font-semibold ${c ? "text-fg" : "text-fg-muted"}`}>{name}</div>
                    <div className="text-[15px] text-fg-secondary">
                      {!c ? "Not run. The request already stopped." : shown ? c.note : state === "waiting" ? "Waiting" : "Checking"}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="mt-5 h-8">
            <AnimatePresence>
              {done && (
                <motion.span
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`inline-flex items-center rounded-full px-3 py-1.5 text-sm font-semibold ${tone}`}
                >
                  {req.result.text}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Stack showcases: real screens with parallax and figures that count. */
/* ------------------------------------------------------------------ */
function CountUp({ value, prefix = "", suffix = "", decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const fmt = (n) => `${prefix}${n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
  const [text, setText] = useState(fmt(value));
  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, { duration: 1.4, ease: EASE, onUpdate: (n) => setText(fmt(n)) });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, value]);
  return (
    <span ref={ref} className="tabular">
      {text}
    </span>
  );
}

function Parallax({ children, distance = 60, className = "" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  return (
    <motion.div ref={ref} style={reduce ? undefined : { y }} className={className}>
      {children}
    </motion.div>
  );
}

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function Figure({ children, label }) {
  return (
    <div className="border-t border-line pt-3">
      <div className="text-2xl font-bold tracking-[-0.02em] text-fg sm:text-3xl md:text-4xl">{children}</div>
      <div className="mt-1 text-sm text-fg-muted">{label}</div>
    </div>
  );
}

export function Showcases() {
  return (
    <>
      {/* Facilities: full-width window under a wide headline */}
      <section className="overflow-hidden border-t border-line py-20 md:py-28">
        <div className="wrap">
          <Reveal className="grid gap-6 md:grid-cols-2 md:items-end">
            <div>
              <div className="text-[15px] font-semibold text-brand">Facilities and maintenance</div>
              <h2 className="mt-2 text-4xl font-bold leading-tight tracking-[-0.02em] text-fg md:text-5xl">
                Every building, every deadline, in one view.
              </h2>
            </div>
            <p className="text-lg text-fg-secondary">
              Work orders carry response deadlines set by priority, preventive maintenance and
              inspections come due on their own, and every campus gets a facility condition score.
            </p>
          </Reveal>
          <Parallax distance={40} className="mt-12">
            <AppWindow screen="workOrders" />
          </Parallax>
          <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
            <Figure label="Open work orders"><CountUp value={27} /></Figure>
            <Figure label="Emergency and high priority"><CountUp value={8} /></Figure>
            <Figure label="Past deadline, escalating"><CountUp value={10} /></Figure>
            <Figure label="Campuses scored for condition"><CountUp value={5} /></Figure>
          </div>
        </div>
      </section>

      {/* Finance: split, window bleeds off the right edge */}
      <section className="overflow-hidden bg-surface-subtle py-20 md:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <Reveal>
            <div className="text-[15px] font-semibold text-brand">Finance and business office</div>
            <h2 className="mt-2 text-4xl font-bold leading-tight tracking-[-0.02em] text-fg md:text-5xl">
              Purchasing that checks itself against the law.
            </h2>
            <p className="mt-4 text-lg text-fg-secondary">
              Requisitions, purchase orders, contracts, three-way match, payment runs and the general
              ledger in one place, under Texas procurement law and FASRG.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6">
              <Figure label="Operating budget"><CountUp value={2.2} prefix="$" suffix="M" decimals={1} /></Figure>
              <Figure label="Invoices needing action"><CountUp value={6} /></Figure>
            </div>
          </Reveal>
          <Parallax distance={50} className="lg:-mr-48 xl:-mr-72">
            <AppWindow screen="finance" sizes="(min-width: 1024px) 900px, 170vw" />
          </Parallax>
        </div>
      </section>

      {/* Capital projects: the numbers lead, the window sits beneath */}
      <section className="overflow-hidden py-20 md:py-28">
        <div className="wrap">
          <Reveal className="mx-auto max-w-3xl text-center">
            <div className="text-[15px] font-semibold text-brand">Capital projects and bonds</div>
            <h2 className="mt-2 text-4xl font-bold leading-tight tracking-[-0.02em] text-fg md:text-5xl">
              Show voters where the bond money went.
            </h2>
            <p className="mt-4 text-lg text-fg-secondary">
              From authorization to closeout, by proposition: budgets by cost code, change orders
              under the 25 percent rule, pay applications with retainage, and a public dashboard.
            </p>
          </Reveal>
          <div className="mx-auto mt-12 grid max-w-3xl grid-cols-3 gap-6 text-center">
            <Figure label="Authorized by voters"><CountUp value={110} prefix="$" suffix=".0M" /></Figure>
            <Figure label="Bonds sold"><CountUp value={79} prefix="$" suffix=".0M" /></Figure>
            <Figure label="Spent so far"><CountUp value={12.6} prefix="$" suffix="M" decimals={1} /></Figure>
          </div>
          <Parallax distance={50} className="mx-auto mt-12 max-w-[1000px]">
            <AppWindow screen="capital" />
          </Parallax>
        </div>
      </section>

      {/* HR: split, window on the left */}
      <section className="overflow-hidden border-t border-line py-20 md:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <Parallax distance={50} className="order-2 lg:order-1 lg:-ml-20 xl:-ml-28">
            <AppWindow screen="hr" sizes="(min-width: 1024px) 860px, 170vw" />
          </Parallax>
          <Reveal className="order-1 lg:order-2">
            <div className="text-[15px] font-semibold text-brand">Human resources</div>
            <h2 className="mt-2 text-4xl font-bold leading-tight tracking-[-0.02em] text-fg md:text-5xl">
              Know who's certified before the first bell.
            </h2>
            <p className="mt-4 text-lg text-fg-secondary">
              Positions, pay rates, credentials with expiry alerts, fingerprint clearances, leave and
              time. HR sets the pay; payroll in the business office pays it.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6">
              <Figure label="Credentials expiring"><CountUp value={7} /></Figure>
              <Figure label="Missing a required certificate"><CountUp value={2} /></Figure>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Mission statement: words brighten as the reader scrolls.            */
/* ------------------------------------------------------------------ */
const MISSION =
  "Give every school district technology it owns, controls and shapes, so more of every public dollar reaches the classroom.";

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block whitespace-pre">
      {children}
    </motion.span>
  );
}

export function MissionReveal() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = MISSION.split(" ");
  return (
    <section ref={ref} className="border-y border-line py-24 md:py-36">
      <div className="wrap">
        <p className="mx-auto max-w-4xl text-center text-3xl font-bold leading-[1.18] tracking-[-0.02em] text-fg md:text-5xl lg:text-6xl">
          {reduce
            ? MISSION
            : words.map((w, i) => (
                <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                  {w + (i < words.length - 1 ? " " : "")}
                </Word>
              ))}
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* What's next: unfinished layers waiting to stack on.                 */
/* ------------------------------------------------------------------ */
const NEXT = [
  { name: "Transportation", d: "Routing, fleet and rider-cost intelligence for student transportation." },
  { name: "Energy Management", d: "Utility usage, demand monitoring and flagged savings opportunities." },
  { name: "Information Technology", d: "Help desk, devices, network, cybersecurity and E-Rate." },
  { name: "Board and Governance", d: "Agendas, votes, the policy library, public information requests and records retention." },
  { name: "Communications", d: "Templated, multi-channel district communications and notifications." },
];

export function NextLayers() {
  return (
    <section className="py-20 md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <h2 className="text-4xl font-bold leading-tight tracking-[-0.02em] text-fg md:text-5xl">Just keep stacking.</h2>
          <p className="mt-4 text-lg text-fg-secondary">
            Five stacks run today on Core. These are next, and each will plug into the same people,
            rules and records the moment it's ready.
          </p>
        </Reveal>
        <ul className="relative" style={{ perspective: "1400px" }}>
          {NEXT.map((n, i) => (
            <motion.li
              key={n.name}
              initial={{ opacity: 0, y: -24, rotateX: 25 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}
              className="mb-2 flex items-center justify-between gap-4 rounded-md border border-dashed border-line-strong/60 bg-surface px-5 py-4"
            >
              <div className="min-w-0">
                <div className="font-semibold text-fg">{n.name}</div>
                <div className="text-[15px] text-fg-muted">{n.d}</div>
              </div>
              <span className="pill pill-soon shrink-0">Next</span>
            </motion.li>
          ))}
          <li className="mt-3 rounded-md bg-brand px-5 py-4 text-brand-on">
            <div className="font-semibold">Core</div>
            <div className="text-[15px] opacity-90">People, org chart, approval paths, settings, events and the audit log</div>
          </li>
        </ul>
      </div>
    </section>
  );
}
