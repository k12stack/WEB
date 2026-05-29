"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, CartesianGrid,
} from "recharts";

const usd = (n) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const usdM = (n) => `$${(n / 1_000_000).toFixed(1)}M`;

// ---- Demo program data. Replace with your real bond program. ----
const PROJECTS = [
  { name: "New Elementary #12", category: "New Construction", budget: 48_000_000, committed: 44_500_000, spent: 31_200_000, complete: 62, status: "Construction", phase: "Vertical" },
  { name: "High School Renovation", category: "Renovation", budget: 32_500_000, committed: 30_100_000, spent: 27_800_000, complete: 88, status: "Construction", phase: "Finishes" },
  { name: "District Safety & Security", category: "Safety", budget: 14_200_000, committed: 12_900_000, spent: 9_400_000, complete: 71, status: "Construction", phase: "Installation" },
  { name: "Technology Refresh", category: "Technology", budget: 9_800_000, committed: 9_800_000, spent: 8_900_000, complete: 95, status: "Closeout", phase: "Deployment" },
  { name: "Transportation Center", category: "New Construction", budget: 18_600_000, committed: 6_200_000, spent: 2_100_000, complete: 14, status: "Design", phase: "DD" },
  { name: "Stadium Improvements", category: "Athletics", budget: 21_000_000, committed: 19_400_000, spent: 12_700_000, complete: 55, status: "Construction", phase: "Structure" },
  { name: "HVAC & Energy Upgrades", category: "Renovation", budget: 16_400_000, committed: 11_800_000, spent: 7_300_000, complete: 46, status: "Construction", phase: "Mechanical" },
  { name: "Fine Arts Addition", category: "New Construction", budget: 12_300_000, committed: 1_900_000, spent: 600_000, complete: 6, status: "Design", phase: "SD" },
];

const STATUS_COLORS = {
  Design: "#9AA7B8",
  Construction: "#4D9FFF",
  Closeout: "#4ADE80",
};
const PIE_COLORS = ["#4D9FFF", "#7CC4FF", "#2E7BE0", "#9AA7B8", "#C7D0DC", "#4ADE80"];

