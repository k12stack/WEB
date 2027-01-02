import Link from "next/link";
import { NAV, SHOW_DEMO, SITE } from "@/lib/site";

const LEGAL = [
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-[var(--hairline)] bg-ink-950/60">
      <div className="wrap py-14 grid gap-10 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="font-display text-xl font-bold">
            K12<span className="text-accent">Stack</span>
          </div>
          <p className="mt-3 text-steel-300 max-w-sm">{SITE.tagline}</p>
          <p className="mt-4 text-sm text-steel-400 max-w-sm">
            Custom software solutions for every aspect of K12 education. Free + open source. Districts own it. Invest in students, not systems.
          </p>
        </div>

        <div>
          <div className="eyebrow mb-2 lg:mb-4">Navigate</div>
          <ul className="lg:space-y-2.5">
            {NAV.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="tap text-steel-300 hover:text-steel-100 transition-colors">
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="eyebrow mb-2 lg:mb-4">Connect</div>
          <ul className="lg:space-y-2.5">
            <li>
              <a href={`mailto:${SITE.email}`} className="tap text-steel-300 hover:text-steel-100 transition-colors">
                {SITE.email}
              </a>
            </li>
            <li>
              <a href={SITE.githubRepoUrl} target="_blank" rel="noopener" className="tap text-steel-300 hover:text-steel-100 transition-colors">
                GitHub
              </a>
            </li>
            <li>
              <a href={SITE.wikiUrl} target="_blank" rel="noopener" className="tap text-steel-300 hover:text-steel-100 transition-colors">
                Guide (wiki)
              </a>
            </li>
            {SITE.social.filter((s) => s.url).map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noopener" className="tap text-steel-300 hover:text-steel-100 transition-colors">
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <a href={SITE.securityUrl} target="_blank" rel="noopener" className="tap text-steel-300 hover:text-steel-100 transition-colors">
                Report a security issue
              </a>
            </li>
          </ul>
        </div>

        <div>
          <div className="eyebrow mb-2 lg:mb-4">Legal</div>
          <ul className="lg:space-y-2.5">
            {LEGAL.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="tap text-steel-300 hover:text-steel-100 transition-colors">
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--hairline)]">
        <div className="wrap py-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3 text-sm text-steel-400">
          <span>© {new Date().getFullYear()} {SITE.name}. The software is free and open source ({SITE.license}).{SHOW_DEMO ? " Pilots start once K12 Stack is ready for real data, and we'll publish any price for hosting before it applies." : ""}</span>
          <span className="flex flex-wrap items-center gap-x-4">
            {LEGAL.map((i) => (
              <Link key={i.href} href={i.href} className="tap hover:text-steel-100 transition-colors">
                {i.label}
              </Link>
            ))}
            <Link href="/ops" className="tap hover:text-steel-100 transition-colors">K12 Stack status</Link>
            <span className="font-mono text-xs">{SITE.domain}</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
