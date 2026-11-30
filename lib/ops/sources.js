// Collects usage for the operations dashboard. Server only: tokens never reach the browser.
// Each source answers { id, name, status, plan, href, note, metrics[] } and never throws.
//   status: "live" (read just now) | "manual" (no API; open the link) | "not_connected" (token missing) | "error"
//   metric: { label, value, limit?, unit: "bytes"|"count"|"minutes"|"days", unverifiedLimit? }
import { LIMITS, LINKS } from "./limits";
import { GATES } from "./readiness";

const REF = process.env.SUPABASE_PROJECT_REF || "agdgpcvfdscmdfodtlsn";
const TEAM = process.env.VERCEL_TEAM_ID || "team_XA0V5edjyYJd76nl0ovBqOWW";
const REPOS = (process.env.OPS_GITHUB_REPOS || "k12stack/k12-stack,k12stack/web,k12stack/design-system").split(",").map((s) => s.trim()).filter(Boolean);

async function getJson(url, init = {}, ms = 8000) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), ms);
  try {
    const res = await fetch(url, { ...init, signal: ctl.signal, cache: "no-store" });
    if (!res.ok) throw new Error(`${new URL(url).hostname} answered ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

const SUPABASE_SQL = `select pg_database_size(current_database()) as db_bytes,
 (select count(*) from auth.users) as users,
 (select count(*) from auth.users where last_sign_in_at > now() - interval '30 days') as active_30d,
 (select coalesce(sum((metadata->>'size')::bigint),0) from storage.objects) as storage_bytes,
 (select count(*) from public.organizations) as orgs,
 (select count(*) from public.organizations where kind = 'sandbox') as sandboxes,
 (select count(*) from public.email_outbox where status = 'Sent' and created_at >= date_trunc('month', now())) as emails_month,
 (select count(*) from public.email_outbox where status = 'Sent' and created_at >= now() - interval '1 day') as emails_day,
 (select count(*) from cron.job_run_details where status <> 'succeeded' and start_time > now() - interval '1 day') as cron_failed`;

async function supabaseRow() {
  const token = process.env.SUPABASE_ACCESS_TOKEN;
  if (!token) return null;
  const rows = await getJson(`https://api.supabase.com/v1/projects/${REF}/database/query`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: SUPABASE_SQL, read_only: true }),
  });
  return Array.isArray(rows) ? rows[0] : rows?.result?.[0] ?? null;
}

function supabase(row, err) {
  const L = LIMITS.supabase;
  const base = { id: "supabase", name: "Supabase", plan: L.plan, href: LINKS.supabase, note: L.notes.join(" ") };
  if (err) return { ...base, status: "error", note: err, metrics: [] };
  if (!row) return { ...base, status: "not_connected", note: "Add SUPABASE_ACCESS_TOKEN in Vercel to read usage.", metrics: [] };
  return {
    ...base, status: "live",
    metrics: [
      { label: "Database size", value: Number(row.db_bytes), limit: L.dbBytes, unit: "bytes" },
      { label: "Active users, 30 days", value: Number(row.active_30d), limit: L.monthlyActiveUsers, unit: "count" },
      { label: "File storage", value: Number(row.storage_bytes), limit: L.storageBytes, unit: "bytes" },
      { label: "Districts and sandboxes", value: Number(row.orgs), unit: "count" },
      { label: "Scheduled jobs failed, 24 hours", value: Number(row.cron_failed), unit: "count", badWhenAbove: 0 },
    ],
  };
}

function resend(row, err) {
  const L = LIMITS.resend;
  const base = { id: "resend", name: "Resend", plan: L.plan, href: LINKS.resend };
  if (err || !row) return { ...base, status: row === null && !err ? "not_connected" : "error", note: err || "Counted from the email outbox once Supabase is connected.", metrics: [] };
  return {
    ...base, status: "live", note: "Counted from the K12 Stack email outbox, not from Resend.",
    metrics: [
      { label: "Emails sent this month", value: Number(row.emails_month), limit: L.emailsPerMonth, unit: "count", unverifiedLimit: !L.verified },
      { label: "Emails sent, 24 hours", value: Number(row.emails_day), limit: L.emailsPerDay, unit: "count", unverifiedLimit: !L.verified },
    ],
  };
}

