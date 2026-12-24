import Link from "next/link";
import { getDistricts } from "@/lib/jobs";
import { Unavailable } from "@/components/JobBoard";

export const metadata = {
  title: "Districts Hiring Now",
  description: "School districts that post their jobs on K12 Stack, with their open positions.",
};

export default async function Districts() {
  const listed = await getDistricts();
  const districts = listed || [];
  return (
    <div className="wrap py-16 md:py-24">
      <div className="eyebrow mb-4"><Link href="/jobs" className="hover:text-accent">Jobs</Link> · Districts</div>
      <h1 className="font-display text-4xl md:text-6xl font-bold max-w-3xl">Districts hiring on K12 Stack.</h1>
      <p className="mt-5 text-lg text-steel-300 max-w-2xl">Each district has its own page with every job it posts, including jobs it lists only there.</p>
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {districts.map((d) => (
          <Link key={d.slug} href={`/jobs/${d.slug}`} className="panel panel-hover block p-6" style={{ borderTop: `5px solid ${d.color || "#1F4E79"}` }}>
            <div className="text-sm text-steel-400">{[d.city, d.state].filter(Boolean).join(", ")}{d.region ? ` · ${d.region}` : ""}</div>
            <h2 className="mt-1 font-display text-2xl font-semibold">{d.name}{d.sample ? " (sample)" : ""}</h2>
            {d.tagline && <p className="mt-1 text-steel-300">{d.tagline}</p>}
            <p className="mt-4 text-accent text-sm">{d.jobs} {d.sample ? "sample" : "open"} {d.jobs === 1 ? "job" : "jobs"}</p>
          </Link>
        ))}
        {listed && !districts.length && <p className="text-steel-300">No districts yet.</p>}
        {!listed && <Unavailable />}
      </div>
    </div>
  );
}
