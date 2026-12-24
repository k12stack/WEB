"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

// Software true-cost calculator: what a district really spends on
// operations software over five years, and where systems overlap.

const usd = (n) => (isFinite(n) ? n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }) : "—");
const usd2 = (n) => (isFinite(n) ? n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 }) : "—");

const AREAS = [
  "Finance and purchasing",
  "Maintenance and work orders",
  "Facility rentals",
  "Capital projects",
  "Human resources",
  "Energy",
  "Transportation",
  "Help desk and IT",
  "Board and records",
  "Communications",
  "Other",
];

let nextId = 6;
const START = [
  { id: 1, name: "ERP / financial system", area: "Finance and purchasing", cost: 180000, esc: 5 },
  { id: 2, name: "Work order system", area: "Maintenance and work orders", cost: 42000, esc: 4 },
  { id: 3, name: "Second work order tool (one department)", area: "Maintenance and work orders", cost: 12000, esc: 6 },
  { id: 4, name: "Facility rental scheduling", area: "Facility rentals", cost: 15000, esc: 5 },
  { id: 5, name: "Construction project management", area: "Capital projects", cost: 60000, esc: 7 },
];

export default function SoftwareCostPage() {
  const [rows, setRows] = useState(START);
  const [students, setStudents] = useState(25000);
  const [years, setYears] = useState(5);

  const update = (id, key, val) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, [key]: val } : r)));
  const add = () => setRows((rs) => [...rs, { id: nextId++, name: "", area: "Other", cost: 0, esc: 5 }]);
  const remove = (id) => setRows((rs) => rs.filter((r) => r.id !== id));

  const r = useMemo(() => {
    const n = Math.max(1, Math.min(10, Math.round(years)));
    const projected = (row) => {
      let total = 0;
      for (let y = 0; y < n; y++) total += row.cost * Math.pow(1 + row.esc / 100, y);
      return total;
    };
    const annual = rows.reduce((s, x) => s + x.cost, 0);
    const total = rows.reduce((s, x) => s + projected(x), 0);
    const byArea = {};
    rows.forEach((x) => {
      byArea[x.area] = byArea[x.area] || [];
      byArea[x.area].push(x);
    });
    const overlaps = Object.entries(byArea)
      .filter(([area, list]) => area !== "Other" && list.length > 1)
      .map(([area, list]) => {
        const keep = list.reduce((a, b) => (projected(a) <= projected(b) ? a : b));
        const savings = list.filter((x) => x !== keep).reduce((s, x) => s + projected(x), 0);
        return { area, count: list.length, savings };
      });
    const savings = overlaps.reduce((s, o) => s + o.savings, 0);
    const lastYear = rows.reduce((s, x) => s + x.cost * Math.pow(1 + x.esc / 100, n - 1), 0);
    return { n, annual, total, overlaps, savings, lastYear, growth: annual ? (lastYear / annual - 1) * 100 : 0 };
  }, [rows, years]);

  return (
    <div className="wrap py-14 md:py-20">
      <div className="text-sm text-steel-400 font-mono">
        <Link href="/tools" className="tap hover:text-accent">Knowledge</Link>
        <span className="mx-2 opacity-50" aria-hidden="true">/</span>
        <span className="text-steel-200">Software true cost</span>
      </div>
      <h1 className="font-display text-4xl md:text-5xl font-bold mt-3">Software true-cost calculator</h1>
      <p className="mt-4 text-lg text-steel-300 max-w-2xl">
        List the operations systems you pay for, what each costs a year and its price escalator. See what
        they will cost over the next five years, what that is per student, and where two systems do the
        same job. The example rows are placeholders: replace them with your own.
      </p>

      <div className="mt-10 panel relative p-6 overflow-x-auto">
        <table className="w-full text-sm min-w-[44rem]">
          <thead>
            <tr className="text-left text-steel-400">
              <th className="py-2 pr-3 font-medium">System</th>
              <th className="py-2 pr-3 font-medium">Area</th>
              <th className="py-2 pr-3 font-medium">Annual cost</th>
              <th className="py-2 pr-3 font-medium">Escalator</th>
              <th className="py-2 font-medium sr-only">Remove</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((x) => (
              <tr key={x.id} className="border-t border-[var(--hairline)]">
                <td className="py-2 pr-3">
                  <input className="field" aria-label="System" value={x.name} placeholder="System name" onChange={(e) => update(x.id, "name", e.target.value)} />
                </td>
                <td className="py-2 pr-3">
                  <select className="field" aria-label="Area" value={x.area} onChange={(e) => update(x.id, "area", e.target.value)}>
                    {AREAS.map((a) => (
                      <option key={a}>{a}</option>
                    ))}
                  </select>
                </td>
                <td className="py-2 pr-3 w-40">
                  <input type="number" step={1000} className="field" aria-label="Annual cost in dollars" value={x.cost} onChange={(e) => update(x.id, "cost", parseFloat(e.target.value) || 0)} />
                </td>
                <td className="py-2 pr-3 w-28">
                  <input type="number" step={0.5} className="field" aria-label="Yearly price increase, percent" value={x.esc} onChange={(e) => update(x.id, "esc", parseFloat(e.target.value) || 0)} />
                </td>
                <td className="py-2 text-right">
                  <button type="button" onClick={() => remove(x.id)} className="tap text-steel-400 hover:text-accent" aria-label={`Remove ${x.name || "this system"}`}>Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-4 flex flex-wrap items-end gap-4">
          <button type="button" onClick={add} className="btn btn-ghost">Add a system</button>
          <label className="block w-44">
            <span className="text-sm text-steel-300">Students enrolled</span>
            <input type="number" step={100} className="field mt-1.5" value={students} onChange={(e) => setStudents(parseFloat(e.target.value) || 0)} />
          </label>
          <label className="block w-32">
            <span className="text-sm text-steel-300">Years</span>
            <input type="number" min={1} max={10} className="field mt-1.5" value={years} onChange={(e) => setYears(parseFloat(e.target.value) || 1)} />
          </label>
        </div>
      </div>

      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Result label={r.n + "-year total"} value={usd(r.total)} big accent />
        <Result label="Spent this year" value={usd(r.annual)} />
        <Result label="Per student per year" value={usd2(students ? r.annual / students : NaN)} />
        <Result label={"Annual cost in year " + r.n} value={usd(r.lastYear) + " (+" + r.growth.toFixed(0) + "%)"} />
      </div>

      <div className="mt-6 panel p-6">
        <div className="text-xs uppercase tracking-wider text-steel-400 font-mono">Overlap</div>
        {r.overlaps.length === 0 ? (
          <p className="mt-2 text-steel-300">No area has more than one system. Overlap usually hides in departments that bought their own tools; check with each one.</p>
        ) : (
          <>
            <ul className="mt-3 space-y-2">
              {r.overlaps.map((o) => (
                <li key={o.area} className="text-steel-200">
                  <span className="font-semibold text-steel-100">{o.area}:</span> {o.count} systems. Keeping only the least
                  expensive would free about {usd(o.savings)} over {r.n} years.
                </li>
              ))}
            </ul>
            <p className="mt-3 font-display text-xl text-accent-400">
              {usd(r.savings)} over {r.n} years could go back to students.
            </p>
          </>
        )}
      </div>

      <p className="mt-4 text-xs text-steel-400 max-w-3xl">
        License and subscription costs only. Add implementation, training, integrations and the staff time
        spent re-keying data between systems for the full picture. Nothing you type leaves your browser.
      </p>
      <button type="button" onClick={() => window.print()} className="mt-4 btn btn-ghost">Print this page</button>
    </div>
  );
}

function Result({ label, value, big, accent }) {
  return (
    <div className={`panel p-5 ${accent ? "silver-edge" : ""}`}>
      <div className="text-xs uppercase tracking-wider text-steel-400 font-mono">{label}</div>
      <div className={`mt-1 font-display font-bold ${big ? "text-3xl text-accent-400" : "text-xl text-steel-100"}`}>{value}</div>
    </div>
  );
}
