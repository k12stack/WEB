"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export default function SafetyPage() {
  const [tab, setTab] = useState("supply");
  return (
    <div className="wrap py-14 md:py-20">
      <div className="text-sm text-steel-400 font-mono">
        <Link href="/tools" className="hover:text-accent">Knowledge Stack</Link>
        <span className="mx-2 opacity-50">/</span>
        <span className="text-steel-200">Safety</span>
      </div>
      <h1 className="font-display text-4xl md:text-5xl font-bold mt-3">School Safety Tools</h1>
      <p className="mt-4 text-lg text-steel-300 max-w-2xl">
        Practical planning math for emergency operations — supply needs,
        reunification capacity, and drill compliance. Pairs with a TxSSC-aligned
        Emergency Operations Plan.
      </p>

      <div className="mt-9 flex flex-wrap gap-2">
        {[
          ["supply", "Emergency Supplies"],
          ["reunite", "Reunification"],
          ["drills", "Drill Compliance"],
        ].map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${
              tab === id ? "bg-accent/15 border-accent/50 text-steel-100" : "border-[var(--hairline)] text-steel-300 hover:text-steel-100"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {tab === "supply" && <SupplyCalc />}
        {tab === "reunite" && <Reunification />}
        {tab === "drills" && <DrillTracker />}
      </div>
    </div>
  );
}

function Field({ label, value, onChange, suffix, step = 1 }) {
  return (
    <label className="block">
      <span className="text-sm text-steel-300">{label}</span>
      <div className="mt-1.5 relative">
        <input
          type="number"
          value={value}
          step={step}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          className="field"
          style={{ paddingRight: suffix ? "3rem" : undefined }}
        />
        {suffix && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-steel-400 text-sm">{suffix}</span>}
      </div>
    </label>
  );
}

function Result({ label, value, big }) {
  return (
    <div className="panel p-5">
      <div className="text-xs uppercase tracking-wider text-steel-400 font-mono">{label}</div>
      <div className={`mt-1 font-display font-bold ${big ? "text-3xl text-accent-400" : "text-xl text-steel-100"}`}>{value}</div>
    </div>
  );
}

/* -------- Emergency Supply (FEMA-style: 1 gal water/person/day) -------- */
function SupplyCalc() {
  const [students, setStudents] = useState(850);
  const [staff, setStaff] = useState(95);
  const [days, setDays] = useState(3);

  const r = useMemo(() => {
    const people = students + staff;
    return {
      people,
      water: people * 1 * days, // gallons
      waterCases: Math.ceil((people * 1 * days) / 2.83), // ~24x16.9oz = 2.83 gal
      food: people * 3 * days, // meals/snacks
      blankets: people,
      kits: Math.ceil(people / 25), // 1 trauma kit per ~25
      sanitation: Math.ceil(people / 20), // portable units / supplies
    };
  }, [students, staff, days]);

  return (
    <div className="grid lg:grid-cols-[1fr_1fr] gap-6">
      <div className="panel p-6 space-y-4">
        <div className="grid sm:grid-cols-3 gap-4">
          <Field label="Students" value={students} onChange={setStudents} />
          <Field label="Staff" value={staff} onChange={setStaff} />
          <Field label="Shelter days" value={days} onChange={setDays} suffix="days" />
        </div>
        <p className="text-xs text-steel-400">
          Based on common emergency-planning ratios: 1 gallon of water per person
          per day, 3 meals/snacks per person per day. Adjust to your district's
          EOP standard.
        </p>
      </div>
      <div className="space-y-4">
        <Result label={`Water for ${r.people} people`} value={`${r.water.toLocaleString()} gal`} big />
        <div className="grid sm:grid-cols-2 gap-4">
          <Result label="Water (≈ cases of 24)" value={r.waterCases.toLocaleString()} />
          <Result label="Meals / snacks" value={r.food.toLocaleString()} />
          <Result label="Emergency blankets" value={r.blankets.toLocaleString()} />
          <Result label="Trauma / first-aid kits" value={r.kits.toLocaleString()} />
          <Result label="Sanitation units" value={r.sanitation.toLocaleString()} />
          <Result label="People on site" value={r.people.toLocaleString()} />
        </div>
      </div>
    </div>
  );
}

/* -------- Reunification throughput -------- */
function Reunification() {
  const [students, setStudents] = useState(850);
  const [stations, setStations] = useState(6);
  const [perStation, setPerStation] = useState(2.5); // minutes per reunification
  const [checkers, setCheckers] = useState(4);

  const r = useMemo(() => {
    const ratePerHour = stations * (60 / perStation); // reunifications/hour
    const totalMinutes = (students / stations) * perStation;
    return {
      ratePerHour,
      hours: totalMinutes / 60,
      perStudent: perStation,
      checkerLoad: students / Math.max(checkers, 1),
    };
  }, [students, stations, perStation, checkers]);

  return (
    <div className="grid lg:grid-cols-[1fr_1fr] gap-6">
      <div className="panel p-6 space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Students to reunify" value={students} onChange={setStudents} />
          <Field label="Reunification stations" value={stations} onChange={setStations} />
          <Field label="Minutes per reunification" value={perStation} onChange={setPerStation} suffix="min" step={0.5} />
          <Field label="ID / check-in staff" value={checkers} onChange={setCheckers} />
        </div>
        <p className="text-xs text-steel-400">
          Reunification is the slowest phase of most incidents. More parallel
          stations is the biggest lever on total time.
        </p>
      </div>
      <div className="space-y-4">
        <Result label="Estimated time to reunify all" value={`${r.hours.toFixed(1)} hrs`} big />
        <div className="grid sm:grid-cols-2 gap-4">
          <Result label="Throughput" value={`${Math.round(r.ratePerHour)}/hr`} />
          <Result label="Per-student time" value={`${r.perStudent} min`} />
          <Result label="Students / check-in staff" value={Math.round(r.checkerLoad).toLocaleString()} />
          <Result label="Stations" value={stations} />
        </div>
      </div>
    </div>
  );
}

/* -------- Drill compliance tracker -------- */
const REQUIRED_DRILLS = [
  { name: "Fire / Evacuation", freq: "Monthly", perYear: 9 },
  { name: "Lockdown", freq: "2x / year", perYear: 2 },
  { name: "Severe Weather / Shelter", freq: "2x / year", perYear: 2 },
  { name: "Secure / Hold", freq: "Annual", perYear: 1 },
  { name: "Evacuate (off-site)", freq: "Annual", perYear: 1 },
];

function DrillTracker() {
  const [done, setDone] = useState(() => REQUIRED_DRILLS.map(() => 0));

  const set = (i, v) =>
    setDone((d) => d.map((x, j) => (j === i ? Math.max(0, v) : x)));

  const totals = REQUIRED_DRILLS.reduce(
    (a, d, i) => ({ req: a.req + d.perYear, done: a.done + Math.min(done[i], d.perYear) }),
    { req: 0, done: 0 }
  );
  const pct = Math.round((totals.done / totals.req) * 100);

  return (
    <div className="grid lg:grid-cols-[1.4fr_1fr] gap-6">
      <div className="panel p-6">
        <div className="space-y-3">
          {REQUIRED_DRILLS.map((d, i) => {
            const complete = done[i] >= d.perYear;
            return (
              <div key={d.name} className="flex items-center justify-between gap-4 py-2 border-b border-[var(--hairline)] last:border-0">
                <div>
                  <div className="font-medium text-steel-100">{d.name}</div>
                  <div className="text-xs text-steel-400">Required: {d.freq} ({d.perYear}/yr)</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => set(i, done[i] - 1)} className="w-7 h-7 rounded-md border border-[var(--hairline)] text-steel-300 hover:text-steel-100">–</button>
                    <span className="w-8 text-center font-mono text-steel-100">{done[i]}</span>
                    <button onClick={() => set(i, done[i] + 1)} className="w-7 h-7 rounded-md border border-[var(--hairline)] text-steel-300 hover:text-steel-100">+</button>
                  </div>
                  <span className={`pill ${complete ? "pill-live" : "pill-progress"}`}>
                    {complete ? "Met" : "Open"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-4 text-xs text-steel-400">
          Texas drill requirements vary by year and rule updates — confirm
          current counts with TxSSC and your safety committee.
        </p>
      </div>
      <div className="space-y-4">
        <div className="panel silver-edge p-6 text-center">
          <div className="text-xs uppercase tracking-wider text-steel-400 font-mono">Compliance</div>
          <div className="mt-2 font-display text-6xl font-extrabold text-accent-400">{pct}%</div>
          <div className="mt-3 h-2 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-accent-400 to-accent-600 transition-all" style={{ width: `${pct}%` }} />
          </div>
          <div className="mt-3 text-sm text-steel-300">{totals.done} of {totals.req} required drills logged</div>
        </div>
      </div>
    </div>
  );
}
