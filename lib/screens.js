// The K12 Stack screens pictured on the site, and the figures each picture shows.
// The home page counts up to the same figures, and the words read aloud for each picture use them too: when a picture
// in public/screens is replaced, change its figures here and every place follows. (Read from the pictures.)
const F = {
  core: { people: 94, departments: 20, rules: 307, settings: 361, stacks: 17 },
  finance: { today: 12, exceptions: 3, invoices: 2 },
  capital: { authorized: 110, sold: 79, budgeted: 65.9, spent: 12.6 },   // millions of dollars
  workOrders: { open: 36, urgent: 15, pastDeadline: 8, inspectionsOverdue: 9, campuses: 5 },
  rentals: { waiting: 5, upcoming: 9, billed: "$7,370" },
  hr: { employees: 27, vacant: 5, expiring: 8, missing: 2 },
};
export const FIGURES = F;

const millions = (n) => `$${n.toFixed(1)}M`;

// 1280 x 631 in the light theme, from the shared demo district on 2026-12-29. Teaching and Learning and Student Records are
// still from 2026-12-01: those screens now open after a privacy notice.
export const SCREENS = {
  core: { src: "/screens/core.jpg", alt: `Core overview in the demo district: ${F.core.people} people, ${F.core.departments} departments, ${F.core.rules} approval rules, ${F.core.settings} settings, ${F.core.stacks} stacks on` },
  finance: { src: "/screens/finance.jpg", alt: `Business and Finance overview for the finance chief: ${F.finance.today} things that need them today, with ${F.finance.invoices} invoices to approve and ${F.finance.exceptions} exceptions to resolve` },
  requisitions: { src: "/screens/requisitions.jpg", alt: "Requisitions list with each request's contract, threshold and budget check result" },
  capital: { src: "/screens/capital-projects.jpg", alt: `Bond program overview: ${millions(F.capital.authorized)} authorized by voters, ${millions(F.capital.sold)} sold, ${millions(F.capital.budgeted)} budgeted to projects, ${millions(F.capital.spent)} spent` },
  workOrders: { src: "/screens/work-orders.jpg", alt: `Maintenance overview: ${F.workOrders.open} open work orders, ${F.workOrders.urgent} emergency or high priority, ${F.workOrders.pastDeadline} past deadline, ${F.workOrders.inspectionsOverdue} inspections overdue` },
  rentals: { src: "/screens/facility-rentals.jpg", alt: `Facility rentals overview: ${F.rentals.waiting} requests waiting for a decision, ${F.rentals.upcoming} upcoming approved events, ${F.rentals.billed} billed` },
  hr: { src: "/screens/human-resources.jpg", alt: `Human resources overview: ${F.hr.employees} employees, ${F.hr.vacant} vacant positions, ${F.hr.expiring} credentials expiring, ${F.hr.missing} missing a required certificate` },
  audit: { src: "/screens/audit-log.jpg", alt: "Audit log: every change and refusal recorded in a hash chain" },
  employee: { src: "/screens/employee.jpg", alt: "An employee's day: next payday, pay this year, TRS service and required training" },
  learning: { src: "/screens/teaching-and-learning.jpg", alt: "A teacher's classes, with a warning that 2 assignments are past the 7-day grading window" },
  studentRecords: { src: "/screens/student-records.jpg", alt: "Student records: 6 students, 8 adults on file, 2 adults not cleared for pickup" },
  technology: { src: "/screens/information-technology.jpg", alt: "Technology overview: 15 open tickets, 3 critical or high, 1 purchase waiting on IT" },
};

// Each live stack's screen, by its id in the stack list (lib/manifest.snapshot.json)
export const SCREEN_FOR_STACK = {
  core: "core", business_office: "finance", work_orders: "workOrders", facility_rentals: "rentals", projects: "capital",
  hr: "hr", campus: "employee", learning: "learning", student_records: "studentRecords", technology: "technology",
};
