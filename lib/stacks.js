import { DEMO_URL } from "./site";

// Open a stack in the live demo (a synthetic district) at demo.k12stack.org
export const demoLink = (id) => `${DEMO_URL}/#/${id}`;

// ============================================================
//  THE STACKVERSE (mirrors the demo's own stack list)
//  Layer 1 is Core, Layer 2 the Operations Stack, Layer 3 the
//  Teaching and Student stacks. `roles` are the demo logins you
//  can switch between inside each stack (no passwords).
//  Stacks without `live: true` show as in progress.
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

export const OPERATIONS = [
  {
    id: "business_office",
    no: "01",
    name: "Business Office Stack",
    tag: "Finance ERP",
    live: true,
    blurb:
      "Budget and encumbrances, accounts payable with three-way match, payment runs and the general ledger, aligned to TASBO and FASRG.",
    modules: ["Budget", "Requisitions and POs", "Accounts payable", "Payment runs", "General ledger", "Vendors"],
    roles: ["AP Manager", "AP Clerk", "Finance chief"],
    tryThis: "As the AP Clerk, try to approve an invoice. Separation of duties stops you.",
  },
  {
    id: "purchasing",
    no: "02",
    name: "Purchasing Stack",
    tag: "Procurement",
    live: true,
    blurb:
      "Every requisition is checked for a contract, the competitive threshold (TEC 44.031) and budget before anyone approves it. Purchase orders, vendors and inventory.",
    modules: ["Requisitions", "Purchase orders", "Contracts", "Vendors", "Inventory"],
    roles: ["Purchasing Manager", "Buyer", "Campus requester"],
    tryThis: "Find the requisition the contract check stopped before anyone could approve it.",
  },
  {
    id: "work_orders",
    no: "03",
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
    no: "04",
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
    no: "05",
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
    no: "06",
    name: "Energy Management Stack",
    tag: "In progress",
    blurb: "Utility bills audited and approved before they are paid, usage and demand monitoring, and savings opportunities flagged.",
  },
  {
    id: "hr",
    no: "07",
    name: "Human Resource Stack",
    tag: "In progress",
    blurb: "Staffing, onboarding and credential compliance, with reminders before a certification or background check lapses.",
  },
  {
    id: "communications",
    no: "08",
    name: "Communications Stack",
    tag: "In progress",
    blurb: "Templated, multi-channel district communications and notifications.",
  },
  {
    id: "transportation",
    no: "09",
    name: "Transportation Stack",
    tag: "In progress",
    blurb: "Routing, fleet maintenance and rider-cost intelligence for student transportation.",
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
