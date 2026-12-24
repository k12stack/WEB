// =============================================================
// K12 STACK — JOB BOARD DATA
// Every district on K12 Stack posts jobs into one place. The board reads them through
// public, read-only database functions (public_jobs, public_job, public_districts), the
// same way the bond dashboard is published. SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY in
// Vercel override the defaults below. Both are public by design: the publishable key is the
// one the K12 Stack app already serves to every browser, and it can call only public functions.
// =============================================================
// Candidate pages live in the K12 Stack app. Override with APP_URL if needed.
const APP_URL = process.env.APP_URL || "https://app.k12stack.org";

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

// A district may list a job on its own page only (its "listing" choice), so the search across districts can hold fewer
// than the districts' own pages do. Both numbers come from the board: this is the difference, by district.
export function onlyOnOwnPage(districts, facets) {
  const here = Object.fromEntries((facets?.districts || []).map((d) => [d.slug, d.jobs]));
  return (districts || []).map((d) => ({ ...d, more: Math.max(0, d.jobs - (here[d.slug] || 0)) })).filter((d) => d.more);
}

// Where a candidate applies: the K12 Stack app, which keeps one profile for every district.
export const applyUrl = (district, jobNo) => `${APP_URL}/#/careers/apply/${district}/${jobNo}`;
export const myApplicationsUrl = `${APP_URL}/#/careers/me`;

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
