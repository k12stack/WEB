import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: "Knowledge Stack — Free K-12 Operations Tools",
  description:
    "Transportation calculators, a bond project dashboard, school safety tools, and a TASBO-style resource library. Free and open for every district.",
};

const TOOLS = [
  { href: "/tools/transportation", name: "Transportation Calculators", desc: "Model route costs, cost-per-rider, and fleet replacement schedules.", tag: "Calculators" },
  { href: "/tools/bond-dashboard", name: "Bond Project Dashboard", desc: "Visualize program budget, committed funds, spend, and completion.", tag: "Dashboard" },
  { href: "/tools/safety", name: "School Safety Tools", desc: "Emergency supply math, reunification throughput, and drill compliance.", tag: "Safety" },
  { href: "/tools/resources", name: "Resource Library", desc: "Search a TASBO-style library of Texas K-12 operations references.", tag: "Library" },
];

export default function ToolsHub() {
  return (
    <div className="wrap py-16 md:py-24">
      <Reveal>
        <div className="eyebrow mb-4">The Knowledge Stack</div>
      </Reveal>
      <Reveal delay={60}>
        <h1 className="font-display text-4xl md:text-6xl font-bold max-w-3xl">
          Free operations tools, ready to run.
        </h1>
      </Reveal>
      <Reveal delay={120}>
        <p className="mt-5 text-lg text-steel-300 max-w-2xl">
          Everything here runs in your browser — nothing to install, nothing to
          buy. Built around the real numbers Texas districts have to defend.
        </p>
      </Reveal>

      <div className="mt-14 grid sm:grid-cols-2 gap-5">
        {TOOLS.map((t, i) => (
          <Reveal key={t.href} delay={i * 80}>
            <Link href={t.href} className="panel panel-hover silver-edge block p-8 h-full group">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs tracking-widest uppercase text-accent">{t.tag}</span>
                <span className="pill pill-live">Live</span>
              </div>
              <h2 className="mt-5 font-display text-2xl font-semibold">{t.name}</h2>
              <p className="mt-2 text-steel-300">{t.desc}</p>
              <div className="mt-6 text-accent text-sm flex items-center gap-1.5 group-hover:gap-3 transition-all">
                Open tool
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
