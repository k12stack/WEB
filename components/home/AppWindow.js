import Image from "next/image";
import { SHOW_DEMO } from "@/lib/site";

// A real K12 Stack screen in a quiet window frame. The captures are 1280 x 631 in the light theme, from the demo
// district's data (work order task 4b, 2026-12-01): 1248px of screen padded to 1280, and the frame crops the padding
export const SCREENS = {
  core: { src: "/screens/core.jpg", alt: "Core overview in the demo district: 87 people, 20 departments, 252 approval rules, 245 settings, 17 stacks on" },
  finance: { src: "/screens/finance.jpg", alt: "Business and Finance overview: 4 requisitions waiting for approval, 1 stopped by a check, 3 open purchase orders" },
  requisitions: { src: "/screens/requisitions.jpg", alt: "Requisitions list with each request's contract, threshold and budget check result" },
  capital: { src: "/screens/capital-projects.jpg", alt: "Bond program overview: $110.0M authorized by voters, $79.0M sold, $65.9M budgeted to projects" },
  workOrders: { src: "/screens/work-orders.jpg", alt: "Maintenance overview: 21 open work orders, 7 emergency or high priority, 6 past deadline, 4 inspections overdue" },
  rentals: { src: "/screens/facility-rentals.jpg", alt: "Facility rentals overview: 5 requests waiting for a decision, 9 upcoming approved events, $5,570 billed" },
  hr: { src: "/screens/human-resources.jpg", alt: "Human resources overview: 27 employees, 5 vacant positions, 7 credentials expiring" },
  audit: { src: "/screens/audit-log.jpg", alt: "Audit log: every change and refusal recorded in a hash chain" },
  employee: { src: "/screens/employee.jpg", alt: "An employee's day: next payday, pay this year, TRS service and required training" },
  learning: { src: "/screens/teaching-and-learning.jpg", alt: "A teacher's classes, with a warning that 2 assignments are past the 7-day grading window" },
  studentRecords: { src: "/screens/student-records.jpg", alt: "Student records: 6 students, 8 adults on file, 2 adults not cleared for pickup" },
  technology: { src: "/screens/information-technology.jpg", alt: "Technology overview: 13 open tickets, 3 critical or high, 1 purchase waiting on IT" },
};

// Each live stack's screen, by its id in the stack list (lib/manifest.snapshot.json)
export const SCREEN_FOR_STACK = {
  core: "core", business_office: "finance", work_orders: "workOrders", facility_rentals: "rentals", projects: "capital",
  hr: "hr", campus: "employee", learning: "learning", student_records: "studentRecords", technology: "technology",
};

export default function AppWindow({ screen, className = "", priority = false, sizes = "(min-width: 1120px) 1000px, (min-width: 768px) 100vw, 170vw" }) {
  const s = SCREENS[screen];
  return (
    <div className={`overflow-hidden rounded-md border border-line bg-surface shadow-window ${className}`}>
      <div className="flex h-7 items-center gap-1.5 border-b border-line bg-surface-subtle px-3" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-line-strong/50" />
        <span className="h-2 w-2 rounded-full bg-line-strong/50" />
        <span className="h-2 w-2 rounded-full bg-line-strong/50" />
        <span className="ml-3 text-[11px] font-medium text-fg-muted">{SHOW_DEMO ? "demo.k12stack.org" : "K12 Stack"}</span>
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
