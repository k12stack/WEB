import Link from "next/link";
import { getDistricts, jobsLabel } from "@/lib/jobs";
import { Unavailable, SampleNotice } from "@/components/JobBoard";

export const metadata = {
  title: "Districts on the job board",
  description: "The school districts that post their jobs on K12 Stack, each with its own page.",
};

export default async function Districts() {
  const listed = await getDistricts();
  const districts = listed || [];
  const allSample = districts.length > 0 && districts.every((d) => d.sample);
  return (
    <div className="wrap py-16 md:py-24">
      <div className="eyebrow mb-4"><Link href="/jobs" className="tap hover:text-accent">Jobs</Link> · Districts</div>
      <h1 className="font-display text-4xl md:text-6xl font-bold max-w-3xl">Districts on the job board.</h1>
      <p className="mt-5 text-lg text-steel-300 max-w-2xl">Each district has its own page with every job it posts, including jobs it lists only there.</p>
      {allSample && <SampleNotice className="mt-8">No district is hiring here yet. The one below is made up, so you can see how a district’s page works.</SampleNotice>}
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {districts.map((d) => (
          <Link key={d.slug} href={`/jobs/${d.slug}`} className="panel panel-hover block p-6" style={{ borderTop: `5px solid ${d.color || "#1F4E79"}` }}>
            <div className="text-sm text-steel-400">{[d.city, d.state].filter(Boolean).join(", ")}{d.region ? ` · ${d.region}` : ""}</div>
            <h2 className="mt-1 font-display text-2xl font-semibold">{d.name}{d.sample ? " (sample)" : ""}</h2>
            {d.tagline && <p className="mt-1 text-steel-300">{d.tagline}</p>}
            <p className="mt-4 text-accent text-sm">{jobsLabel(d.jobs, d.sample)}</p>
          </Link>
        ))}
        {listed && !districts.length && <p className="text-steel-300">No districts yet.</p>}
        {!listed && <Unavailable />}
      </div>
    </div>
  );
}
