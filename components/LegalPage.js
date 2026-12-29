import Link from "next/link";

// Shared layout for the Terms of Service and Privacy Policy pages.
// sections: [{ id, title, body: [paragraph | { list: [...] }] }]
export default function LegalPage({ eyebrow, title, updated, intro, sections, other }) {
  return (
    <div className="wrap py-16 md:py-24">
      <div className="max-w-3xl">
        <div className="eyebrow mb-4">{eyebrow}</div>
        <h1 className="font-display text-4xl md:text-5xl font-bold">{title}</h1>
        <p className="mt-3 text-sm text-steel-400">Last updated {updated}</p>
        <p className="mt-6 text-lg text-steel-200">{intro}</p>

        <nav aria-label="On this page" className="mt-8 rounded-xl border border-[var(--hairline)] p-5">
          <div className="font-mono text-[0.68rem] tracking-[0.2em] uppercase text-steel-400 mb-3">On this page</div>
          <ol className="grid sm:grid-cols-2 gap-x-6 lg:gap-y-1.5 text-sm">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="tap text-steel-300 hover:text-accent">
                  {i + 1}. {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {sections.map((s, i) => (
          <section key={s.id} id={s.id} className="scroll-mt-28 mt-12">
            <h2 className="font-display text-2xl font-semibold">
              {i + 1}. {s.title}
            </h2>
            <div className="mt-4 space-y-4 text-steel-300">
              {s.body.map((b, j) =>
                typeof b === "string" ? (
                  <p key={j}>{b}</p>
                ) : (
                  <ul key={j} className="list-disc pl-6 space-y-2">
                    {b.list.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                )
              )}
            </div>
          </section>
        ))}

        <div className="mt-16 pt-8 border-t border-[var(--hairline)] text-sm text-steel-400">
          Questions? Email <a href="mailto:hello@k12stack.org" className="text-accent">hello@k12stack.org</a>. See also our{" "}
          <Link href={other.href} className="text-accent">{other.label}</Link>.
        </div>
      </div>
    </div>
  );
}
