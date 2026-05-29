import { GITHUB_USER } from "./site";

// Build a GitHub repo URL from the configured user/org.
const repo = (slug) => `https://github.com/${GITHUB_USER}/${slug}`;

// =============================================================
//  THE STACKVERSE
//  Four experience stacks. The Operations Stack ships first as
//  free, open repositories. Each item links to its GitHub repo.
//  Update the `slug` to match your actual repository names.
// =============================================================

export const EXPERIENCE_STACKS = [
  {
    id: "operations",
    name: "Operations Stack",
    status: "live",
    blurb:
      "The day-to-day engine. Facilities, transportation, projects, and business support — integrated, automated, and built to run lean.",
    accent: "#4D9FFF",
  },
  {
    id: "teaching",
    name: "Teaching Stack",
    status: "soon",
    blurb:
      "Instructional tools that cut administrative drag — planning, assessment, and learning management in one connected layer.",
    accent: "#7CC4FF",
  },
  {
    id: "student",
    name: "Student Stack",
    status: "soon",
    blurb:
      "A single, connected view of each learner — progress, interventions, and supports that keep students on track.",
    accent: "#9AA7B8",
  },
  {
    id: "core",
    name: "Core Stack",
    status: "soon",
    blurb:
      "The foundation. A local, district-owned intelligence layer that deploys every other stack through guided setup wizards.",
    accent: "#C7D0DC",
  },
];

export const OPERATIONS_REPOS = [
  {
    name: "Work Order Stack",
    slug: "work-order-stack",
    status: "live",
    desc: "Maintenance work-order management with voice capture, AI triage, and asset history.",
  },
  {
    name: "Facility Rental Stack",
    slug: "facility-rental-stack",
    status: "live",
    desc: "Community-use scheduling, approvals, and fee tracking for district facilities.",
  },
  {
    name: "Project Management Stack",
    slug: "project-management-stack",
    status: "live",
    desc: "Capital and bond project tracking from planning through closeout.",
  },
  {
    name: "Energy Management Stack",
    slug: "energy-management-stack",
    status: "progress",
    desc: "Utility usage, demand monitoring, and savings opportunity flagging.",
  },
  {
    name: "Business Office Stack",
    slug: "business-office-stack",
    status: "progress",
    desc: "Budget, purchasing, and finance workflows aligned to TASBO/TEA standards.",
  },
  {
    name: "Human Resource Stack",
    slug: "human-resource-stack",
    status: "progress",
    desc: "Staffing, onboarding, and credential compliance tracking.",
  },
  {
    name: "Communications Stack",
    slug: "communications-stack",
    status: "progress",
    desc: "Templated, multi-channel district communications and notifications.",
  },
  {
    name: "Transportation Stack",
    slug: "transportation-stack",
    status: "progress",
    desc: "Routing, fleet, and rider-cost intelligence for student transportation.",
  },
  {
    name: "Purchasing Stack",
    slug: "purchasing-stack",
    status: "progress",
    desc: "Requisitions, approvals, and vendor management built for procurement law.",
  },
].map((r) => ({ ...r, url: repo(r.slug) }));
