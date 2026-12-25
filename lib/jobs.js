// =============================================================
// K12 STACK — JOB BOARD DATA
// Every district on K12 Stack posts jobs into one place. The board reads them through
// public, read-only database functions (public_jobs, public_job, public_districts), the
// same way the bond dashboard is published. SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY in
// Vercel override the defaults below. Both are public by design: the publishable key is the
// one the K12 Stack app already serves to every browser, and it can call only public functions.
// =============================================================
import { DEMO_URL } from "./site";

// Candidate pages live in the K12 Stack app: real jobs on the app, sample jobs on the demo (settled 2026-12-24).
// Sign-ins are kept per address, so for each kind of job, applying and My applications always use the same one.
const APP_URL = process.env.APP_URL || "https://app.k12stack.org";
const candidateSite = (sample) => (sample ? DEMO_URL : APP_URL);

const URL_ = process.env.SUPABASE_URL || "https://agdgpcvfdscmdfodtlsn.supabase.co";
const KEY = process.env.SUPABASE_PUBLISHABLE_KEY || "sb_publishable_Qlboofh_25Bur1osbvQFJw_eO7dBlts";

export const JOBS_CONNECTED = Boolean(URL_ && KEY);

async function call(fn, params = {}) {
  if (!JOBS_CONNECTED) return null;
  // Throws when the board can't be read, so a page never says "no jobs" or "not found" about a board that didn't answer.
  try {
    const res = await fetch(`${URL_}/rest/v1/rpc/${fn}`, {
      method: "POST",
      headers: { apikey: KEY, "Content-Type": "application/json" },
      body: JSON.stringify(params),
      next: { revalidate: 120 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (e) {
    throw new BoardUnavailable(`${fn}: ${e.message}`);
  }
}
export class BoardUnavailable extends Error {}

export const PAGE_SIZE = 20;

export async function searchJobs({ q, district, category, type, region, page = 1 } = {}) {
  const p = Math.max(1, Number(page) || 1);
  const none = { total: 0, jobs: [], facets: { categories: {}, types: {}, districts: [] } };
  const data = await call("public_jobs", {
    p_q: q || null,
    p_district: district || null,
    p_category: category || null,
    p_type: type || null,
    p_region: region || null,
    p_limit: PAGE_SIZE,
    p_offset: (p - 1) * PAGE_SIZE,
  }).catch((e) => { console.error(e.message); return { ...none, unavailable: true }; });
  return data || { ...none, offline: true };
}

export async function getJob(district, jobNo) {
  const data = await call("public_job", { p_district: district, p_job_no: jobNo });
  return data && data.found ? data : null;
}

// null when the board can't be read just now; [] when no district is on it
export async function getDistricts() {
  return call("public_districts").then((d) => d || [], (e) => { console.error(e.message); return null; });
}

// ---------------------------------------------------------------- how many jobs there are, and in what words
// Every count on the job pages comes from here, so /jobs and a district's page can't disagree.

// "1 sample job", "4 sample jobs", "12 jobs"
export const jobsLabel = (n, sample) => `${n} ${sample ? "sample " : ""}${n === 1 ? "job" : "jobs"}`;

// A district may list a job on its own page only (job_postings.listing is "Local" rather than "Global"), so the search
// across districts can hold fewer than the districts' own pages do. The total counts both.
//   districts: what getDistricts() gives, or the one district a page is about
//   facets:    from a search across districts (it counts every job in that search, whatever the filters)
export function boardCounts(districts, facets) {
  const here = Object.fromEntries((facets?.districts || []).map((d) => [d.slug, d.jobs]));
  const byDistrict = (districts || []).map((d) => ({ ...d, ownPageOnly: Math.max(0, d.jobs - (here[d.slug] || 0)) }));
  const sum = (f) => byDistrict.reduce((n, d) => n + f(d), 0);
  const ownPageOnly = sum((d) => d.ownPageOnly);
  const total = sum((d) => Math.max(d.jobs, here[d.slug] || 0));
  const sample = byDistrict.length > 0 && byDistrict.every((d) => d.sample);
  return {
    total, ownPageOnly, sample,
    byDistrict: byDistrict.filter((d) => d.ownPageOnly),
    label: jobsLabel(total, sample) + (ownPageOnly ? `, ${ownPageOnly} on ${ownPageOnly === 1 ? "its district’s page" : "their districts’ pages"} only` : ""),
  };
}

// ---------------------------------------------------------------- where a candidate goes next
export const applyUrl = (district, jobNo, sample) => `${candidateSite(sample)}/#/careers/apply/${district}/${jobNo}`;
export const myApplicationsUrl = (sample) => `${candidateSite(sample)}/#/careers/me`;
// Said beside every link that leaves for the app or the demo, so nobody is surprised by a new address.
export const hostNote = (sample) => `Opens ${candidateSite(sample).replace(/^https?:\/\/|\/.*$/g, "")}${sample ? ", the sample district" : ""}`;

export const CATEGORIES = [
  "Teaching", "Special education", "Campus leadership", "Central office", "Professional support",
  "Paraprofessional", "Auxiliary", "Transportation", "Substitute", "Athletics and coaching", "Other",
];
export const TYPES = ["Full time", "Part time", "Substitute", "Seasonal", "Stipend"];

export function shortDate(d) {
  if (!d) return "";
  return new Date(`${String(d).slice(0, 10)}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

// Google for Jobs: structured data on the job's own page, matching what the page shows.
export function jobPostingLd(job, url) {
  const type = { "Full time": "FULL_TIME", "Part time": "PART_TIME", Substitute: "PER_DIEM", Seasonal: "TEMPORARY", Stipend: "OTHER" }[job.employment_type] || "OTHER";
  const html = [job.summary, job.duties && `What you'll do: ${job.duties}`, job.qualifications && `Qualifications: ${job.qualifications}`]
    .filter(Boolean).map((p) => `<p>${String(p).replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c]))}</p>`).join("");
  const ld = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: html || job.title,
    identifier: { "@type": "PropertyValue", name: job.district, value: job.job_no },
    datePosted: job.posted,
    employmentType: type,
    hiringOrganization: { "@type": "Organization", name: job.district, ...(job.website ? { sameAs: job.website } : {}) },
    jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: job.city || undefined, addressRegion: job.state || "TX", addressCountry: "US" } },
    url,
  };
  if (job.closes) ld.validThrough = `${job.closes}T23:59:59-06:00`;
  if (job.salary_min) {
    const hourly = Number(job.salary_min) < 200;
    ld.baseSalary = { "@type": "MonetaryAmount", currency: "USD", value: { "@type": "QuantitativeValue", minValue: Number(job.salary_min), ...(job.salary_max ? { maxValue: Number(job.salary_max) } : {}), unitText: hourly ? "HOUR" : "YEAR" } };
  }
  return ld;
}
