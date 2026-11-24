import { DEMO_URL } from "./site";

// Open a stack in the live demo (synthetic district) at k12-stack.vercel.app
const demo = (id) => `${DEMO_URL}/#/${id}`;

// ============================================================
//  THE STACKVERSE
//  Four experience stacks. Core and the Operations Stack are
//  running in the live demo; Teaching and Student come next.
//  `demo` is the stack's id in the demo app; leave it out for
//  stacks that are still in progress.
// ============================================================

export const EXPERIENCE_STACKS = [
  {
    id: "core",
    name: "Core Stack",
    status: "live",
    blurb:
      "The foundation. One district-owned framework under every stack: people and accounts, the org chart, approval paths, settings, bulk import, events and a tamper-evident audit log.",
    accent: "#C7D0DC",
    url: demo("core"),
  },
  {
    id: "operations",
    name: "Operations Stack",
    status: "live",
    blurb:
      "The day-to-day engine. Business office, purchasing, maintenance, facility rentals and capital projects, sharing one set of records and rules.",
    accent: "#4D9FFF",
  },
  {
    id: "teaching",
    name: "Teaching Stack",
    status: "soon",
    blurb:
      "Instructional tools that cut administrative drag: planning, assessment, and learning management in one connected layer.",
    accent: "#7CC4FF",
  },
  {
    id: "student",
    name: "Student Stack",
    status: "soon",
    blurb:
      "A single, connected view of each learner: progress, interventions, and supports that keep students on track.",
    accent: "#9AA7B8",
  },
];

export const OPERATIONS_REPOS = [
  {
    name: "Business Office Stack",
    slug: "business_office",
    tag: "Finance ERP",
    status: "live",
    desc: "Budget and encumbrances, accounts payable with three-way match, payment runs and the general ledger, aligned to TASBO and FASRG.",
  },
  {
    name: "Purchasing Stack",
    slug: "purchasing",
    tag: "Procurement",
    status: "live",
    desc: "Requisitions checked against contracts, the competitive threshold (TEC 44.031) and budget; purchase orders, vendors and inventory.",
  },
  {
    name: "Work Order Stack",
    slug: "work_orders",
    tag: "Maintenance",
    status: "live",
    desc: "Work orders with response deadlines and escalation, assets and preventive maintenance, inspections, parts and campus health with FCI.",
  },
  {
    name: "Facility Rental Stack",
    slug: "facility_rentals",
    tag: "Community use",
    status: "live",
    desc: "Requests, insurance checks, approvals, fee waivers and payments, with setup work orders sent to Maintenance automatically.",
  },
  {
    name: "Project Management Stack",
    slug: "projects",
    tag: "Capital and bond",
    status: "live",
    desc: "Bond program from authorization to closeout: budgets by cost code, change orders under the 25% rule, pay applications with retainage, RFIs, submittals and the monthly board report.",
    extra: { label: "Public bond dashboard", href: "public" },
  },
  {
    name: "Energy Management Stack",
    slug: "energy",
    status: "progress",
    desc: "Utility usage, demand monitoring, and savings opportunity flagging.",
  },
  {
    name: "Human Resource Stack",
    slug: "hr",
    status: "progress",
    desc: "Staffing, onboarding, and credential compliance tracking.",
  },
  {
    name: "Communications Stack",
    slug: "communications",
    status: "progress",
    desc: "Templated, multi-channel district communications and notifications.",
  },
  {
    name: "Transportation Stack",
    slug: "transportation",
    status: "progress",
    desc: "Routing, fleet, and rider-cost intelligence for student transportation.",
  },
].map((r) => ({
  ...r,
  url: r.status === "live" ? demo(r.slug) : null,
  extra: r.extra ? { ...r.extra, href: demo(r.extra.href) } : null,
}));
