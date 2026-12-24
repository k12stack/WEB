"use client";

import Link from "next/link";
import { Unavailable } from "@/components/JobBoard";

// The board didn't answer (lib/jobs.js throws rather than say a job isn't there). Next shows this in place of the page.
export default function JobsError({ reset }) {
  return (
    <div className="wrap py-16 md:py-24">
      <h1 className="mb-6 font-display text-4xl font-bold">Jobs</h1>
      <Unavailable />
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" className="btn btn-primary" onClick={() => reset()}>Try again</button>
        <Link href="/jobs" className="btn btn-ghost">All jobs</Link>
      </div>
    </div>
  );
}