async function github() {
  const L = LIMITS.github;
  const base = { id: "github", name: "GitHub", plan: L.plan, href: LINKS.github };
  const token = process.env.GITHUB_TOKEN;
  if (!token) return { ...base, status: "not_connected", note: "Add GITHUB_TOKEN (read-only: Actions and Metadata) in Vercel.", metrics: [] };
  try {
    const now = new Date();
    const since = `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, "0")}-01`;
    const headers = { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
    let minutes = 0, runs = 0, failed = 0, mainState = null;
    for (const repo of REPOS) {
      for (let page = 1; page <= 6; page++) {
        const d = await getJson(`https://api.github.com/repos/${repo}/actions/runs?per_page=100&page=${page}&created=${encodeURIComponent(">=" + since)}`, { headers });
        const list = d.workflow_runs || [];
        for (const r of list) {
          if (!mainState && repo === REPOS[0] && r.head_branch === "main" && r.status === "completed") mainState = r.conclusion;
          if (r.status !== "completed") continue;
          runs++;
          if (r.conclusion === "failure") failed++;
          const secs = (new Date(r.updated_at) - new Date(r.run_started_at)) / 1000;
          minutes += Math.max(1, Math.ceil(secs / 60));
        }
        if (list.length < 100) break;
      }
    }
    return {
      ...base, status: "live",
      note: "Minutes are estimated from run times. The billing page is the official number.",
      flag: mainState && mainState !== "success" ? `Latest run on main: ${mainState}` : null,
      metrics: [
        { label: "Actions minutes this month (estimate)", value: minutes, limit: L.actionsMinutes, unit: "minutes", unverifiedLimit: !L.verified },
        { label: "Workflow runs this month", value: runs, unit: "count" },
        { label: "Failed runs this month", value: failed, unit: "count", badWhenAbove: 0 },
      ],
    };
  } catch (e) {
    return { ...base, status: "error", note: String(e.message || e), metrics: [] };
  }
}

async function vercel() {
  const L = LIMITS.vercel;
  const base = { id: "vercel", name: "Vercel", plan: L.plan, href: LINKS.vercel, note: L.notes.join(" ") };
  const token = process.env.VERCEL_TOKEN;
  if (!token) return { ...base, status: "not_connected", note: "Add VERCEL_TOKEN in Vercel to read deployments. " + base.note, metrics: [] };
  try {
    const headers = { Authorization: `Bearer ${token}` };
    const day = Date.now() - 24 * 3600_000;
    const d = await getJson(`https://api.vercel.com/v6/deployments?teamId=${TEAM}&since=${day}&limit=100`, { headers });
    const list = d.deployments || [];
    const prod = list.find((x) => x.target === "production");
    return {
      ...base, status: "live",
      flag: list.some((x) => x.state === "ERROR") ? "A deployment failed in the last 24 hours" : null,
      metrics: [
        { label: "Deployments, 24 hours", value: list.length, limit: L.deploymentsPerDay, unit: "count", unverifiedLimit: !L.verified },
        { label: "Failed deployments, 24 hours", value: list.filter((x) => x.state === "ERROR").length, unit: "count", badWhenAbove: 0 },
        { label: "Production deployments, 24 hours", value: list.filter((x) => x.target === "production").length, unit: "count" },
      ],
      detail: prod ? `Latest production: ${prod.state}` : null,
    };
  } catch (e) {
    return { ...base, status: "error", note: String(e.message || e), metrics: [] };
  }
}

function claude() {
  return {
    id: "claude", name: "Claude", plan: "Subscription", href: LINKS.claude, status: "manual",
    note: "Claude has no documented way to read subscription limits from outside. Open the usage page for session and weekly limits.",
    metrics: [],
  };
}

function domain() {
  const D = LIMITS.domain;
  const days = Math.ceil((new Date(D.expires + "T00:00:00Z") - Date.now()) / 86400_000);
  return {
    id: "domain", name: "Domain", plan: D.registrar, href: LINKS.domain, status: "manual",
    note: `${D.name}. Auto-renew ${D.autoRenew ? "on" : "off"}, transfer lock ${D.transferLock ? "on" : "off"}. Checked ${D.checked}.`,
    metrics: [{ label: "Days until renewal", value: days, unit: "days", goodWhenAbove: 60 }],
  };
}

const SAMPLE = () => ({
  sample: true,
  sources: [
    { id: "claude", ...claude() },
    supabase({ db_bytes: 77108915, active_30d: 130, storage_bytes: 20, orgs: 19, cron_failed: 0 }),
    { id: "github", name: "GitHub", plan: "Free", href: LINKS.github, status: "live", flag: "Latest run on main: failure", note: "Sample data.",
      metrics: [{ label: "Actions minutes this month (estimate)", value: 767, limit: 2000, unit: "minutes", unverifiedLimit: true }, { label: "Workflow runs this month", value: 335, unit: "count" }, { label: "Failed runs this month", value: 97, unit: "count", badWhenAbove: 0 }] },
    { id: "vercel", name: "Vercel", plan: "Hobby", href: LINKS.vercel, status: "live", note: LIMITS.vercel.notes.join(" "),
      metrics: [{ label: "Deployments, 24 hours", value: 46, limit: 100, unit: "count", unverifiedLimit: true }, { label: "Failed deployments, 24 hours", value: 0, unit: "count", badWhenAbove: 0 }] },
    resend({ emails_month: 5, emails_day: 4 }),
    domain(),
  ],
});

export async function collect() {
  const gates = GATES.map(({ id, label, detail, tasks, done }) => ({ id, label, detail, tasks, done }));
  if (process.env.OPS_DEMO === "1" && process.env.VERCEL_ENV !== "production") {
    return { at: new Date().toISOString(), gates, ...SAMPLE() };
  }
  let row = null, sbErr = null;
  try { row = await supabaseRow(); } catch (e) { sbErr = String(e.message || e); }
  const [gh, vc] = await Promise.all([github(), vercel()]);
  return {
    at: new Date().toISOString(),
    gates,
    sources: [claude(), supabase(row, sbErr), gh, vc, resend(row, sbErr), domain()],
  };
}
