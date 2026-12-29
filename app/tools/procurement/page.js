"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { postBy } from "@/lib/notice";

// Procurement method and timeline planner for Texas school districts.
// Methods: Tex. Educ. Code 44.031(a), at $100,000 or more since September 1,
// 2025 (S.B. 1173, 89th Leg., R.S.); construction: Tex. Gov't Code ch. 2269;
// architects and engineers: Tex. Gov't Code ch. 2254 (Professional Services
// Procurement Act). Notice: 44.031(g), once a week for at least two weeks
// before the deadline for responses. Agenda posting: Tex. Gov't Code 551.043(a),
// three business days before the date of the meeting (lib/notice.js).

const DAY = 86400000;
const STATE_LIMIT = 100000;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const usd = (n) => (isFinite(n) ? n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }) : "—");
const parse = (s) => {
  if (!s || s.length < 10) return null;
  const [y, m, d] = s.split("-").map(Number);
  return y && m && d ? Date.UTC(y, m - 1, d) : null;
};
const iso = (t) => new Date(t).toISOString().slice(0, 10);
const fmt = (t) => {
  const d = new Date(t);
  return WEEKDAYS[d.getUTCDay()] + ", " + MONTHS[d.getUTCMonth()] + " " + d.getUTCDate() + ", " + d.getUTCFullYear();
};
// move a date earlier until it lands on a weekday
const weekdayOnOrBefore = (t) => {
  let x = t;
  while ([0, 6].includes(new Date(x).getUTCDay())) x -= DAY;
  return x;
};

const KINDS = [
  ["goods", "Goods or non-construction services"],
  ["construction", "Construction, repair or renovation"],
  ["professional", "Architect, engineer or surveyor"],
  ["coop", "Buying through a cooperative or interlocal contract"],
];

const METHODS = {
  goods: [
    "Competitive bidding",
    "Competitive sealed proposals",
    "Request for proposals",
    "Catalog purchase",
    "Interlocal contract or purchasing cooperative",
    "Reverse auction",
  ],
  construction: [
    "Competitive sealed bids",
    "Competitive sealed proposals",
    "Construction manager-agent",
    "Construction manager-at-risk",
    "Design-build",
    "Job order contract (minor repairs and alterations)",
  ],
  professional: [
    "Select the most highly qualified provider on demonstrated competence and qualifications",
    "Then negotiate a fair and reasonable fee; price may not be a selection factor",
  ],
  coop: [
    "Confirm the cooperative competitively procured the contract and it covers what you are buying",
    "Confirm the district is a member and the board approved the interlocal agreement",
    "Keep the cooperative's award documents in your file",
  ],
};

const CITES = {
  goods: "Tex. Educ. Code § 44.031(a)",
  construction: "Tex. Gov't Code ch. 2269",
  professional: "Tex. Gov't Code ch. 2254",
  coop: "Tex. Educ. Code § 44.031(a); Tex. Gov't Code ch. 791",
};

