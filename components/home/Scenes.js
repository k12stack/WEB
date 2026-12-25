"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Loader2, OctagonX } from "lucide-react";
import AppWindow, { SCREEN_FOR_STACK } from "@/components/home/AppWindow";
import { comingStacks, liveStacks, shortName, demoLink } from "@/lib/stacks";
import { buttonVariants } from "@/components/ui/button";
import { DEMO_BUTTON, DEMO_FIRST_PAGE, SHOW_DEMO, SITE } from "@/lib/site";

const LINKEDIN = SITE.social.find((s) => s.label === "LinkedIn")?.url;
import { useInView, useReducedMotion, useScrollProgress } from "@/components/home/useScrollMotion";

// Motion here is CSS transitions and keyframes (globals.css: .k-rise, .k-reveal,
// .k-pop) driven by scroll position and visibility. With reduced motion on,
// every scene shows its final state and nothing moves.

const lerp = (a, b, t) => a + (b - a) * t;

/* ------------------------------------------------------------------ */
/* Hero: three real windows rise fanned open in a tilted stack, then   */
/* flatten and close into one system as the page scrolls.              */
/* ------------------------------------------------------------------ */
const HERO_LAYERS = [
  { screen: "core", label: "Core", rest: -46, open: -12, scale: 0.9 },
  { screen: "finance", label: "Business and Finance", rest: -23, open: -6, scale: 0.95 },
  { screen: "capital", label: "Capital Projects", rest: 0, open: 0, scale: 1 },
];
const layerTransform = (l, q) => `translateY(${lerp(l.rest, l.open, q)}%) scale(${l.scale})`;
const stackTransform = (q) => `rotateX(${lerp(20, 0, q)}deg) scale(${lerp(0.92, 1, q)})`;

