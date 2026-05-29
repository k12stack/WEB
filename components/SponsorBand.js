import Link from "next/link";
import { SPONSORS } from "@/lib/site";

export default function SponsorBand({ compact = false }) {
  return (
    <section className={compact ? "py-10" : "py-16"} aria-label="Sponsors">
      <div className="wrap">
        <div className="flex items-center justify-between mb-6">
          <div className="eyebrow">Powered by partners</div>
          <Link href="/contact" className="text-sm text-accent hover:text-accent-400 transition-colors">
            Become a sponsor →
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {SPONSORS.map((s, i) => (
            <Link
              key={i}
              href={s.url}
              className="panel panel-hover flex items-center justify-center h-24 px-4 text-center"
            >
              {s.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={s.logo} alt={s.name} className="max-h-12 opacity-90" />
              ) : (
                <span className="text-sm text-steel-400 font-mono">{s.name}</span>
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
