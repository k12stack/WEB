import Image from "next/image";

// A real K12 Stack screen in a quiet window frame. The demo captures are
// 1280 x 631 in the light theme; the last 32px (page scrollbar) are cropped off
// by the frame.
export const SCREENS = {
  core: { src: "/screens/core.jpg", alt: "Core overview in the demo district: 35 people, 6 departments, 51 approval rules, 38 settings, 5 stacks on" },
  finance: { src: "/screens/finance.jpg", alt: "Finance and Business Office overview: requisitions waiting, one stopped by a check, $2.2M operating budget" },
  requisitions: { src: "/screens/requisitions.jpg", alt: "Requisitions list with each request's contract, threshold and budget check result" },
  capital: { src: "/screens/capital-projects.jpg", alt: "Bond program overview: $110.0M authorized by voters, $79.0M sold, $12.6M spent" },
  workOrders: { src: "/screens/work-orders.jpg", alt: "Maintenance overview: 27 open work orders, 8 emergency or high priority, campus health scores by school" },
  rentals: { src: "/screens/facility-rentals.jpg", alt: "Facility rentals overview: requests waiting for a decision, billed fees and upcoming events" },
  hr: { src: "/screens/human-resources.jpg", alt: "Human resources overview: 22 employees, 7 credentials expiring, 2 missing a required certificate" },
  audit: { src: "/screens/audit-log.jpg", alt: "Audit log: every change and refusal recorded in a hash chain" },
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
      <div className="relative aspect-[760/631] w-full overflow-hidden md:aspect-[1248/631]">
        <Image
          src={s.src}
          alt={s.alt}
          width={1280}
          height={631}
          priority={priority}
          sizes={sizes}
          className="absolute left-0 top-0 h-full w-[168.42%] max-w-none md:w-[102.564%]"
        />
      </div>
    </div>
  );
}
