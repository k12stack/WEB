// sitemap.xml for k12stack.org: the pages meant for search, and nothing that carries noindex.
// Left out on purpose: /ops (owner console), sample districts and their jobs, and closed jobs.
import { SHOW_DEMO, SITE_URL } from "@/lib/site";
import { getDistricts, searchJobs, PAGE_SIZE } from "@/lib/jobs";

export const revalidate = 3600;

const PAGES = [
  ["/", 1, "weekly"],
  ["/stacks", 0.9, "weekly"],
  ...(SHOW_DEMO ? [["/jobs", 0.8, "daily"], ["/jobs/districts", 0.6, "weekly"]] : []),
  ["/tools", 0.8, "monthly"],
  ["/tools/software-cost", 0.6, "monthly"],
  ["/tools/procurement", 0.6, "monthly"],
  ["/tools/public-information", 0.6, "monthly"],
  ["/tools/resources", 0.6, "monthly"],
  ["/community", 0.6, "monthly"],
  ["/about", 0.5, "monthly"],
  ["/contact", 0.4, "yearly"],
  ["/terms", 0.2, "yearly"],
  ["/privacy", 0.2, "yearly"],
];

const MAX_JOB_PAGES = 25; // 500 jobs; plenty for now

async function realJobs() {
  const out = [];
  for (let page = 1; page <= MAX_JOB_PAGES; page++) {
    const data = await searchJobs({ page });
    const jobs = data?.jobs || [];
    out.push(...jobs.filter((j) => !j.sample && j.open !== false));
    if (jobs.length < PAGE_SIZE) break;
  }
  return out;
}

export default async function sitemap() {
  const now = new Date();
  const entries = PAGES.map(([path, priority, changeFrequency]) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));

  const [districts, jobs] = await Promise.all([getDistricts().then((d) => d || []), realJobs().catch(() => [])]);
  for (const d of districts) {
    if (d.sample) continue;
    entries.push({ url: `${SITE_URL}/jobs/${d.slug}`, lastModified: now, changeFrequency: "daily", priority: 0.6 });
  }
  for (const j of jobs) {
    entries.push({
      url: `${SITE_URL}/jobs/${j.district_slug}/${j.job_no}`,
      lastModified: j.posted ? new Date(j.posted) : now,
      changeFrequency: "weekly",
      priority: 0.5,
    });
  }
  return entries;
}
