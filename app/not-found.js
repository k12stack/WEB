import Link from "next/link";

export const metadata = {
  title: "Page not found",
  description: "This address doesn’t match a page on the K12 Stack website.",
};

const WAYS = [
  ["/jobs", "Looking for a job?", "It may have closed or moved. See every job on the board."],
  ["/tools", "Looking for a tool or template?", "The calculators, templates and Texas rules are all on one page."],
  ["/contact", "Still stuck?", "Tell us what you were looking for and we’ll point you to it."],
];

export default function NotFound() {
  return (
    <div className="wrap py-16 md:py-24">
      <h1 className="font-display text-4xl md:text-6xl font-bold max-w-3xl">We can’t find that page.</h1>
      <p className="mt-5 text-lg text-steel-300 max-w-2xl">
        The link may be old, or the address may have a typo. You haven’t done anything wrong.
      </p>
      <div className="mt-8"><Link href="/" className="btn btn-primary">Go to the home page</Link></div>
      <ul className="mt-12 grid gap-5 md:grid-cols-3">
        {WAYS.map(([href, t, d]) => (
          <li key={href}>
            <Link href={href} className="panel panel-hover block h-full p-6">
              <h2 className="font-display text-xl font-semibold">{t}</h2>
              <p className="mt-2 text-steel-300">{d}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
