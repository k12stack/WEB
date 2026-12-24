"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

// Texas Public Information Act deadline calculator.
// Business days exclude weekends, the national and state holidays in
// Tex. Gov't Code 662.003(a) and (b), and up to 10 nonbusiness days a
// school board designates under 552.0031.

const DAY = 86400000;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const parse = (s) => {
  if (!s || s.length < 10) return null;
  const [y, m, d] = s.split("-").map(Number);
  if (!y || !m || !d) return null;
  return Date.UTC(y, m - 1, d);
};
const iso = (t) => new Date(t).toISOString().slice(0, 10);
const fmt = (t) => {
  const d = new Date(t);
  return WEEKDAYS[d.getUTCDay()] + ", " + MONTHS[d.getUTCMonth()] + " " + d.getUTCDate() + ", " + d.getUTCFullYear();
};

// nth weekday of a month (n = 1..4), or the last one when n = -1
const nthWeekday = (y, m, weekday, n) => {
  if (n === -1) {
    let t = Date.UTC(y, m + 1, 0);
    while (new Date(t).getUTCDay() !== weekday) t -= DAY;
    return t;
  }
  let t = Date.UTC(y, m, 1);
  while (new Date(t).getUTCDay() !== weekday) t += DAY;
  return t + (n - 1) * 7 * DAY;
};

const holidaysFor = (y) => {
  const thanksgiving = nthWeekday(y, 10, 4, 4);
  return [
    [Date.UTC(y, 0, 1), "New Year's Day"],
    [Date.UTC(y, 0, 19), "Confederate Heroes Day"],
    [nthWeekday(y, 0, 1, 3), "Martin Luther King, Jr., Day"],
    [nthWeekday(y, 1, 1, 3), "Presidents' Day"],
    [Date.UTC(y, 2, 2), "Texas Independence Day"],
    [Date.UTC(y, 3, 21), "San Jacinto Day"],
    [nthWeekday(y, 4, 1, -1), "Memorial Day"],
    [Date.UTC(y, 5, 19), "Emancipation Day in Texas"],
    [Date.UTC(y, 6, 4), "Independence Day"],
    [Date.UTC(y, 7, 27), "Lyndon Baines Johnson Day"],
    [nthWeekday(y, 8, 1, 1), "Labor Day"],
    [Date.UTC(y, 10, 11), "Veterans Day"],
    [thanksgiving, "Thanksgiving Day"],
    [thanksgiving + DAY, "Day after Thanksgiving"],
    [Date.UTC(y, 11, 24), "December 24"],
    [Date.UTC(y, 11, 25), "Christmas Day"],
    [Date.UTC(y, 11, 26), "December 26"],
  ];
};