export default function ProcurementPage() {
  const defaultBoard = iso(Date.now() + 75 * DAY);
  const [kind, setKind] = useState("goods");
  const [value, setValue] = useState(120000);
  const [board, setBoard] = useState(defaultBoard);
  const [open, setOpen] = useState(21);
  const [evalDays, setEvalDays] = useState(14);
  const [packet, setPacket] = useState(10);
  const [closed, setClosed] = useState([]);
  const [closing, setClosing] = useState("");
  const addClosed = () => {
    setClosed((days) => (days.includes(closing) ? days : [...days, closing].sort()));
    setClosing("");
  };

  const r = useMemo(() => {
    const formal = kind === "professional" || kind === "coop" || value >= STATE_LIMIT;
    const advertise = formal && (kind === "goods" || kind === "construction");
    const b = parse(board);
    if (b === null) return { formal, advertise, steps: [] };
    const posting = postBy(b, closed.map(parse));
    const packetDue = weekdayOnOrBefore(Math.min(b - packet * DAY, posting));
    const opening = weekdayOnOrBefore(packetDue - evalDays * DAY);
    const release = weekdayOnOrBefore(opening - Math.max(open, 14) * DAY);
    const ad2 = weekdayOnOrBefore(opening - 7 * DAY);
    const steps = [];
    if (formal) {
      steps.push([release, kind === "professional" ? "Issue the request for qualifications" : kind === "coop" ? "Request the quote from the cooperative vendor" : "Release the solicitation"]);
      if (advertise) {
        steps.push([release, "First newspaper notice (and electronic posting)"]);
        steps.push([ad2, "Second newspaper notice, at least one week later"]);
      }
      steps.push([opening, kind === "coop" ? "Quote in hand" : "Responses due and opened"]);
      steps.push([opening + DAY, kind === "professional" ? "Rank qualifications, then negotiate fee with the top firm" : "Evaluate, check references and confirm budget"]);
    }
    steps.push([packetDue, "Recommendation and agenda item to the board office"]);
    steps.push([posting, "Last day to post the board agenda (three business days before the meeting)"]);
    steps.push([b, "Board meeting: award or approve"]);
    steps.sort((x, y) => x[0] - y[0]);
    const tight = release < Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), new Date().getUTCDate());
    return { formal, advertise, steps, tight };
  }, [kind, value, board, open, evalDays, packet, closed]);

  return (
    <div className="wrap py-14 md:py-20">
      <div className="text-sm text-steel-400 font-mono">
        <Link href="/tools" className="tap hover:text-accent">Knowledge</Link>
        <span className="mx-2 opacity-50" aria-hidden="true">/</span>
        <span className="text-steel-200">Procurement planner</span>
      </div>
      <h1 className="font-display text-4xl md:text-5xl font-bold mt-3">Procurement method and timeline</h1>
      <p className="mt-4 text-lg text-steel-300 max-w-2xl">
        Tell it what you are buying, what it will cost over 12 months and when the board meets. It lists
        the methods Texas law allows and works backward to the date the solicitation has to go out.
      </p>

      <div className="mt-10 grid lg:grid-cols-[1fr_1fr] gap-6">
        <div className="panel p-6 space-y-5">
          <label className="block">
            <span className="text-sm text-steel-300">What are you buying?</span>
            <select className="field mt-1.5" value={kind} onChange={(e) => setKind(e.target.value)}>
              {KINDS.map(([id, label]) => (
                <option key={id} value={id}>{label}</option>
              ))}
            </select>
          </label>
          <Num label="Total value over 12 months (all purchases of this item)" value={value} onChange={setValue} prefix="$" step={5000} />
          <label className="block">
            <span className="text-sm text-steel-300">Board meeting date</span>
            <input type="date" className="field mt-1.5" value={board} onChange={(e) => setBoard(e.target.value)} />
          </label>
          <div>
            <label htmlFor="closed-day" className="block text-sm text-steel-300">Weekdays the district is closed before the meeting (optional)</label>
            <div className="mt-1.5 flex gap-2">
              <input id="closed-day" type="date" className="field" value={closing} onChange={(e) => setClosing(e.target.value)} />
              <button type="button" className="btn btn-ghost" disabled={parse(closing) === null} onClick={addClosed}>Add</button>
            </div>
            {closed.length > 0 && (
              <ul className="mt-2 flex flex-wrap gap-2">
                {closed.map((day) => (
                  <li key={day}>
                    <button type="button" className="btn btn-ghost" onClick={() => setClosed((days) => days.filter((d) => d !== day))} aria-label={"Remove " + fmt(parse(day))}>
                      {fmt(parse(day))} ×
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <Num label="Days open" value={open} onChange={setOpen} suffix="days" />
            <Num label="Evaluation" value={evalDays} onChange={setEvalDays} suffix="days" />
            <Num label="Packet lead" value={packet} onChange={setPacket} suffix="days" />
          </div>
          <p className="text-xs text-steel-400">
            Days open is never set below 14, so both weekly notices fit before responses are due.
          </p>
        </div>

        <div className="space-y-4">
          <div className="panel p-5 silver-edge">
            <div className="text-xs uppercase tracking-wider text-steel-400 font-mono">Allowed methods</div>
            {r.formal ? (
              <>
                <ul className="mt-3 space-y-1.5 text-steel-100">
                  {METHODS[kind].map((m) => (
                    <li key={m} className="flex gap-2"><span className="text-accent">•</span><span>{m}</span></li>
                  ))}
                </ul>
                <div className="mt-3 text-xs font-mono text-steel-400">{CITES[kind]}</div>
              </>
            ) : (
              <p className="mt-2 text-steel-100">
                Under {usd(STATE_LIMIT)} in the aggregate over 12 months, the formal methods in TEC 44.031(a) do not
                apply. Follow your local policy (quotes, purchase card or approved vendor) and keep the
                aggregate in mind: splitting a purchase to stay under the threshold is prohibited.
              </p>
            )}
          </div>

          <div className="panel p-5">
            <div className="text-xs uppercase tracking-wider text-steel-400 font-mono">Timeline</div>
            <ol className="mt-3 space-y-2">
              {r.steps.map(([t, label], i) => (
                <li key={i} className="grid grid-cols-[11rem_1fr] gap-3 text-sm">
                  <span className="font-mono text-steel-200">{fmt(t)}</span>
                  <span className="text-steel-300">{label}</span>
                </li>
              ))}
            </ol>
            {r.tight && (
              <p className="mt-3 text-sm text-signal-amber">
                The solicitation would have to go out before today. Move the board date or shorten the steps you control.
              </p>
            )}
          </div>
          <p className="text-xs text-steel-400">
            Newspaper notice is required for bids, proposals and requests for qualifications under TEC
            44.031(g), in the county where the central office is located. The {usd(STATE_LIMIT)} limit is TEC
            44.031(a) as changed by S.B. 1173, effective September 1, 2025; your local policy (CH Local) may
            be stricter, and board approval thresholds come from it. The agenda date follows Government Code
            551.043: three business days, counted Monday to Friday less the closed days you enter. Ask your
            counsel whether a district holiday counts as a business day. This planner is a starting point, not legal advice.
          </p>
          <button type="button" onClick={() => window.print()} className="btn btn-ghost">Print this page</button>
        </div>
      </div>
    </div>
  );
}

function Num({ label, value, onChange, prefix, suffix, step = 1 }) {
  return (
    <label className="block">
      <span className="text-sm text-steel-300">{label}</span>
      <div className="mt-1.5 relative">
        {prefix && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-steel-400">{prefix}</span>}
        <input
          type="number"
          value={value}
          step={step}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          className="field"
          style={{ paddingLeft: prefix ? "1.6rem" : undefined, paddingRight: suffix ? "3.5rem" : undefined }}
        />
        {suffix && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-steel-400 text-sm">{suffix}</span>}
      </div>
    </label>
  );
}
