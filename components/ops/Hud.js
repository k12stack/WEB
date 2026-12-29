"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ModeToggle from "./ModeToggle";
import Scene from "./Scene";
import { TROUBLE } from "@/lib/ops/words";

const TONE_VAR = { ok: "var(--hud-ok)", warn: "var(--hud-warn)", bad: "var(--hud-bad)", off: "var(--hud-off)" };
const NAMES = { claude: "Claude", supabase: "Supabase", github: "GitHub", vercel: "Vercel", resend: "Resend" };

function ago(iso) {
  const mins = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (mins < 2) return "just now";
  if (mins < 60) return mins + " min ago";
  if (mins < 60 * 36) return Math.round(mins / 60) + " hr ago";
  return Math.round(mins / 1440) + " days ago";
}
const stateText = (s) => s.status === "live" ? "Live" : s.status === "entered" ? "Updated " + ago(s.asOf) : s.status === "error" ? "Error" : "Standing by";
const SHORT = { claude: "AI", supabase: "DB", github: "Git", vercel: "Web", resend: "Mail", domain: "DNS" };
const WAIT = 15_000; // how long to wait for usage before saying it isn't coming
const ORDER_LEFT = ["claude", "supabase"]; // the two tallest cards; the rest stack on the right
const ORDER_RIGHT = ["github", "vercel", "resend", "domain"];

function fmt(v, unit) {
  if (unit === "bytes") {
    if (v >= 1024 ** 3) return (v / 1024 ** 3).toFixed(2) + " GB";
    if (v >= 1024 ** 2) return (v / 1024 ** 2).toFixed(1) + " MB";
    if (v >= 1024) return (v / 1024).toFixed(0) + " KB";
    return v + " B";
  }
  if (unit === "percent") return Number(v) + "%";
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
  if (!m) return stateText(s);
  if (m.unit === "percent") return m.value + "% used";
  if (m.limit) return Math.round((m.value / m.limit) * 100) + "% of " + fmt(m.limit, m.unit);
  return fmt(m.value, m.unit);
}

