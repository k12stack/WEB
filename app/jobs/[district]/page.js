import Link from "next/link";
import { notFound } from "next/navigation";
import { searchJobs, getDistricts, boardCounts, jobsLabel, myApplicationsUrl } from "@/lib/jobs";
import { SearchForm, JobCard, Pager, SampleNotice, Unavailable, CandidateLink } from "@/components/JobBoard";
import WorkHere from "@/components/WorkHere";

// undefined when the board can't be read just now, null when there is no such district
async function district(slug) {
  const all = await getDistricts();
  return all ? all.find((d) => d.slug === slug) || null : undefined;
}

export async function generateMetadata({ params }) {
  const d = await district(params.district);
  if (!d) return { title: d === null ? "District not found" : "Jobs" };
  return {
    title: `${d.sample ? "Sample jobs" : "Jobs"} at ${d.name}`,
    description: `${jobsLabel(d.jobs, d.sample)} at ${d.name}${d.city ? `, ${d.city}, ${d.state || "TX"}` : ""}. ${d.sample ? "A made-up district: nobody is hiring." : "Apply with your K12 Stack profile."}`,
    ...(d.sample ? { robots: { index: false } } : {}),
  };
}

export default async function DistrictJobs({ params, searchParams = {} }) {
  const d = await district(params.district);
  if (d === null) notFound();
  if (!d) return <div className="wrap py-16 md:py-24"><h1 className="mb-6 font-display text-4xl font-bold">Jobs</h1><Unavailable /></div>;
  const query = { q: searchParams.q || "", category: searchParams.category || "", type: searchParams.type || "", page: searchParams.page || "" };
  // The second search is the one across districts (/jobs): it tells which of these jobs are listed on this page only.
  const [data, across] = await Promise.all([searchJobs({ ...query, district: d.slug }), searchJobs()]);
  const filtered = query.q || query.category || query.type;
  const matches = `${jobsLabel(data.total, d.sample)}${filtered ? ` match${data.total === 1 ? "es" : ""}` : ""}`;
  const base = `/jobs/${d.slug}`;
  return (
    <div>
      <section className="py-14 md:py-20" style={{ borderTop: `8px solid ${d.color || "#1F4E79"}` }}>
        <div className="wrap">
          <div className="eyebrow mb-4"><Link href="/jobs" className="tap hover:text-accent">Jobs</Link> · District</div>
          <div className="flex items-center gap-5">
            {d.logo && <img src={d.logo} alt="" className="h-16 w-auto rounded-lg bg-white p-1" />}
            <h1 className="font-display text-4xl md:text-6xl font-bold">{d.name}</h1>
          </div>
          {d.tagline && <p className="mt-4 text-xl text-steel-200">{d.tagline}</p>}
          <p className="mt-2 text-steel-400">{[d.city, d.state].filter(Boolean).join(", ")}{d.region ? ` · ${d.region}` : ""}</p>
          {d.sample && (
            <SampleNotice className="mt-5">
              {d.name} is a made-up district and nobody is hiring. Trying the sample application opens your own private copy of it in
              the K12 Stack demo, where you can also see the application arrive from the hiring manager’s side.
            </SampleNotice>
          )}
          {d.about && <p className="mt-5 text-steel-300 max-w-3xl">{d.about}</p>}
          {d.website && <a href={d.website} target="_blank" rel="noreferrer" className="tap mt-4 text-accent">District website</a>}
          <div className="mt-6">
            <CandidateLink href={myApplicationsUrl(d.sample)} sample={d.sample} id="my-applications">My applications</CandidateLink>
          </div>
        </div>
      </section>
      <div className="wrap pb-20">
        <SearchForm action={base} params={query} facets={data.facets} showDistrict={false} />
        <h2 className="mt-10 mb-4 font-display text-2xl font-semibold">{data.unavailable ? "Jobs" : filtered || across.unavailable ? matches : boardCounts([d], across.facets).label}</h2>
        {data.unavailable ? <Unavailable /> : data.jobs.length ? (
          <div className="grid gap-4">{data.jobs.map((j) => <JobCard key={j.job_no} job={j} />)}</div>
        ) : (
          <div className="panel p-8 text-steel-300">No jobs match. <Link href={base} className="text-accent">See all of {d.name}’s jobs</Link>.</div>
        )}
        <Pager base={base} params={query} total={data.total} page={query.page} />
        <WorkHere className="mt-20" />
      </div>
    </div>
  );
}
