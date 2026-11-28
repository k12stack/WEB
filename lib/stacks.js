import { DEMO_URL } from "./site";

// Open a stack in the live demo (a synthetic district) at demo.k12stack.org
export const demoLink = (id) => `${DEMO_URL}/#/${id}`;

// ============================================================
//  THE STACKVERSE (mirrors the demo's own stack list)
//  Layer 1 is Core, Layer 2 the Operations Stack, Layer 3 the
//  Teaching and Student stacks. `roles` are the demo logins you
//  can switch between inside each stack (no passwords).
//  Stacks without `live: true` show as coming soon. `chief` is a
//   suggested default owner; each district decides.
// ============================================================

export const CORE = {
  id: "core",
  no: "00",
  name: "Core Stack",
  tag: "The foundation",
  live: true,
  blurb:
    "One district-owned framework under every stack: people and accounts, the org chart, job titles, approval paths, settings, bulk import, the event bus and a tamper-evident audit log.",
  modules: ["People", "Org chart", "Job titles", "Approval paths", "Settings", "Bulk import", "Audit log"],
  roles: ["System Architect"],
  tryThis: "Open Approval paths to see who signs off on what, by dollar amount.",
};

// Suggested default owners only. Each district assigns its own owner to every stack.
export const CHIEFS = [
  { id: "coo", short: "COO", title: "Chief Operations Officer" },
  { id: "cfo", short: "CFO", title: "Chief Financial Officer" },
  { id: "chro", short: "CHRO", title: "Chief Human Resources Officer" },
  { id: "cto", short: "CTO", title: "Chief Technology Officer" },
  { id: "cos", short: "Chief of Staff", title: "Chief of Staff" },
  { id: "cco", short: "CCO", title: "Chief Communications Officer" },
];
export const chiefOf = (s) => CHIEFS.find((c) => c.id === s.chief);

export const OPERATIONS = [
  {
    id: "business_office",
    no: "01",
    chief: "cfo",
    name: "Finance and Business Office Stack",
    tag: "Purchasing and finance",
    live: true,
    blurb:
      "Purchasing checks every requisition for a contract, the competitive threshold (TEC 44.031) and budget before anyone approves it. Accounts Payable runs the budget, three-way match, payment runs and the general ledger, aligned to TASBO and FASRG.",
    modules: ["Budget", "Requisitions and POs", "Contracts", "Vendors", "Inventory", "Accounts payable", "Payment runs", "General ledger"],
    roles: ["AP Manager", "AP Clerk", "Finance chief", "Purchasing Manager", "Buyer", "Campus requester"],
    tryThis: "As the AP Clerk, try to approve an invoice. Separation of duties stops you.",
  },
  {
    id: "work_orders",
    no: "02",
    chief: "coo",
    name: "Work Order Stack",
    tag: "Maintenance",
    live: true,
    blurb:
      "Work orders with response deadlines and hourly escalation, assets and preventive maintenance, inspections, parts and campus health with a facility condition index.",
    modules: ["Work orders", "Assets and PM", "Inspections", "Campus health", "Parts"],
    roles: ["Director of Maintenance", "HVAC Technician", "Operations chief"],
    tryThis: "Open Campus health and see which buildings are past their deadlines.",
  },
  {
    id: "facility_rentals",
    no: "03",
    chief: "coo",
    name: "Facility Rental Stack",
    tag: "Community use",
    live: true,
    blurb:
      "Community-use requests, insurance checks, approvals, fees and waivers, and payments, with setup work orders sent to Maintenance automatically.",
    modules: ["Requests", "Calendar", "Payments", "Organizations", "Venues", "Renter portal"],
    roles: ["Director of Facility Rentals", "Rentals Coordinator", "Outside renter"],
    tryThis: "Switch to the Outside renter and book a gym the way a community group would.",
  },
  {
    id: "projects",
    no: "04",
    chief: "coo",
    name: "Project Management Stack",
    tag: "Capital and bond",
    live: true,
    blurb:
      "The bond program from voter authorization to closeout: budgets by cost code, change orders under the 25 percent rule, pay applications with retainage paid through AP, RFIs, submittals and the monthly board report.",
    modules: ["Bond program", "Projects", "Change orders", "Pay applications", "RFIs and submittals", "Board report"],
    roles: ["Director of Construction", "Project Manager", "Operations chief"],
    tryThis: "Open the public bond dashboard: what taxpayers would see, with no sign-in.",
    extra: { label: "Public bond dashboard", id: "public" },
  },
  {
    id: "energy",
    no: "05",
    chief: "coo",
    name: "Energy Management Stack",
    tag: "Coming soon",
    blurb: "Utility bills audited and approved before they are paid, usage and demand monitoring, and savings opportunities flagged.",
  },
  {
    id: "transportation",
    no: "06",
    chief: "coo",
    name: "Transportation Stack",
    tag: "Coming soon",
    blurb: "Routing, fleet maintenance and rider-cost intelligence for student transportation.",
  },
  {
    id: "hr",
    no: "07",
    chief: "chro",
    name: "Human Resource Stack",
    tag: "People and positions",
    live: true,
    blurb:
      "Positions and work calendars, pay rates with a plain-language explainer (including mid-year hires), credentials with reminders before they lapse, fingerprint clearances and onboarding. HR sets the pay; payroll in the Business Office pays it.",
    modules: ["People", "Positions", "Credentials", "Clearances", "Calendars", "Pay rates", "Onboarding", "My HR"],
    roles: ["Director of Human Resources", "HR Specialist", "HR Clerk", "HR chief", "Employee (teacher)"],
    tryThis: "Switch to Employee (teacher) and open My HR: a teacher hired mid-year reads exactly how their pay was figured.",
  },
  {
    id: "technology",
    no: "08",
    chief: "cto",
    name: "Information Technology Stack",
    tag: "Help desk and network",
    live: true,
    blurb:
    "Help desk tickets tied to time and supplies, equipment with age, warranty and repair cost, replacement plans that fit the backlog to a budget, depot stock that reorders itself, and a network command center with a live map, alerts folded to root cause and UPS runtime, and a cybersecurity compliance dashboard that audits the district against Texas law, TEA rules and federal requirements.",
    modules: ["Tickets", "Equipment", "Supplies", "Replacement plans", "Purchasing", "Network command center", "Cybersecurity compliance", "Team"],
    roles: ["Director of Technology", "Network Administrator", "Field Technician", "Help Desk Clerk", "IT Purchaser", "Technology chief"],
    tryThis: "Switch to the Network Administrator and open Network: watch the district map, then click the switch that is down.",
  },
  {
    id: "governance",
    no: "09",
    chief: "cos",
    name: "Board and Governance Stack",
    tag: "Coming soon",
    blurb: "Board agendas, meetings and votes, the policy library, public information requests and records retention.",
  },
  {
    id: "communications",
    no: "10",
    chief: "cco",
    name: "Communications Stack",
    tag: "Coming soon",
    blurb: "Templated, multi-channel district communications and notifications.",
  },
];

export const EXPERIENCE = [
  {
    id: "teaching",
    name: "Teaching Stack",
    blurb: "Planning, assessment and learning management in one connected layer that cuts administrative drag for teachers.",
  },
  {
    id: "student",
    name: "Student Stack",
    blurb: "A single, connected view of each learner: progress, interventions and the supports that keep students on track.",
  },
];

export const LIVE_COUNT = OPERATIONS.filter((s) => s.live).length;