export function Hero() {
  const section = useRef(null);
  const stack = useRef(null);
  const layers = useRef([]);
  const reduce = useReducedMotion();

  useScrollProgress(
    section,
    (p) => {
      const q = Math.min(1, p / 0.55);
      if (stack.current) stack.current.style.transform = stackTransform(q);
      HERO_LAYERS.forEach((l, i) => {
        if (layers.current[i]) layers.current[i].style.transform = layerTransform(l, q);
      });
    },
    [0, 0],
    [1, 0],
    !reduce
  );

  useEffect(() => {
    if (!reduce) return;
    if (stack.current) stack.current.style.transform = "none";
    HERO_LAYERS.forEach((l, i) => {
      if (layers.current[i]) layers.current[i].style.transform = layerTransform(l, 1);
    });
  }, [reduce]);

  return (
    <section ref={section} className="relative overflow-hidden border-b border-line">
      <div className="wrap pt-12 text-center md:pt-16">
        <p className="k-rise text-[15px] font-semibold text-brand" style={{ "--k-y": "12px" }}>
          Free, open-source operations software for public schools
        </p>
        <h1 className="mx-auto mt-4 max-w-4xl text-[clamp(2.75rem,6.4vw,4.75rem)] font-bold leading-[1.02] tracking-[-0.03em] text-fg">
          {["Invest in students,", "not systems."].map((line, i) => (
            <span key={line} className="block overflow-hidden pb-1">
              <span className="k-line block" style={{ animationDelay: `${100 + i * 120}ms` }}>
                {line}
              </span>
            </span>
          ))}
        </h1>
        <p
          className="k-rise mx-auto mt-5 max-w-2xl text-lg text-fg-secondary md:text-xl"
          style={{ "--k-y": "12px", animationDelay: "400ms" }}
        >
          Free software your district owns for the work that keeps schools open: purchasing, maintenance,
          facility rentals, bond construction, HR and more, all on the same people, rules and records.
          Plant it, make it yours, and stop renting software you&rsquo;ll never own.
        </p>
        <div
          className="k-rise mt-8 flex flex-wrap justify-center gap-3"
          style={{ "--k-y": "12px", animationDelay: "500ms" }}
        >
          {SHOW_DEMO ? (
            <>
              <Link href="/stacks" className={buttonVariants({ size: "lg" })}>
                See it working
                <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <a href={SITE.githubRepoUrl} target="_blank" rel="noopener" className={buttonVariants({ variant: "secondary", size: "lg" })}>
                See the code on GitHub
              </a>
            </>
          ) : (
            <>
              <a href={SITE.githubRepoUrl} target="_blank" rel="noopener" className={buttonVariants({ size: "lg" })}>
                Get the code on GitHub
                <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
              </a>
              {DEMO_BUTTON && (
                <a href={DEMO_FIRST_PAGE} target="_blank" rel="noopener" className={buttonVariants({ variant: "secondary", size: "lg" })}>
                  Try the demo
                </a>
              )}
              <a href={LINKEDIN} target="_blank" rel="noopener" className={buttonVariants({ variant: "secondary", size: "lg" })}>
                Follow on LinkedIn
              </a>
            </>
          )}
        </div>
      </div>

      {/* The stack: separate systems fanned open, closing into one as the page scrolls */}
      <div className="wrap relative mt-6 pb-16 md:mt-8 md:pb-24" style={{ perspective: "1800px" }}>
        <div className="mx-auto max-w-[1000px]" style={{ paddingTop: "21%" }}>
          <div
            ref={stack}
            className="relative will-change-transform"
            style={{ transform: stackTransform(0), transformOrigin: "50% 100%" }}
          >
            {HERO_LAYERS.map((layer, i) => {
              const front = i === HERO_LAYERS.length - 1;
              return (
                <div
                  key={layer.screen}
                  ref={(el) => (layers.current[i] = el)}
                  className={`${front ? "relative" : "absolute inset-x-0 top-0"} will-change-transform`}
                  style={{ transform: layerTransform(layer, 0), zIndex: i, transformOrigin: "50% 0%" }}
                >
                  <div className="k-rise" style={{ "--k-y": "90px", animationDuration: "1.1s", animationDelay: `${450 + i * 150}ms` }}>
                    <AppWindow screen={layer.screen} priority={front} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <ul className="mx-auto mt-10 flex max-w-[1000px] flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-fg-muted">
          {HERO_LAYERS.map((l) => (
            <li key={l.label} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              {l.label}
            </li>
          ))}
          <li>{SHOW_DEMO ? "Real screens from the live demo district" : "Real screens, with a made-up district"}</li>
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
    body: "People, departments and approval rules live in Core. The demo district's approval rules carry spending limits and forbid self-approval, and every stack uses them.",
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
  const section = useRef(null);
  const bar = useRef(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  useScrollProgress(
    section,
    (p) => {
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      const next = Math.min(FLOW.length - 1, Math.floor(p * FLOW.length));
      setActive((cur) => (cur === next ? cur : next));
    },
    [0, 0],
    [1, 1],
    !reduce
  );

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
    <section ref={section} className="relative bg-surface-subtle" style={{ height: `${FLOW.length * 90 + 40}vh` }}>
      <div className="sticky top-16 flex h-[calc(100svh-4rem)] flex-col justify-center overflow-hidden">
        <div className="wrap w-full">
          {intro}
          <div className="mt-8 grid items-center gap-8 md:mt-12 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
            <ol className="order-2 md:order-1">
              {FLOW.map((s, i) => {
                const on = i === active;
                return (
                  <li
                    key={s.stack}
                    className={`border-l-2 py-3 pl-5 transition-colors duration-300 ${on ? "border-brand" : "border-line hidden md:block"}`}
                  >
                    <div className={`text-sm font-semibold ${on ? "text-brand" : "text-fg-muted"}`}>{s.stack}</div>
                    <h3 className={`mt-0.5 text-xl font-semibold transition-colors ${on ? "text-fg" : "text-fg-muted"}`}>{s.title}</h3>
                    <div
                      className="grid transition-[grid-template-rows,opacity] duration-400 ease-out"
                      style={{ gridTemplateRows: on ? "1fr" : "0fr", opacity: on ? 1 : 0 }}
                    >
                      <p className="overflow-hidden pt-1.5 text-[15px] text-fg-secondary">{s.body}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
            <div className="relative order-1 md:order-2">
              <div className="relative">
                {FLOW.map((s, i) => (
                  <div
                    key={s.screen}
                    aria-hidden={i !== active}
                    className={`${i === 0 ? "relative" : "absolute inset-0"} transition-[opacity,transform] duration-500 ease-out`}
                    style={{
                      opacity: i === active ? 1 : 0,
                      transform: i === active ? "none" : i < active ? "translateY(-30px) scale(0.98)" : "translateY(40px) scale(0.98)",
                    }}
                  >
                    <AppWindow screen={s.screen} sizes="(min-width: 768px) 640px, 170vw" />
                  </div>
                ))}
              </div>
              <div className="mt-5 h-0.5 w-full overflow-hidden rounded-full bg-line" aria-hidden="true">
                <div ref={bar} className="h-full origin-left bg-brand" style={{ transform: "scaleX(0)" }} />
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
const TONE = {
  ok: "bg-success/10 text-success",
  pending: "bg-brand-subtle text-brand",
  stop: "bg-danger/10 text-danger",
};

export function RulesReplay() {
  const panel = useRef(null);
  const inView = useInView(panel, 0.4);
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
                <span className={`block ${i === sel ? "text-fg-secondary" : "text-fg-muted"}`}>{r.amount}</span>
              </button>
            ))}
          </div>
        </div>

        <div ref={panel} className="rounded-md border border-line bg-surface p-6 shadow-window md:p-8" aria-live="polite">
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
              const shown = c && step >= i + 1;
              return (
                <li key={`${req.id}-${name}`} className="flex gap-4 py-4">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center" aria-hidden="true">
                    {!c ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-line-strong" />
                    ) : !shown ? (
                      <Loader2 size={18} className={`text-fg-muted ${step === i ? "animate-spin" : "opacity-40"}`} />
                    ) : c.ok ? (
                      <span className="k-pop flex h-6 w-6 items-center justify-center rounded-full bg-success text-canvas">
                        <Check size={14} strokeWidth={3} />
                      </span>
                    ) : (
                      <span className="k-pop text-danger">
                        <OctagonX size={22} strokeWidth={1.75} />
                      </span>
                    )}
                  </span>
                  <div className="min-w-0">
                    <div className={`font-semibold ${c ? "text-fg" : "text-fg-muted"}`}>{name}</div>
                    <div className="text-[15px] text-fg-secondary">
                      {!c ? "Not run. The request already stopped." : shown ? c.note : step === i ? "Checking" : "Waiting"}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="mt-5 h-8">
            {done && (
              <span
                key={req.id}
                className={`k-rise inline-flex items-center rounded-full px-3 py-1.5 text-sm font-semibold ${TONE[req.result.tone]}`}
                style={{ "--k-y": "6px", animationDuration: "0.4s" }}
              >
                {req.result.text}
              </span>
            )}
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
  const inView = useInView(ref, 0.6);
  const reduce = useReducedMotion();
  const fmt = (n) => `${prefix}${n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
  const [text, setText] = useState(fmt(value));
  useEffect(() => {
    if (!inView || reduce) {
      setText(fmt(value));
      return;
    }
    let frame;
    let start = null; // the first frame's own time: performance.now() can be later than it, which counted below zero
    const tick = (now) => {
      start ??= now;
      const t = Math.min(1, (now - start) / 1400);
      setText(fmt(value * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    // A tab in the background gets no frames. The real figure is shown on time whatever happens to the count.
    const settle = setTimeout(() => {
      cancelAnimationFrame(frame);
      setText(fmt(value));
    }, 1800);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(settle);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, value]);
  return (
    <span ref={ref} className="tabular">
      <span aria-hidden="true">{text}</span>
      <span className="sr-only">{fmt(value)}</span>
    </span>
  );
}

function Parallax({ children, distance = 60, className = "" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  useScrollProgress(
    ref,
    (p) => {
      if (ref.current) ref.current.style.transform = `translateY(${lerp(distance, -distance, p)}px)`;
    },
    [0, 1],
    [1, 0],
    !reduce
  );
  useEffect(() => {
    if (reduce && ref.current) ref.current.style.transform = "none";
  }, [reduce]);
  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, 0.3);
  return (
    <div ref={ref} className={`k-reveal ${inView ? "is-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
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
            <div className="space-y-4 text-lg text-fg-secondary">
              <p>
                Work orders carry response deadlines set by priority, preventive maintenance and
                inspections come due on their own, and every campus gets a facility condition score.
              </p>
              <p>
                Staff can send a request, see where it stands and reopen it if it isn&apos;t fixed. Each job
                shows its hours, vendor work and parts, whether they came from a stockroom or a truck.
              </p>
            </div>
          </Reveal>
          <Parallax distance={40} className="mt-12">
            <AppWindow screen="workOrders" />
          </Parallax>
          <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
            <Figure label="Open work orders"><CountUp value={21} /></Figure>
            <Figure label="Emergency and high priority"><CountUp value={7} /></Figure>
            <Figure label="Inspections overdue"><CountUp value={4} /></Figure>
            <Figure label="Campuses scored for condition"><CountUp value={5} /></Figure>
          </div>
          <p className="mt-6 text-sm text-fg-muted">
            The pictures and numbers on this page come from a made-up district. Its numbers change from day to
            day, so the demo may show different ones.
          </p>
        </div>
      </section>

      {/* Finance: split, window bleeds off the right edge */}
      <section className="overflow-hidden bg-surface-subtle py-20 md:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <Reveal>
            <div className="text-[15px] font-semibold text-brand">Business and finance</div>
            <h2 className="mt-2 text-4xl font-bold leading-tight tracking-[-0.02em] text-fg md:text-5xl">
              Purchasing that checks itself against the law.
            </h2>
            <p className="mt-4 text-lg text-fg-secondary">
              Requisitions, purchase orders, contracts, three-way match, payment runs and the general
              ledger in one place, under Texas procurement law and FASRG.
            </p>
            <p className="mt-4 text-lg text-fg-secondary">
              Scan a receipt, packing slip, quote, invoice or contract, and K12 Stack says what it looks
              like and offers the next step. You check every field before anything is filed.
            </p>
            <p className="mt-4 text-lg text-fg-secondary">
              Check a contract before anyone signs it: blanks, mismatches, purchasing rules and Texas law,
              with the source beside each legal check and anything unconfirmed marked. The list of checks
              still needs a lawyer's review, and it supports your counsel rather than replacing them.
            </p>
            <p className="mt-4 text-lg text-fg-secondary">
              In Shop, staff search the prices the district already agreed with its vendors and send one cart. Each
              vendor gets its own request, which goes through the usual approvals.
            </p>
            <p className="mt-4 text-lg text-fg-secondary">
              Forecast the years ahead from a budget you already have, and compare up to four plans. The
              rates and the state aid figure are your district&apos;s own: K12 Stack doesn&apos;t calculate them.
            </p>
            <p className="mt-4 text-lg text-fg-secondary">
              A district can also take sealed bids online. No screen shows staff a bid until two people open
              them after the deadline. It&apos;s off until you turn it on, so ask your attorney first.
            </p>
            <p className="mt-4 text-lg text-fg-secondary">
              Vendors you invite can sign in to send an invoice, follow their orders and see when each invoice was
              paid. It&apos;s off until the district writes its own terms and turns it on, so ask your attorney first.
            </p>
            <p className="mt-4 text-lg text-fg-secondary">
              Build your own Reports from bills, payments, orders, journal entries, the budget or vendors. Choose
              the columns, filter, add it up, then save it or share it. Each person sees only the rows they could
              already open.
            </p>
            <p className="mt-4 text-lg text-fg-secondary">
              Bank and tax files turns released pay into a direct deposit file, a W-2 file, TRS&apos;s monthly files and
              the state&apos;s quarterly wage report, and works out the Form 941 lines. K12 Stack never sends them: the
              district uploads each file itself. No bank or agency has tested them yet. They need full Social
              Security, tax ID and bank numbers, which are off in every real district until counsel and an outside
              security review are done.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6">
              <Figure label="Operating budget"><CountUp value={2.4} prefix="$" suffix="M" decimals={1} /></Figure>
              <Figure label="Invoices needing action"><CountUp value={7} /></Figure>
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
            <p className="mt-4 text-lg text-fg-secondary">
              Daily reports, drawings, punch items and closeout keep the job site in the same place, and a
              district can let contractors sign in to work on their own contract. A capital plan weighs what
              every building needs against the money there is.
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
          <Parallax distance={50} className="k-bleed-left order-2 lg:order-1">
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
            <p className="mt-4 text-lg text-fg-secondary">
              Access ends by itself at the end of someone&apos;s last day.
            </p>
            <p className="mt-4 text-lg text-fg-secondary">
              Second jobs and extra duty are approved before the work and charged to their own budget
              accounts. Staff can clock in at a shared kiosk that keeps punches when the connection drops,
              and supervisors approve each week.
            </p>
            <p className="mt-4 text-lg text-fg-secondary">
              Hire many people at once from the Hiring desk, run contract season, plan pay and see what a raise
              costs, and keep service records and every approved job description. A second person approves each
              pay plan, and checks each year of service before it counts.
            </p>
            <p className="mt-4 text-lg text-fg-secondary">
              Set up to six ways to raise pay for next year side by side, with what each would cost. The cost you send
              to Finance has no names on it.
            </p>
            <p className="mt-4 text-lg text-fg-secondary">
              Employees choose their own benefits when sign-up opens, when they&apos;re hired, or after a change in their
              life, like a birth. Human Resources checks what they chose, and payroll deductions follow. K12 Stack
              never asks for a family member&apos;s Social Security number.
            </p>
            <p className="mt-4 text-lg text-fg-secondary">
              K12 Stack works out each person&apos;s 1095-C figures month by month. Human Resources checks them and
              finishes the year, and then employees can print their own. The file for the district&apos;s filing service
              hasn&apos;t been tested outside K12 Stack. It needs full Social Security numbers, so it&apos;s off in every real
              district until counsel and an outside security review are done.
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
/* Every other live stack. The four above get a full scene; the rest   */
/* come from the demo's stack list, so the page describes every stack  */
/* it counts, and a stack that goes live appears here on its own.      */
/* ------------------------------------------------------------------ */
// The stacks the scenes above already show (by id in lib/manifest.snapshot.json)
const SHOWCASED = ["work_orders", "business_office", "projects", "hr"];

export function MoreStacks() {
  const rest = liveStacks().filter((s) => !SHOWCASED.includes(s.id));
  if (!rest.length) return null;
  return (
    <section className="border-t border-line bg-surface-subtle py-20 md:py-28">
      <div className="wrap">
        <Reveal className="max-w-3xl">
          <div className="text-[15px] font-semibold text-brand">Also running today</div>
          <h2 className="mt-2 text-4xl font-bold leading-tight tracking-[-0.02em] text-fg md:text-5xl">
            {liveStacks().length} stacks, one set of records.
          </h2>
          <p className="mt-4 text-lg text-fg-secondary">
            Those are four of them. Here are the other {rest.length}{SHOW_DEMO ? ", each open in the demo right now" : ", all in the same repository"}.
          </p>
        </Reveal>
        {/* A stack with a picture takes the whole row, words beside its own screen, so no picture sits next to
            another stack's words. The stacks without one follow, two to a row. */}
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {[...rest.filter((s) => SCREEN_FOR_STACK[s.id]), ...rest.filter((s) => !SCREEN_FOR_STACK[s.id])].map((s, i) => {
            const screen = SCREEN_FOR_STACK[s.id];
            return (
              <li key={s.id} data-stack={s.id} className={screen ? "md:col-span-2" : ""}>
                <Reveal
                  className={`h-full rounded-md border border-line bg-surface p-5 ${screen ? "grid items-center gap-6 md:grid-cols-[1fr_1.2fr] md:gap-8 md:p-8" : ""}`}
                  delay={(i % 2) * 80}
                >
                  <div>
                    <div className="text-[15px] font-semibold text-brand">{s.tag}</div>
                    <h3 className="mt-1 text-2xl font-bold tracking-[-0.01em] text-fg">{shortName(s)}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-fg-secondary">{s.blurb}</p>
                    {SHOW_DEMO && (
                      <a href={demoLink(s.id)} className="mt-4 inline-flex items-center gap-1 text-[15px] font-semibold text-brand hover:underline">
                        Open it in the demo <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  {screen && <AppWindow screen={screen} sizes="(min-width: 768px) 580px, 170vw" />}
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Mission statement: words brighten as the reader scrolls.            */
/* ------------------------------------------------------------------ */
const MISSION =
  "Give every school district technology it owns, controls and shapes, so more of every public dollar reaches the classroom.";
const WORDS = MISSION.split(" ");

export function MissionReveal() {
  const section = useRef(null);
  const words = useRef([]);
  const reduce = useReducedMotion();
  useScrollProgress(
    section,
    (p) => {
      const n = WORDS.length;
      words.current.forEach((el, i) => {
        if (el) el.style.opacity = String(lerp(0.55, 1, Math.min(1, Math.max(0, p * n - i))));
      });
    },
    [0, 0.85],
    [1, 0.45],
    !reduce
  );
  useEffect(() => {
    if (reduce) words.current.forEach((el) => el && (el.style.opacity = "1"));
  }, [reduce]);
  return (
    <section ref={section} className="border-y border-line py-24 md:py-36">
      <div className="wrap">
        <p className="mx-auto max-w-4xl text-center text-3xl font-bold leading-[1.18] tracking-[-0.02em] text-fg md:text-5xl lg:text-6xl">
          {WORDS.map((w, i) => (
            <span key={i} ref={(el) => (words.current[i] = el)} className="transition-opacity duration-150">
              {w + (i < WORDS.length - 1 ? " " : "")}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* What's next: unfinished layers waiting to stack on.                 */
/* ------------------------------------------------------------------ */
// What's coming comes from the demo's stack list (lib/manifest.snapshot.json), so it can't fall behind.
const ASSISTANT_NOTE =
  "Until it's ready, districts will be able to connect an assistant they already use, such as Microsoft Copilot, ChatGPT, Claude, Gemini or Grok.";
const NEXT = comingStacks().map((s) => ({
  name: shortName(s),
  d: s.blurb,
  note: s.id === "assistant" ? ASSISTANT_NOTE : null,
}));

export function NextLayers() {
  const list = useRef(null);
  const inView = useInView(list, 0.2);
  return (
    <section className="py-20 md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <h2 className="text-4xl font-bold leading-tight tracking-[-0.02em] text-fg md:text-5xl">Just keep stacking.</h2>
          <p className="mt-4 text-lg text-fg-secondary">
            {liveStacks().length} stacks run today on Core. These are next, and each will plug into the
            same people, rules and records the moment it&apos;s ready, including an AI assistant built for
            school districts.
          </p>
        </Reveal>
        <ul ref={list} className="relative" style={{ perspective: "1400px" }}>
          {NEXT.map((n, i) => (
            <li
              key={n.name}
              className={`k-drop ${inView ? "is-in" : ""} mb-2 flex items-center justify-between gap-4 rounded-md border border-dashed border-line-strong/60 bg-surface px-5 py-4`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="min-w-0">
                <div className="font-semibold text-fg">{n.name}</div>
                <div className="text-[15px] text-fg-muted">{n.d}</div>
                {n.note && <div className="mt-2 text-[15px] text-fg-secondary">{n.note}</div>}
              </div>
              <span className="pill pill-soon shrink-0">Next</span>
            </li>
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
