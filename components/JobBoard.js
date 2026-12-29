import Link from "next/link";
import { CATEGORIES, TYPES, PAGE_SIZE, shortDate, hostNote } from "@/lib/jobs";

// The search form is a plain GET form: it works without JavaScript, every search has its own
// link, and the results are rendered on the server for search engines.
export function SearchForm({ action = "/jobs", params = {}, facets = {}, showDistrict = true }) {
  const cats = facets.categories || {};
  const types = facets.types || {};
  const districts = facets.districts || [];
  const field = "w-full min-h-[50px] rounded-lg border border-[var(--hairline-strong)] bg-transparent px-3.5 py-3 text-base text-steel-100 focus:outline-none focus:border-accent";
  return (
    <form action={action} method="get" role="search" className="panel p-5 md:p-6 grid gap-4 md:grid-cols-[2fr_1fr_1fr_auto] items-end">
      <label className="block">
        <span className="text-sm font-semibold text-steel-200">Job title, subject, campus or keyword</span>
        <input name="q" type="search" defaultValue={params.q || ""} placeholder="Algebra, special education, bus driver…" className={`${field} mt-1.5`} />
      </label>
      <label className="block">
        <span className="text-sm font-semibold text-steel-200">Kind of job</span>
        <select name="category" defaultValue={params.category || ""} className={`${field} mt-1.5`}>
          <option value="">All kinds</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}{cats[c] ? ` (${cats[c]})` : ""}</option>
          ))}
        </select>
      </label>
      {showDistrict ? (
        <label className="block">
          <span className="text-sm font-semibold text-steel-200">District</span>
          <select name="district" defaultValue={params.district || ""} className={`${field} mt-1.5`}>
            <option value="">All districts</option>
            {districts.map((d) => (
              <option key={d.slug} value={d.slug}>{d.name}{d.sample ? " (sample)" : ""} ({d.jobs})</option>
            ))}
          </select>
        </label>
      ) : (
        <label className="block">
          <span className="text-sm font-semibold text-steel-200">Schedule</span>
          <select name="type" defaultValue={params.type || ""} className={`${field} mt-1.5`}>
            <option value="">Any</option>
            {TYPES.map((t) => (
              <option key={t} value={t}>{t}{types[t] ? ` (${types[t]})` : ""}</option>
            ))}
          </select>
        </label>
      )}
      <button type="submit" className="btn btn-primary justify-center min-h-[50px]">Search</button>
      {showDistrict && (
        <div className="md:col-span-4 flex flex-wrap gap-2" aria-label="Schedule">
          <Chip href={qs(action, params, { type: "" })} on={!params.type}>Any schedule</Chip>
          {TYPES.filter((t) => types[t]).map((t) => (
            <Chip key={t} href={qs(action, params, { type: t })} on={params.type === t}>{t} ({types[t]})</Chip>
          ))}
        </div>
      )}
    </form>
  );
}

function Chip({ href, on, children }) {
  return (
    <Link href={href} className={`inline-flex min-h-[44px] items-center px-3.5 py-2 rounded-lg border text-sm transition-colors ${on ? "border-accent text-steel-100" : "border-[var(--hairline)] text-steel-300 hover:text-steel-100 hover:border-accent"}`} aria-current={on ? "true" : undefined}>
      {children}
    </Link>
  );
}

export function qs(base, params, change = {}) {
  const next = { ...params, ...change };
  if (!("page" in change)) delete next.page;
  const s = new URLSearchParams(Object.entries(next).filter(([, v]) => v !== undefined && v !== null && v !== ""));
  const str = s.toString();
  return str ? `${base}?${str}` : base;
}

// Shown wherever a listing comes from the made-up demo district, so nobody takes one for a real opening.
export function SampleNotice({ children, className = "" }) {
  return (
    <div role="note" className={`panel p-5 max-w-3xl ${className}`} style={{ borderLeft: "5px solid rgb(var(--brand))" }}>
      <p className="font-semibold text-steel-100">These are sample postings, not real jobs.</p>
      <p className="mt-1 text-steel-300">{children}</p>
    </div>
  );
}

// A link that leaves for the app (real jobs) or the demo (sample jobs), with the address it opens written under it.
export function CandidateLink({ href, sample, id, primary = false, children }) {
  return (
    <span className="inline-flex max-w-full flex-col items-start gap-1.5">
      <a href={href} aria-describedby={id} className={`btn ${primary ? "btn-primary" : "btn-ghost"}`}>{children}</a>
      <span id={id} className="text-sm text-steel-400">{hostNote(sample)}</span>
    </span>
  );
}

export function JobCard({ job }) {
  const facts = [job.campus, job.employment_type, job.pay].filter(Boolean);
  return (
    <Link href={`/jobs/${job.district_slug}/${job.job_no}`} className="panel panel-hover block p-6 group">
      <div className="flex items-start gap-4">
        <span className="mt-1 h-11 w-11 shrink-0 rounded-lg grid place-items-center text-white font-bold" style={{ background: job.color || "#1F4E79" }} aria-hidden>
          {job.logo ? <img src={job.logo} alt="" className="h-11 w-11 rounded-lg object-contain bg-white" /> : (job.district || "?").slice(0, 1)}
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-sm text-steel-400">
            {job.district}{job.sample ? " · sample district" : ""}{job.city ? ` · ${job.city}, ${job.state || "TX"}` : ""}
          </div>
          <h3 className="mt-1 font-display text-xl font-semibold group-hover:text-accent transition-colors">{job.title}</h3>
          <p className="mt-1 text-steel-300">{facts.join(" · ")}</p>
          {job.summary && <p className="mt-2 text-sm text-steel-400 line-clamp-2">{job.summary}</p>}
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            {job.sample && <span className="pill pill-live">Sample posting</span>}
            <span className="pill">{job.category}</span>
            {job.internal_too && <span className="pill">Employees may apply too</span>}
            <span className="pill">{job.closes ? `Apply by ${shortDate(job.closes)}` : "Open until filled"}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export function Pager({ base, params, total, page }) {
  const pages = Math.ceil(total / PAGE_SIZE);
  if (pages <= 1) return null;
  const p = Math.max(1, Number(page) || 1);
  return (
    <nav aria-label="Pages" className="mt-8 flex items-center justify-between gap-4">
      {p > 1 ? <Link className="btn btn-ghost" href={qs(base, params, { page: p - 1 })}>Previous</Link> : <span />}
      <span className="text-sm text-steel-400">Page {p} of {pages}</span>
      {p < pages ? <Link className="btn btn-ghost" href={qs(base, params, { page: p + 1 })}>Next</Link> : <span />}
    </nav>
  );
}

export function Unavailable({ children = "The job board isn’t answering right now. The jobs are still there: please try again in a minute." }) {
  return <div role="alert" className="panel p-6 text-steel-300">{children}</div>;
}

export function Offline() {
  return <div role="alert" className="panel p-6 text-steel-300">The job board is not set up on this site yet. Tell your technology office.</div>;
}