export default function BondDashboard() {
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("budget");

  const statuses = ["All", ...new Set(PROJECTS.map((p) => p.status))];

  const filtered = useMemo(() => {
    let list = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.status === filter);
    return [...list].sort((a, b) => b[sort] - a[sort]);
  }, [filter, sort]);

  const totals = useMemo(() => {
    const t = PROJECTS.reduce(
      (a, p) => ({
        budget: a.budget + p.budget,
        committed: a.committed + p.committed,
        spent: a.spent + p.spent,
      }),
      { budget: 0, committed: 0, spent: 0 }
    );
    const weighted =
      PROJECTS.reduce((a, p) => a + p.complete * p.budget, 0) / t.budget;
    return { ...t, complete: weighted, remaining: t.budget - t.spent };
  }, []);

  const byCategory = useMemo(() => {
    const map = {};
    PROJECTS.forEach((p) => (map[p.category] = (map[p.category] || 0) + p.budget));
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, []);

  const barData = filtered.map((p) => ({
    name: p.name.length > 16 ? p.name.slice(0, 15) + "…" : p.name,
    Budget: p.budget / 1e6,
    Spent: p.spent / 1e6,
  }));

  return (
    <div className="wrap py-14 md:py-20">
      <div className="text-sm text-steel-400 font-mono">
        <Link href="/tools" className="hover:text-accent">Knowledge Stack</Link>
        <span className="mx-2 opacity-50">/</span>
        <span className="text-steel-200">Bond Dashboard</span>
      </div>
      <h1 className="font-display text-4xl md:text-5xl font-bold mt-3">Bond Project Dashboard</h1>
      <p className="mt-4 text-lg text-steel-300 max-w-2xl">
        A live view of a capital bond program — budget, commitments, spend, and
        completion. This runs on demo data; swap in your projects in one file.
      </p>

      {/* KPIs */}
      <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Kpi label="Program budget" value={usdM(totals.budget)} sub={usd(totals.budget)} />
        <Kpi label="Committed" value={usdM(totals.committed)} sub={`${((totals.committed / totals.budget) * 100).toFixed(0)}% of budget`} />
        <Kpi label="Spent to date" value={usdM(totals.spent)} sub={`${((totals.spent / totals.budget) * 100).toFixed(0)}% of budget`} accent />
        <Kpi label="Remaining" value={usdM(totals.remaining)} sub={`${totals.complete.toFixed(0)}% complete`} />
      </div>

      {/* Charts */}
      <div className="mt-6 grid lg:grid-cols-[1.6fr_1fr] gap-6">
        <div className="panel p-6">
          <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
            <h3 className="font-display text-lg font-semibold">Budget vs. spend by project</h3>
            <span className="font-mono text-xs text-steel-400">$ millions</span>
          </div>
          <div style={{ width: "100%", height: 320 }}>
            <ResponsiveContainer>
              <BarChart data={barData} margin={{ top: 5, right: 8, left: -16, bottom: 40 }}>
                <CartesianGrid stroke="rgba(199,208,220,0.08)" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: "#6E7E94", fontSize: 11 }} angle={-35} textAnchor="end" interval={0} />
                <YAxis tick={{ fill: "#6E7E94", fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ background: "#0E1B30", border: "1px solid rgba(199,208,220,0.2)", borderRadius: 10, color: "#EAF0F8" }}
                  formatter={(v) => `$${v.toFixed(1)}M`}
                  cursor={{ fill: "rgba(77,159,255,0.06)" }}
                />
                <Bar dataKey="Budget" fill="#22406B" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Spent" fill="#4D9FFF" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel p-6">
          <h3 className="font-display text-lg font-semibold mb-4">Allocation by category</h3>
          <div style={{ width: "100%", height: 250 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={byCategory} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={2}>
                  {byCategory.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} stroke="#0A1424" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: "#0E1B30", border: "1px solid rgba(199,208,220,0.2)", borderRadius: 10, color: "#EAF0F8" }}
                  formatter={(v) => usdM(v)}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 space-y-1.5">
            {byCategory.map((c, i) => (
              <div key={c.name} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-steel-300">
                  <span className="w-2.5 h-2.5 rounded-sm" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                  {c.name}
                </span>
                <span className="font-mono text-steel-200">{usdM(c.value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filters + table */}
      <div className="mt-6 panel p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div className="flex flex-wrap gap-2">
            {statuses.map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`px-3 py-1.5 rounded-lg text-sm border transition-colors ${
                  filter === s ? "bg-accent/15 border-accent/50 text-steel-100" : "border-[var(--hairline)] text-steel-300 hover:text-steel-100"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-sm text-steel-300">
            Sort by
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="field !w-auto !py-1.5">
              <option value="budget">Budget</option>
              <option value="spent">Spent</option>
              <option value="complete">% Complete</option>
            </select>
          </label>
        </div>

        <div className="overflow-x-auto -mx-2">
          <table className="w-full text-sm min-w-[680px]">
            <thead>
              <tr className="text-left text-steel-400 font-mono text-xs uppercase tracking-wider border-b border-[var(--hairline)]">
                <th className="py-3 px-2">Project</th>
                <th className="py-3 px-2">Status</th>
                <th className="py-3 px-2 text-right">Budget</th>
                <th className="py-3 px-2 text-right">Spent</th>
                <th className="py-3 px-2 w-40">Complete</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.name} className="border-b border-[var(--hairline)] hover:bg-white/[0.02]">
                  <td className="py-3.5 px-2">
                    <div className="font-medium text-steel-100">{p.name}</div>
                    <div className="text-xs text-steel-400">{p.category} · {p.phase}</div>
                  </td>
                  <td className="py-3.5 px-2">
                    <span className="pill" style={{ color: STATUS_COLORS[p.status], borderColor: STATUS_COLORS[p.status] + "66" }}>
                      {p.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-2 text-right font-mono text-steel-200">{usdM(p.budget)}</td>
                  <td className="py-3.5 px-2 text-right font-mono text-steel-200">{usdM(p.spent)}</td>
                  <td className="py-3.5 px-2">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <div className="h-full rounded-full bg-gradient-to-r from-accent-400 to-accent-600" style={{ width: `${p.complete}%` }} />
                      </div>
                      <span className="font-mono text-xs text-steel-300 w-9 text-right">{p.complete}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="mt-4 text-xs text-steel-400">
        Demo data for illustration. Edit the <span className="font-mono">PROJECTS</span> array in
        <span className="font-mono"> app/tools/bond-dashboard/page.js</span> to load your program.
      </p>
    </div>
  );
}

function Kpi({ label, value, sub, accent }) {
  return (
    <div className={`panel p-5 ${accent ? "silver-edge" : ""}`}>
      <div className="text-xs uppercase tracking-wider text-steel-400 font-mono">{label}</div>
      <div className={`mt-1 font-display text-3xl font-bold ${accent ? "text-accent-400" : "text-steel-100"}`}>{value}</div>
      <div className="mt-1 text-xs text-steel-400">{sub}</div>
    </div>
  );
}
