import Link from "next/link";
import { searchJobs, getDistricts, myApplicationsUrl, boardCounts, jobsLabel } from "@/lib/jobs";
import { SearchForm, JobCard, Pager, Offline, Unavailable, SampleNotice, CandidateLink } from "@/components/JobBoard";
import WorkHere from "@/components/WorkHere";

export const metadata = {
  title: "School jobs in one place",
  description:
    "One job board for every school district on K12 Stack. Search it, apply with one profile, and follow every application in one place.",
};

export default async function Jobs({ searchParams = {} }) {
  const params = {
    q: searchParams.q || "",
    district: searchParams.district || "",
    category: searchParams.category || "",
    type: searchParams.type || "",
    page: searchParams.page || "",
  };
  const [data, listed] = await Promise.all([searchJobs(params), getDistricts()]);
  const districts = listed || [];
  const counts = boardCounts(districts, data.facets);
  const allSample = counts.sample;
  // Real and sample applications live at different addresses. When the board can't say which there are, offer both.
  const real = !listed || districts.some((d) => !d.sample), sample = !listed || districts.some((d) => d.sample);
  const filtered = params.q || params.district || params.category || params.type;
  const down = data.unavailable || data.offline;
  const more = filtered || down ? [] : counts.byDistrict;
  const matches = jobsLabel(data.total, data.jobs.length > 0 && data.jobs.every((j) => j.sample));
  return (
    <div className="wrap py-16 md:py-24">
      <div className="eyebrow mb-4">Jobs</div>
      <h1 className="font-display text-4xl md:text-6xl font-bold max-w-3xl">Work where students come first.</h1>
      <p className="mt-5 text-lg text-steel-300 max-w-2xl">
        Every opening at every district on K12 Stack, in one search. Build your profile once, apply to any district in
        minutes, and see where each application stands.
      </p>
      <div className="mt-6 flex flex-wrap items-start gap-3">
        {real && <CandidateLink href={myApplicationsUrl(false)} sample={false} id="my-applications">My applications</CandidateLink>}
        {sample && <CandidateLink href={myApplicationsUrl(true)} sample id="my-sample-applications">{real ? "My sample applications" : "My applications"}</CandidateLink>}
        <Link href="/jobs/districts" className="btn btn-ghost">Browse districts</Link>
      </div>

      {allSample && (
        <SampleNotice className="mt-8">
          No district is hiring here yet. The jobs below belong to a made-up district, so you can see how listings, search and
          applying work. The sample application is filled in with a made-up person; please don’t enter your own details.
        </SampleNotice>
      )}

      <section className="mt-10" aria-label="Search jobs">
        {data.offline ? <Offline /> : <SearchForm action="/jobs" params={params} facets={data.facets} />}
      </section>

      <section className="mt-10" aria-live="polite">
        <div className="flex items-baseline justify-between gap-4 mb-4">
          <h2 className="font-display text-2xl font-semibold">
            {down ? "Jobs" : filtered ? `${matches} match${data.total === 1 ? "es" : ""}` : districts.length ? counts.label : matches}
          </h2>
          {filtered && <Link href="/jobs" className="tap text-sm text-steel-300 hover:text-accent">Clear search</Link>}
        </div>
        {data.offline ? null : data.unavailable ? <Unavailable /> : data.jobs.length ? (
          <div className="grid gap-4">{data.jobs.map((j) => <JobCard key={`${j.district_slug}-${j.job_no}`} job={j} />)}</div>
        ) : (
          <div className="panel p-8 text-steel-300">
            No jobs match yet. Try fewer words, another kind of job, or <Link href="/jobs" className="text-accent">every opening</Link>.
          </div>
        )}
        <Pager base="/jobs" params={params} total={data.total} page={params.page} />
        {more.map((d) => (
          <p key={d.slug} className="mt-5 text-steel-300">
            <Link href={`/jobs/${d.slug}`} className="text-accent">{d.name}</Link> lists {d.ownPageOnly} more {d.sample ? "sample " : ""}{d.ownPageOnly === 1 ? "job" : "jobs"} on
            its own page only. A district chooses where each job is listed.
          </p>
        ))}
      </section>

      <WorkHere className="mt-20" />

      <section className="mt-20 grid md:grid-cols-3 gap-5">
        {[
          ["One profile", "Your work history, references and résumé are saved once and fill in every application, in every district."],
          ["Know where you stand", "See when an application is received, reviewed and scheduled for an interview, and answer offers online."],
          ["Districts choose the reach", "Some jobs are posted here for everyone; others only on a district’s own page, or for its current employees first."],
        ].map(([t, d]) => (
          <div key={t} className="panel p-6">
            <h3 className="font-display text-xl font-semibold">{t}</h3>
            <p className="mt-2 text-steel-300">{d}</p>
          </div>
        ))}
      </section>

      {districts.length > 0 && (
        <p className="mt-10 text-sm text-steel-400">
          {allSample ? "On the board now" : "Hiring on K12 Stack"}: {districts.map((d, i) => (
            <span key={d.slug}>{i ? ", " : ""}<Link href={`/jobs/${d.slug}`} className="hover:text-accent">{d.name}{d.sample ? " (sample)" : ""}</Link></span>
          ))}. <Link href="/contact" className="text-accent">Post your district’s jobs</Link>.
        </p>
      )}
    </div>
  );
}
