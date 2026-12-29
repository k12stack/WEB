import { SHARE, SITE } from "@/lib/site";

// How anyone can help the project get found: star, follow, share, comment.
const FOLLOW = SITE.social.filter((s) => s.url);
const link = "tap font-semibold underline underline-offset-4";

const ASKS = [
  {
    t: "Star the repository",
    d: "A star on GitHub helps other districts find it. Watch it to hear about changes.",
    links: [{ label: "Star it on GitHub", url: SITE.githubRepoUrl }],
  },
  {
    t: "Follow and like",
    d: "See what gets built and fixed. A like helps a post reach the next district.",
    links: FOLLOW.map((s) => ({ label: `Follow on ${s.label}`, url: s.url })),
  },
  {
    t: "Share it",
    d: "Know a maintenance, transportation or business office team that would use this? Send it to them.",
    links: SHARE,
  },
  {
    t: "Comment",
    d: "Tell us what your district needs, what we got wrong or what you would build first. Every comment helps.",
    links: [{ label: "Join the discussion", url: SITE.discussionsUrl }],
  },
];

export default function Support() {
  return (
    <ul className="grid gap-x-10 gap-y-8 text-left sm:grid-cols-2">
      {ASKS.map((a) => (
        <li key={a.t} className="border-t border-line pt-6">
          <h3 className="text-xl font-semibold text-fg">{a.t}</h3>
          <p className="mt-2 text-fg-secondary">{a.d}</p>
          <p className="mt-3 flex flex-wrap gap-x-5 lg:gap-y-2">
            {a.links.map((l) => (
              <a key={l.label} href={l.url} {...(l.url.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener" })} className={link}>
                {l.label}
              </a>
            ))}
          </p>
        </li>
      ))}
    </ul>
  );
}