function Card({ s, i }) {
  const tone = sourceTone(s);
  return (
    <section className="ops-card" data-tone={tone} style={{ "--i": i, "--tone": TONE_VAR[tone] }} aria-labelledby={"ops-" + s.id}>
      <div className="ops-card-head">
        <span className="ops-dot" data-live={s.status === "live" || s.status === "entered" ? 1 : 0} aria-hidden="true" />
        <h2 id={"ops-" + s.id}>{s.name}</h2>
        {s.plan ? <span className="ops-plan">{s.plan}</span> : null}
        <span className="ops-state">{stateText(s)}</span>
      </div>
      {s.metrics.map((m) => {
        const t = metricTone(m), pct = m.limit ? Math.min(100, (m.value / m.limit) * 100) : null;
        return (
          <div className="ops-metric" data-limit={m.limit ? 1 : 0} key={m.label} style={{ "--tone": t ? TONE_VAR[t] : "var(--hud-ink)" }}>
            <div className="ops-metric-row">
              <span className="ops-metric-label">{m.label}</span>
              <span className="ops-metric-value">{fmt(m.value, m.unit)}</span>
              {m.limit && m.unit !== "percent" ? <span className="ops-metric-of">of {fmt(m.limit, m.unit)}{m.unverifiedLimit ? " (limit not confirmed)" : ""}</span> : null}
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

// The readings console: a drawer that slides in from the top bar. Cards never open it.
function Readings({ fields, open, onClose, onSaved }) {
  const ref = useRef(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(null);
  useEffect(() => {
    const d = ref.current; if (!d) return;
    if (open && !d.open) { setErr(null); d.showModal(); } else if (!open && d.open) d.close();
  }, [open]);
  const groups = Object.keys(NAMES).map((id) => ({ id, list: fields.filter((f) => f.source === id && !f.live) })).filter((g) => g.list.length);

  async function save(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget), readings = {};
    for (const f of fields) {
      if (f.live) continue;
      const raw = String(form.get(f.source + "." + f.key) ?? "").trim();
      const before = f.value === null ? "" : String(f.value);
      if (raw === before) continue;
      (readings[f.source] ||= {})[f.key] = raw === "" ? null : Number(raw);
    }
    if (!Object.keys(readings).length) { onClose(); return; }
    setBusy(true); setErr(null);
    try {
      const res = await fetch("/api/ops/readings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ readings }), signal: AbortSignal.timeout(20_000) });
      if (res.status === 401) { window.location.href = "/ops/login"; return; }
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || "Couldn't save.");
      await onSaved(); onClose();
    } catch (x) { setErr(x.name === "TimeoutError" ? "Saving took too long. Check the numbers, then try again." : String(x.message || x)); } finally { setBusy(false); }
  }

  return (
    <dialog ref={ref} className="ops-drawer" onClose={onClose} aria-labelledby="ops-readings-title">
      <form onSubmit={save} key={open ? "open" : "shut"}>
        <div className="ops-drawer-head">
          <h2 id="ops-readings-title">Update readings</h2>
          <button type="button" className="ops-btn" onClick={onClose}>Close</button>
        </div>
        <p className="ops-note">Enter what each service shows now. Leave a box empty to clear it.</p>
        {groups.map((g) => (
          <fieldset key={g.id} className="ops-fieldset">
            <legend>{NAMES[g.id]}</legend>
            {g.list.map((f) => (
              <label key={f.key} className="ops-field">
                <span>{f.label}</span>
                <span className="ops-input">
                  <input name={f.source + "." + f.key} type="number" inputMode="decimal" min="0" max={f.max ?? undefined} step="any" defaultValue={f.value ?? ""} />
                  <em>{f.input}</em>
                </span>
              </label>
            ))}
          </fieldset>
        ))}
        {err ? <p className="ops-error" role="alert">{err}</p> : null}
        <button type="submit" className="ops-btn ops-btn-primary" disabled={busy}>{busy ? "Saving…" : "Save readings"}</button>
      </form>
    </dialog>
  );
}

export default function Hud() {
  const [editing, setEditing] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [clock, setClock] = useState("");

  const [busy, setBusy] = useState(true);
  const load = useCallback(async (fresh) => {
    setBusy(true);
    try {
      const res = await fetch("/api/ops/data" + (fresh ? "?fresh=1" : ""), { cache: "no-store", signal: AbortSignal.timeout(WAIT) });
      if (res.status === 401) { window.location.href = "/ops/login"; return; }
      if (!res.ok) throw new Error("The console could not load usage (" + res.status + ").");
      const body = await res.json();
      setData(body); setError(null);
      // A signed-out read right after the owner's stores the copy of the readings that visitors see.
      if (body.owner) setTimeout(() => fetch("/api/ops/data", { credentials: "omit", cache: "no-store" }).catch(() => {}), 800);
    } catch (e) {
      setError(e.name === "TimeoutError" || e.name === "AbortError" ? "Usage is taking too long to load."
        : e instanceof TypeError ? "The console could not be reached. Check your connection." : String(e.message || e));
    } finally { setBusy(false); }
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
  const right = sources.filter((s) => !ORDER_LEFT.includes(s.id)).sort((a, b) => ORDER_RIGHT.indexOf(a.id) - ORDER_RIGHT.indexOf(b.id));
  const nodes = sources.map((s) => {
    const m = s.metrics.find((x) => x.limit);
    return { id: s.id, name: s.name, short: SHORT[s.id] || s.name.slice(0, 3), tone: sourceTone(s), pct: m ? Math.min(1, m.value / m.limit) : null, headline: headline(s) };
  });

  return (
    <div className="ops-shell">
      <header className="ops-top">
        <h1>K12 Stack operations</h1>
        <span className="ops-sub">{data ? "Updated " + new Date(data.at).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }) : busy ? "Loading usage…" : "Usage unavailable"}</span>
        <span className="ops-spacer" />
        <span className="ops-clock" aria-hidden="true">{clock}</span>
        <ModeToggle />
        {data?.owner ? (
          <>
            <button type="button" className="ops-btn" onClick={() => setEditing(true)}>Update readings</button>
            <button type="button" className="ops-btn" onClick={() => load(true)}>Refresh</button>
            <form method="post" action="/api/ops/logout"><button type="submit" className="ops-btn">Sign out</button></form>
          </>
        ) : (
          <>
            <a className="ops-btn" href="/">K12 Stack home</a>
            <a className="ops-owner" href="/ops/login">Owner sign-in</a>
          </>
        )}
      </header>

      <div>
        {data?.sample ? <p className="ops-banner" role="status">Sample data. This is not your live usage.</p> : null}
        {!error && data?.ownerUnknown ? <p className="ops-banner" role="status">{TROUBLE}</p> : null}
        {error ? (
          <p className="ops-banner" role="alert">
            {error} {data ? "The numbers below are from " + new Date(data.at).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }) + "." : "Nothing is wrong with K12 Stack itself."}{" "}
            <button type="button" className="ops-btn" onClick={() => load(false)} disabled={busy}>{busy ? "Trying…" : "Try again"}</button>
          </p>
        ) : null}
        <div className="ops-main" style={{ marginTop: data?.sample || error || data?.ownerUnknown ? 16 : 0 }}>
          <div className="ops-col ops-col-left">{left.map((s, i) => <Card key={s.id} s={s} i={i} />)}</div>
          <div className="ops-stage">
            {nodes.length ? <Scene nodes={nodes} score={done} total={gates.length} /> : null}
            <p className="ops-stage-caption">Move the pointer to turn the model. Light follows the path work takes between services.</p>
          </div>
          <div className="ops-col ops-col-right">{right.map((s, i) => <Card key={s.id} s={s} i={i + 2} />)}</div>
        </div>
      </div>

      <Readings fields={data?.fields || []} open={editing} onClose={() => setEditing(false)} onSaved={() => load(false)} />

      {gates.length ? <section className="ops-card ops-ready" data-tone={done === gates.length && gates.length ? "ok" : "warn"} style={{ "--i": 6 }} aria-labelledby="ops-ready">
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
      </section> : null}
    </div>
  );
}
