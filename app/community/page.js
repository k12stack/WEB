import Link from "next/link";
import Reveal from "@/components/Reveal";
import Support from "@/components/Support";
import { SHOW_DEMO, SITE } from "@/lib/site";

export const metadata = {
  title: "Community — Tell Us What's Broken",
  description:
    "K12 Stack is free, open-source software built in the open. Report what's broken, suggest a better way, share how your district works, or contribute code on GitHub.",
};

const WAYS = [
  {
    t: "Tell us what's broken",
    d: "Something in your copy doesn't work the way it should. Describe it in plain English. No coding needed.",
    cta: "Report a bug",
    href: `${SITE.issuesUrl.replace("/new/choose", "")}/new?template=bug_report.yml`,
  },
  {
    t: "Suggest a better way",
    d: "Tell us the job you're trying to get done, how you do it today and what better would look like.",
    cta: "Suggest an enhancement",
    href: `${SITE.issuesUrl.replace("/new/choose", "")}/new?template=enhancement.yml`,
  },
  {
    t: "Share your district's story",
    d: "How your team runs work orders, rentals, bonds or purchasing today, and what it costs. No name or district required.",
    cta: "Share a story",
    href: `${SITE.issuesUrl.replace("/new/choose", "")}/new?template=district_story.yml`,
  },
  {
    t: "Join the conversation",
    d: "Ideas, questions and the weekly \u201cWhat's broken?\u201d thread live in GitHub Discussions.",
    cta: "Open Discussions",
    href: SITE.discussionsUrl,
  },
];

const LOOP = [
  "We answer every new post within two business days.",
  "Each week we label what came in, merge duplicates and ask for missing details.",
  "Each month the most-requested improvements become planned work.",
  "When a fix ships, the post closes with a link, and we thank the person who asked by their GitHub handle.",
];

export default function Community() {
  const social = SITE.social.filter((s) => s.url);
  return (
    <div className="wrap py-16 md:py-24">
      <Reveal>
        <div className="eyebrow mb-4">Community</div>
      </Reveal>
      <Reveal delay={60}>
        <h1 className="font-display text-4xl md:text-6xl font-bold max-w-4xl leading-[1.05]">
          Tell us what&rsquo;s broken. Every district gets the fix.
        </h1>
      </Reveal>
      <Reveal delay={120}>
        <p className="mt-6 text-lg text-steel-300 max-w-3xl">
          K12 Stack is free, open-source software built in the open. The people who run school operations
          decide what gets better, in public, where every district can see the answer.
        </p>
      </Reveal>

      <Reveal delay={160}>
        <div className="mt-8 panel p-5 max-w-3xl text-steel-200">
          Please don&rsquo;t include student, staff or district names or records anywhere. Use made-up
          records for screenshots. Security problems go to our{" "}
          <a href={SITE.securityUrl} target="_blank" rel="noopener" className="underline">security policy</a>,
          never a public post.
        </div>
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {WAYS.map((w, i) => (
          <Reveal key={w.t} delay={i * 60}>
            <div className="panel p-7 h-full flex flex-col">
              <h2 className="text-2xl font-semibold">{w.t}</h2>
              <p className="mt-3 text-steel-300 flex-1">{w.d}</p>
              <a href={w.href} target="_blank" rel="noopener" className="btn btn-primary mt-6 self-start">
                {w.cta}
              </a>
            </div>
          </Reveal>
        ))}
      </div>

      <section className="mt-16 max-w-3xl">
        <h2 className="text-3xl font-bold">What happens to what you send</h2>
        <ol className="mt-6 space-y-3 list-decimal pl-6 text-steel-300">
          {LOOP.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ol>
      </section>

      {!SHOW_DEMO && (
        <section id="support" className="mt-16">
          <h2 className="mb-8 text-3xl font-bold">Help the next district find it</h2>
          <Support />
        </section>
      )}

      <section className="mt-16 max-w-3xl">
        <h2 className="text-3xl font-bold">Write code or docs</h2>
        <p className="mt-4 text-steel-300">
          The contributing guide on GitHub explains how to run K12 Stack locally, how a stack is built and the
          rules every change follows. Every contribution comes in under the same {SITE.license} license it goes
          out under, with a sign-off on each commit.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={SITE.githubRepoUrl} target="_blank" rel="noopener" className="btn btn-primary">Open the repository</a>
          <a href={SITE.wikiUrl} target="_blank" rel="noopener" className="btn btn-ghost">Read the guide</a>
          <a href={`${SITE.githubRepoUrl}/blob/main/CONTRIBUTING.md`} target="_blank" rel="noopener" className="btn btn-ghost">Contributing guide</a>
        </div>
      </section>

      {SHOW_DEMO && social.length > 0 && (
        <section className="mt-16 max-w-3xl">
          <h2 className="text-3xl font-bold">Follow along</h2>
          <ul className="mt-4 flex flex-wrap gap-4">
            {social.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noopener" className="underline text-steel-200">{s.label}</a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="mt-16 text-sm text-steel-400">
        Anything else? <Link href="/contact" className="underline">Contact us</Link> or write to {SITE.email}.
      </p>
    </div>
  );
}
