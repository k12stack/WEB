import Link from "next/link";
import { notFound } from "next/navigation";
import { getJob, applyUrl, jobPostingLd, shortDate } from "@/lib/jobs";
import { SITE } from "@/lib/site";
import { SampleNotice, CandidateLink } from "@/components/JobBoard";
import WorkHere from "@/components/WorkHere";

export async function generateMetadata({ params }) {
  const job = await getJob(params.district, params.job).catch(() => undefined);
  if (job === undefined) return { title: "Job" };
  if (!job) return { title: "Job not found" };
  return {
    title: `${job.sample ? "Sample posting: " : ""}${job.title} at ${job.district}`,
    description: (job.summary || `${job.title} at ${job.district}.`).slice(0, 160),
    alternates: { canonical: `/jobs/${params.district}/${job.job_no}` },
    ...(job.sample || !job.open ? { robots: { index: false } } : {}),
  };
}

export default async function Job({ params }) {
  const job = await getJob(params.district, params.job);
  if (!job) notFound();
  const url = `https://${SITE.domain}/jobs/${params.district}/${job.job_no}`;
  const apply = applyUrl(params.district, job.job_no, job.sample), applyWords = job.sample ? "Try the sample application" : "Apply now";
  const facts = [
    ["Campus", job.campus], ["Department", job.department], ["Schedule", job.employment_type + (job.fte && job.fte !== 1 ? ` (${job.fte} FTE)` : "")],
    ["Pay", job.pay], ["School year", job.school_year], ["Starts", shortDate(job.start_date)],
    ["Openings", job.openings > 1 ? String(job.openings) : null], ["Certification", job.certification],
    ["Posted", shortDate(job.posted)], ["Apply by", job.closes ? shortDate(job.closes) : "Open until filled"],
  ].filter(([, v]) => v);
  const para = (t) => String(t || "").split(/\n+/).map((p, i) => <p key={i} className="mt-3 text-steel-200 leading-relaxed">{p}</p>);
  return (
    <div>
      {!job.sample && job.open && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingLd(job, url)).replace(/</g, "\\u003c") }} />
      )}
      <section className="py-14 md:py-20" style={{ borderTop: `8px solid ${job.color || "#1F4E79"}` }}>
        <div className="wrap">
          <div className="eyebrow mb-4">
            <Link href="/jobs" className="tap hover:text-accent">Jobs</Link> · <Link href={`/jobs/${params.district}`} className="tap hover:text-accent">{job.district}</Link> · {job.job_no}
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold max-w-4xl">{job.title}</h1>
          <p className="mt-4 text-xl text-steel-200">{[job.campus, job.employment_type, job.pay].filter(Boolean).join(" · ")}</p>
          {job.sample && (
            <SampleNotice className="mt-6">
              This job isn’t real and nobody is hiring for it. It shows how a district’s listing works. The sample application opens
              in your own private copy of the demo, already filled in with a made-up person, and nothing goes to a real school.
            </SampleNotice>
          )}
          <div className="mt-8 flex flex-wrap items-start gap-3">
            {job.open ? <CandidateLink primary href={apply} sample={job.sample} id="apply-top">{applyWords}</CandidateLink> : <span className="pill">No longer taking applications</span>}
            <Link href={`/jobs/${params.district}`} className="btn btn-ghost">More jobs at {job.district}</Link>
          </div>
        </div>
      </section>
      <div className="wrap pb-24 grid lg:grid-cols-[1.6fr_1fr] gap-10">
        <article>
          {job.summary && (<><h2 className="font-display text-2xl font-semibold">About the job</h2>{para(job.summary)}</>)}
          {job.duties && (<><h2 className="mt-10 font-display text-2xl font-semibold">What you’ll do</h2>{para(job.duties)}</>)}
          {job.qualifications && (<><h2 className="mt-10 font-display text-2xl font-semibold">Qualifications</h2>{para(job.qualifications)}</>)}
          <h2 className="mt-10 font-display text-2xl font-semibold">How to apply</h2>
          <p className="mt-3 text-steel-200 leading-relaxed">
            {job.sample ? "This is what a real application asks for. " : ""}Apply with your K12 Stack profile. You’ll attach {(job.attachments || ["Resume"]).join(", ").toLowerCase()}, list your references, answer
            {job.questions?.length ? ` ${job.questions.length} question${job.questions.length === 1 ? "" : "s"} from the district and` : ""} the Texas
            pre-employment affidavit that every school applicant completes (Texas Education Code §22A.055). The affidavit goes to Human Resources only.
          </p>
          {job.open && <div className="mt-6"><CandidateLink primary href={apply} sample={job.sample} id="apply-end">{applyWords}</CandidateLink></div>}
        </article>
        <aside className="space-y-5">
          <dl className="panel p-6 grid grid-cols-[auto_1fr] gap-x-5 gap-y-3">
            {facts.map(([k, v]) => (
              <div key={k} className="contents"><dt className="text-sm text-steel-400">{k}</dt><dd className="text-steel-100">{v}</dd></div>
            ))}
          </dl>
          {job.about && (
            <div className="panel p-6">
              <h2 className="font-display text-xl font-semibold">About {job.district}</h2>
              <p className="mt-2 text-sm text-steel-300">{job.about}</p>
              {job.website && <a href={job.website} target="_blank" rel="noreferrer" className="tap mt-3 text-sm text-accent">District website</a>}
            </div>
          )}
        </aside>
        <WorkHere className="lg:col-span-2" />
      </div>
    </div>
  );
}