export default function PublicInformationPage() {
  const today = iso(Date.now() - new Date().getTimezoneOffset() * 60000);
  const [received, setReceived] = useState(today);
  const [clarified, setClarified] = useState("");
  const [district, setDistrict] = useState("");

  const r = useMemo(() => {
    const start = parse(clarified) ?? parse(received);
    if (start === null) return null;
    const custom = new Map();
    district
      .split(/[^0-9-]+/)
      .map(parse)
      .filter((t) => t !== null)
      .forEach((t) => custom.set(t, "District nonbusiness day"));
    const holidays = new Map();
    const y = new Date(start).getUTCFullYear();
    [y, y + 1].forEach((yr) => holidaysFor(yr).forEach(([t, name]) => holidays.set(t, name)));

    const skipped = [];
    const marks = {};
    let t = start;
    let count = 0;
    while (count < 15) {
      t += DAY;
      const wd = new Date(t).getUTCDay();
      const reason = holidays.get(t) || custom.get(t) || (wd === 0 || wd === 6 ? "Weekend" : null);
      if (reason) {
        if (reason !== "Weekend") skipped.push([t, reason]);
        continue;
      }
      count += 1;
      if (count === 10) marks.ten = t;
      if (count === 15) marks.fifteen = t;
    }
    return { start, fromClarified: parse(clarified) !== null, skipped, ...marks, customCount: custom.size };
  }, [received, clarified, district]);

  return (
    <div className="wrap py-14 md:py-20">
      <div className="text-sm text-steel-400 font-mono">
        <Link href="/tools" className="hover:text-accent">Knowledge Stack</Link>
        <span className="mx-2 opacity-50" aria-hidden="true">/</span>
        <span className="text-steel-200">Public Information Act</span>
      </div>
      <h1 className="font-display text-4xl md:text-5xl font-bold mt-3">Public Information Act deadlines</h1>
      <p className="mt-4 text-lg text-steel-300 max-w-2xl">
        Enter the day a written request arrived. The calculator counts business days the way the
        Attorney General does: starting the next business day, skipping weekends, state and national
        holidays, and any nonbusiness days your board designated.
      </p>

      <div className="mt-10 grid lg:grid-cols-[1fr_1fr] gap-6">
        <div className="panel p-6 space-y-5">
          <label className="block">
            <span className="text-sm text-steel-300">Date the written request was received</span>
            <input type="date" className="field mt-1.5" value={received} onChange={(e) => setReceived(e.target.value)} />
          </label>
          <label className="block">
            <span className="text-sm text-steel-300">Date the requester clarified or narrowed it (optional)</span>
            <input type="date" className="field mt-1.5" value={clarified} onChange={(e) => setClarified(e.target.value)} />
            <span className="mt-1.5 block text-xs text-steel-400">
              If you asked in good faith for clarification, the clock runs from the day the clarification arrives.
            </span>
          </label>
          <label className="block">
            <span className="text-sm text-steel-300">Board-designated nonbusiness days (optional)</span>
            <textarea
              className="field mt-1.5 h-24 font-mono text-sm"
              placeholder="2026-12-21, 2026-12-22, 2026-12-23"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
            />
            <span className="mt-1.5 block text-xs text-steel-400">
              Dates as YYYY-MM-DD, separated by commas or new lines. A board may designate up to 10 a year.
            </span>
          </label>
        </div>

        <div className="space-y-4">
          {r ? (
            <>
              <div className="panel p-5 silver-edge">
                <div className="text-xs uppercase tracking-wider text-steel-400 font-mono">10th business day</div>
                <div className="mt-1 font-display font-bold text-3xl text-accent-400">{fmt(r.ten)}</div>
                <p className="mt-2 text-sm text-steel-300">
                  Last day to ask the Attorney General for a ruling, state the exceptions you claim, and send
                  the requester a copy of that letter (Gov't Code 552.301(b) and (d)).
                </p>
              </div>
              <div className="panel p-5">
                <div className="text-xs uppercase tracking-wider text-steel-400 font-mono">15th business day</div>
                <div className="mt-1 font-display font-bold text-xl text-steel-100">{fmt(r.fifteen)}</div>
                <p className="mt-2 text-sm text-steel-300">
                  Last day to send the Attorney General your written comments, a copy of the request and the
                  information itself or representative samples, and copy the requester (552.301(e) and (e-1)).
                </p>
              </div>
              <div className="panel p-5">
                <div className="text-xs uppercase tracking-wider text-steel-400 font-mono">Counted from</div>
                <div className="mt-1 text-steel-100">
                  {fmt(r.start)} {r.fromClarified ? "(clarification received)" : "(request received)"}
                </div>
                {r.skipped.length > 0 && (
                  <ul className="mt-3 space-y-1 text-sm text-steel-300">
                    {r.skipped.map(([t, name]) => (
                      <li key={t}>Skipped {fmt(t)}: {name}</li>
                    ))}
                  </ul>
                )}
              </div>
            </>
          ) : (
            <div className="panel p-5 text-steel-300">Enter the date the request arrived.</div>
          )}
          <p className="text-xs text-steel-400">
            If you are releasing everything, release it promptly; these deadlines matter when you plan to
            withhold information. Missing the 10-day deadline generally makes the information presumed
            public. A request that arrives on a weekend or holiday is counted here from the very next
            business day, which gives the earliest possible deadline. This is not legal advice; confirm
            with your public information officer or counsel.
          </p>
          <button type="button" onClick={() => window.print()} className="btn btn-ghost">Print this page</button>
        </div>
      </div>
    </div>
  );
}
