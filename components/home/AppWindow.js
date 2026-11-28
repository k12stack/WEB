import Image from "next/image";

// A real K12 Stack screen in a quiet window frame. The demo captures are
// 1280 x 575; the last 32px (page scrollbar) are cropped off by the frame.
// "gutter" screens also show the app's sidebar scrollbar (x 232-248), which is
// painted over in the sidebar color.
export const SCREENS = {
  core: { src: "/screens/core.jpg", alt: "Core overview in the demo district: 33 people, 6 departments, 51 approval rules, 38 settings, 5 stacks on", gutter: true },
  finance: { src: "/screens/finance.jpg", alt: "Finance and Business Office overview: requisitions waiting, one stopped by a check, $2.2M operating budget", gutter: true },
  requisitions: { src: "/screens/requisitions.jpg", alt: "Requisitions list with each request's contract, threshold and budget check result", gutter: true },
  capital: { src: "/screens/capital-projects.jpg", alt: "Bond program overview: $110.0M authorized by voters, $79.0M sold, $12.6M spent", gutter: true },
  workOrders: { src: "/screens/work-orders.jpg", alt: "Maintenance overview: 27 open work orders, 10 past deadline, campus health scores by school" },
  rentals: { src: "/screens/facility-rentals.jpg", alt: "Facility rentals overview: requests waiting for a decision, billed fees and upcoming events" },
  hr: { src: "/screens/human-resources.jpg", alt: "Human resources overview: 20 employees, 7 credentials expiring, 2 missing a required certificate", gutter: true },
  audit: { src: "/screens/audit-log.jpg", alt: "Audit log: every change and refusal recorded in a hash chain", gutter: true },
};

export default function AppWindow({ screen, className = "", priority = false, sizes = "(min-width: 1120px) 1000px, (min-width: 768px) 100vw, 170vw" }) {
  const s = SCREENS[screen];
  return (
    <div className={`overflow-hidden rounded-md border border-line bg-surface shadow-window ${className}`}>
      <div className="flex h-7 items-center gap-1.5 border-b border-line bg-surface-subtle px-3" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-line-strong/50" />
        <span className="h-2 w-2 rounded-full bg-line-strong/50" />
        <span className="h-2 w-2 rounded-full bg-line-strong/50" />
        <span className="ml-3 text-[11px] font-medium text-fg-muted">demo.k12stack.org</span>
      </div>
      {/* Phones see the left 760px (sidebar and main content) at a readable size;
          wider screens see the whole capture. */}
      <div className="relative aspect-[760/575] w-full overflow-hidden md:aspect-[1248/575]">
        <Image
          src={s.src}
          alt={s.alt}
          width={1280}
          height={575}
          priority={priority}
          sizes={sizes}
          className="absolute left-0 top-0 h-full w-[168.42%] max-w-none md:w-[102.564%]"
        />
        {s.gutter && (
          <span
            className="absolute inset-y-0 left-[30.53%] w-[2.2%] md:left-[18.59%] md:w-[1.32%]"
            style={{ background: "rgb(7 11 23)" }}
            aria-hidden="true"
          />
        )}
      </div>
    </div>
  );
}
