"use client";

import { useCallback, useEffect, useState } from "react";
import Scene from "./Scene";

const TONE_VAR = { ok: "var(--hud-ok)", warn: "var(--hud-warn)", bad: "var(--hud-bad)", off: "var(--hud-off)" };
const STATE = { live: "Live", manual: "Check by hand", not_connected: "Not connected", error: "Error" };
const SHORT = { claude: "AI", supabase: "DB", github: "Git", vercel: "Web", resend: "Mail", domain: "DNS" };
const ORDER_LEFT = ["claude", "supabase", "resend"];

function fmt(v, unit) {
  if (unit === "bytes") {
    if (v >= 1024 ** 3) return (v / 1024 ** 3).toFixed(2) + " GB";
    if (v >= 1024 ** 2) return (v / 1024 ** 2).toFixed(1) + " MB";
    if (v >= 1024) return (v / 1024).toFixed(0) + " KB";
    return v + " B";
  }
  const n = Number(v).toLocaleString("en-US");
  return unit === "minutes" ? n + " min" : unit === "days" ? n + " days" : n;
}

function metricTone(m) {
  if (m.limit) { const p = m.value / m.limit; return p >= 0.9 ? "bad" : p >= 0.7 ? "warn" : "ok"; }
  if (m.badWhenAbove !== undefined) return m.value > m.badWhenAbove ? "bad" : "ok";
  if (m.goodWhenAbove !== undefined) return m.value > m.goodWhenAbove ? "ok" : "warn";
  return null;
}

function sourceTone(s) {
  if (s.status === "error" || s.flag) return "bad";
  if (s.status === "not_connected") return "off";
  const tones = s.metrics.map(metricTone);
  if (tones.includes("bad")) return "bad";
  if (tones.includes("warn")) return "warn";
  if (tones.includes("ok")) return "ok";
  return "off";
}

function headline(s) {
  const m = s.metrics.find((x) => x.limit) || s.metrics[0];
  if (!m) return STATE[s.status];
  if (m.limit) return Math.round((m.value / m.limit) * 100) + "% of " + fmt(m.limit, m.unit);
  return fmt(m.value, m.unit);
}

function Card({ s, i }) {
  const tone = sourceTone(s);
  return (
    <section className="ops-card" data-tone={tone} style={{ "--i": i, "--tone": TONE_VAR[tone] }} aria-labelledby={"ops-" + s.id}>
      <div className="ops-card-head">
        <span className="ops-dot" data-live={s.status === "live" ? 1 : 0} aria-hidden="true" />
        <h2 id={"ops-" + s.id}>{s.name}</h2>
        {s.plan ? <span className="ops-plan">{s.plan}</span> : null}
        <span className="ops-state">{STATE[s.status]}</span>
      </div>
      {s.metrics.map((m) => {
        const t = metricTone(m), pct = m.limit ? Math.min(100, (m.value / m.limit) * 100) : null;
        return (
          <div className="ops-metric" data-limit={m.limit ? 1 : 0} key={m.label} style={{ "--tone": t ? TONE_VAR[t] : "var(--hud-ink)" }}>
            <div className="ops-metric-row">
              <span className="ops-metric-label">{m.label}</span>
              <span className="ops-metric-value">{fmt(m.value, m.unit)}</span>
              {m.limit ? <span className="ops-metric-of">of {fmt(m.limit, m.unit)}{m.unverifiedLimit ? " (limit not confirmed)" : ""}</span> : null}
            </div>
            {pct !== null ? (
              <div className="ops-bar" role="meter" aria-label={m.label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)}>
                <i style={{ "--w": pct + "%" }} />
              </div>
            ) : null}
          </div>
        );
      })}
      {s.flag ? <p className="ops-flag">{s.flag}</p> : null}
      {s.detail ? <p className="ops-note">{s.detail}</p> : null}
      {s.note ? <p className="ops-note">{s.note}</p> : null}
      {s.href ? <a className="ops-link" href={s.href} target="_blank" rel="noreferrer">Open {s.name} usage</a> : null}
    </section>
  );
}

export default function Hud() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [clock, setClock] = useState("");

  const load = useCallback(async (fresh) => {
    try {
      const res = await fetch("/api/ops/data" + (fresh ? "?fresh=1" : ""), { cache: "no-store" });
      if (res.status === 401) { window.location.href = "/ops/login"; return; }
      if (!res.ok) throw new Error("The console could not load usage (" + res.status + ").");
      setData(await res.json()); setError(null);
    } catch (e) { setError(String(e.message || e)); }
  }, []);

  useEffect(() => { load(false); const t = setInterval(() => load(false), 60_000); return () => clearInterval(t); }, [load]);
  useEffect(() => {
    const tick = () => setClock(new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", second: "2-digit" }));
    tick(); const t = setInterval(tick, 1000); return () => clearInterval(t);
  }, []);

  const sources = data?.sources || [];
  const gates = data?.gates || [];
  const done = gates.filter((g) => g.done).length;
  const left = sources.filter((s) => ORDER_LEFT.includes(s.id));
  const right = sources.filter((s) => !ORDER_LEFT.includes(s.id));
  const nodes = sources.map((s) => {
    const m = s.metrics.find((x) => x.limit);
    return { id: s.id, name: s.name, short: SHORT[s.id] || s.name.slice(0, 3), tone: sourceTone(s), pct: m ? Math.min(1, m.value / m.limit) : null, headline: headline(s) };
  });

  return (
    <div className="ops-shell">
      <header className="ops-top">
        <h1>K12 Stack operations</h1>
        <span className="ops-sub">{data ? "Updated " + new Date(data.at).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }) : "Loading usage…"}</span>
        <span className="ops-spacer" />
        <span className="ops-clock" aria-hidden="true">{clock}</span>
        <button type="button" className="ops-btn" onClick={() => load(true)}>Refresh</button>
        <form method="post" action="/api/ops/logout"><button type="submit" className="ops-btn">Sign out</button></form>
      </header>

      <div>
        {data?.sample ? <p className="ops-banner" role="status">Sample data. This is not your live usage.</p> : null}
        {error ? <p className="ops-banner" role="alert">{error}</p> : null}
        <div className="ops-main" style={{ marginTop: data?.sample || error ? 16 : 0 }}>
          <div className="ops-col ops-col-left">{left.map((s, i) => <Card key={s.id} s={s} i={i} />)}</div>
          <div className="ops-stage">
            {nodes.length ? <Scene nodes={nodes} score={done} total={gates.length} /> : null}
            <p className="ops-stage-caption">Move the pointer to turn the model. Light follows the path work takes between services.</p>
          </div>
          <div className="ops-col ops-col-right">{right.map((s, i) => <Card key={s.id} s={s} i={i + 3} />)}</div>
        </div>
      </div>

      <section className="ops-card ops-ready" data-tone={done === gates.length && gates.length ? "ok" : "warn"} style={{ "--i": 6 }} aria-labelledby="ops-ready">
        <div className="ops-ready-score">
          <b>{done} / {gates.length}</b>
          <span id="ops-ready">Market-readiness gates</span>
        </div>
        <ul className="ops-gates">
          {gates.map((g) => (
            <li key={g.id} className="ops-gate" data-done={g.done ? 1 : 0} style={{ "--tone": g.done ? TONE_VAR.ok : TONE_VAR.warn }}>
              <span className="ops-dot" aria-hidden="true" />
              <span><b>{g.label}</b> <span className="ops-metric-of">{g.done ? "Done" : "Open"}</span><small>{g.detail} ({g.tasks})</small></span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
