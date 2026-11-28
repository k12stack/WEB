import { STACK_LAYERS } from "@/lib/stackLayers";

// The home page hero picture: each stack sits on Core, which they all share.
export default function StackDiagram({ className = "" }) {
  return (
    <figure className={className} aria-label="The K12 Stack: five stacks built on a shared Core">
      <ul className="flex flex-col gap-2">
        {STACK_LAYERS.map((layer) => (
          <li key={layer.name} className="flex items-center justify-between gap-4 rounded-md border border-line bg-surface px-4 py-3">
            <div className="min-w-0">
              <div className="text-[15px] font-semibold text-fg">{layer.name}</div>
              <div className="text-sm text-fg-muted">{layer.detail}</div>
            </div>
            {layer.status === "live" ? (
              <span className="pill pill-live shrink-0">Live</span>
            ) : (
              <span className="pill pill-soon shrink-0">Next</span>
            )}
          </li>
        ))}
        <li className="rounded-md bg-brand px-4 py-4 text-brand-on">
          <div className="text-[15px] font-semibold">Core</div>
          <div className="text-sm opacity-90">People, org chart, approval paths, settings and the audit log</div>
        </li>
      </ul>
      <figcaption className="mt-3 text-sm text-fg-muted">Every stack shares Core’s people, rules and records.</figcaption>
    </figure>
  );
}
