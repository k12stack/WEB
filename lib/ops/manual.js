// Readings the owner enters by hand, for numbers no provider will hand over (Claude limits,
// Supabase egress) and for any service whose token isn't connected yet. A live reading always
// wins over a hand-entered one for the same number.
import { LIMITS } from "./limits";

const MB = 1024 * 1024, GB = 1024 * MB;

// key: stored name. scale: multiply what the owner types to get the stored unit.
// live: the label of the live metric this replaces, if a token can supply it.
export const FIELDS = [
  { source: "claude", key: "session_pct", label: "Current session used", input: "%", unit: "percent", limit: 100, max: 100 },
  { source: "claude", key: "weekly_pct", label: "Weekly limit used", input: "%", unit: "percent", limit: 100, max: 100 },
  { source: "claude", key: "fable_pct", label: "Fable limit used", input: "%", unit: "percent", limit: 100, max: 100 },
  { source: "supabase", key: "db_mb", label: "Database size", input: "MB", unit: "bytes", scale: MB, limit: LIMITS.supabase.dbBytes, live: true },
  { source: "supabase", key: "mau", label: "Active users, 30 days", input: "users", unit: "count", limit: LIMITS.supabase.monthlyActiveUsers, live: true },
  { source: "supabase", key: "storage_mb", label: "File storage", input: "MB", unit: "bytes", scale: MB, limit: LIMITS.supabase.storageBytes, live: true },
  { source: "supabase", key: "egress_gb", label: "Egress this month", input: "GB", unit: "bytes", scale: GB, limit: LIMITS.supabase.egressBytes },
  { source: "github", key: "actions_min", label: "Actions minutes this month", input: "minutes", unit: "minutes", limit: LIMITS.github.actionsMinutes, live: true },
  { source: "vercel", key: "deployments_day", label: "Deployments, 24 hours", input: "deployments", unit: "count", limit: LIMITS.vercel.deploymentsPerDay, live: true },
  { source: "resend", key: "emails_month", label: "Emails sent this month", input: "emails", unit: "count", limit: LIMITS.resend.emailsPerMonth, live: true },
  { source: "resend", key: "emails_day", label: "Emails sent, 24 hours", input: "emails", unit: "count", limit: LIMITS.resend.emailsPerDay, live: true },
];

// Keep only known numbers in range. Anything else is dropped.
export function cleanValues(source, values) {
  const out = {};
  for (const f of FIELDS) {
    if (f.source !== source || !values || !(f.key in values)) continue;
    const raw = values[f.key];
    if (raw === null || raw === "") { out[f.key] = null; continue; }
    const n = Number(raw);
    if (!Number.isFinite(n) || n < 0 || n > (f.max ?? 1e9)) continue;
    out[f.key] = Math.round(n * 100) / 100;
  }
  return out;
}

export function mergeManual(current, source, values) {
  const next = { ...(current && typeof current === "object" ? current : {}) };
  const v = { ...(next[source]?.v || {}) };
  for (const [k, val] of Object.entries(values)) { if (val === null) delete v[k]; else v[k] = val; }
  next[source] = { at: new Date().toISOString(), v };
  return next;
}

// Lay hand-entered readings over what the providers returned.
export function applyManual(body, manual) {
  const m = manual && typeof manual === "object" ? manual : {};
  const sources = body.sources.map((s) => {
    const entry = m[s.id];
    const fields = FIELDS.filter((f) => f.source === s.id && entry?.v && Number.isFinite(entry.v[f.key]));
    if (!fields.length) return s;
    const metric = (f) => ({ label: f.label, value: entry.v[f.key] * (f.scale || 1), limit: f.limit, unit: f.unit });
    if (s.status === "live") {
      // live numbers stay; add only what the provider can't supply
      const extra = fields.filter((f) => !f.live).map(metric);
      return extra.length ? { ...s, metrics: [...s.metrics, ...extra] } : s;
    }
    return { ...s, status: "entered", asOf: entry.at, note: null, metrics: fields.map(metric) };
  });
  const fields = FIELDS.map((f) => {
    const src = body.sources.find((s) => s.id === f.source);
    return { source: f.source, key: f.key, label: f.label, input: f.input, max: f.max ?? null,
      value: m[f.source]?.v?.[f.key] ?? null, live: Boolean(f.live && src?.status === "live") };
  });
  return { ...body, sources, fields };
}
