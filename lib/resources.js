// =============================================================
//  RESOURCE LIBRARY (TASBO-style)
//  Curated K-12 operations resources. Add your own entries —
//  each becomes searchable and filterable on /tools/resources.
//  type: guide | template | calculator | regulation | tool | org
// =============================================================

export const RESOURCE_CATEGORIES = [
  "Finance & Budget",
  "Transportation",
  "Facilities & Maintenance",
  "Safety & EOP",
  "Procurement",
  "Bond & Construction",
  "Human Resources",
];

export const RESOURCE_TYPES = [
  "guide",
  "template",
  "calculator",
  "regulation",
  "tool",
  "org",
];

export const RESOURCES = [
  {
    title: "Texas Education Agency (TEA)",
    desc: "The state authority for public education in Texas — finance rules, FSP funding, PEIMS, and compliance guidance.",
    category: "Finance & Budget",
    type: "org",
    url: "https://tea.texas.gov",
  },
  {
    title: "TEA School Finance Division",
    desc: "Foundation School Program funding templates, state aid summaries, and finance reporting requirements.",
    category: "Finance & Budget",
    type: "regulation",
    url: "https://tea.texas.gov/finance-and-grants/state-funding",
  },
  {
    title: "TASBO — Texas Assn. of School Business Officials",
    desc: "Certification, professional standards, and best-practice resources for Texas school business operations.",
    category: "Finance & Budget",
    type: "org",
    url: "https://www.tasbo.org",
  },
  {
    title: "Financial Accountability System Resource Guide (FASRG)",
    desc: "The state's rulebook for school district accounting, budgeting, and financial reporting.",
    category: "Finance & Budget",
    type: "regulation",
    url: "https://tea.texas.gov/finance-and-grants/financial-accountability/financial-accountability-system-resource-guide",
  },
  {
    title: "Texas Comptroller — Local Government",
    desc: "Transparency, purchasing cooperatives, and fiscal management references for Texas public entities.",
    category: "Procurement",
    type: "org",
    url: "https://comptroller.texas.gov",
  },
  {
    title: "Texas School Safety Center (TxSSC)",
    desc: "The state clearinghouse for school safety — EOP standards, audits, training, and threat assessment guidance.",
    category: "Safety & EOP",
    type: "org",
    url: "https://txssc.txstate.edu",
  },
  {
    title: "TxSSC Emergency Operations Plan (EOP) Toolkit",
    desc: "Templates and standards for building a compliant district Emergency Operations Plan.",
    category: "Safety & EOP",
    type: "template",
    url: "https://txssc.txstate.edu/tools/eop-toolkit/",
  },
  {
    title: "Texas Education Code Chapter 37 — Safety",
    desc: "Statutory requirements for school safety, discipline, drills, and emergency planning.",
    category: "Safety & EOP",
    type: "regulation",
    url: "https://statutes.capitol.texas.gov/Docs/ED/htm/ED.37.htm",
  },
  {
    title: "TASB — Texas Assn. of School Boards",
    desc: "Policy, legal, HR, risk management, and facilities services for Texas districts.",
    category: "Human Resources",
    type: "org",
    url: "https://www.tasb.org",
  },
  {
    title: "TEA Student Transportation",
    desc: "Route services, transportation funding allotment, and operational reporting guidance.",
    category: "Transportation",
    type: "regulation",
    url: "https://tea.texas.gov/finance-and-grants/state-funding/student-attendance-and-allotments",
  },
  {
    title: "TEA Facilities Standards",
    desc: "Adequacy standards and guidance for the design and construction of instructional facilities.",
    category: "Facilities & Maintenance",
    type: "guide",
    url: "https://tea.texas.gov",
  },
  {
    title: "Texas Government Code 2269 — Construction Procurement",
    desc: "The delivery methods (CSP, CMAR, design-build, JOC) districts may use for facility projects.",
    category: "Bond & Construction",
    type: "regulation",
    url: "https://statutes.capitol.texas.gov/Docs/GV/htm/GV.2269.htm",
  },
  {
    title: "Bond Project Cost Estimating Guide",
    desc: "Framework for scoping, escalating, and contingency-planning capital bond budgets.",
    category: "Bond & Construction",
    type: "guide",
    url: "https://www.tasbo.org",
  },
  {
    title: "Cooperative Purchasing (BuyBoard)",
    desc: "Statewide purchasing cooperative that satisfies competitive procurement for many goods and services.",
    category: "Procurement",
    type: "tool",
    url: "https://www.buyboard.com",
  },
  {
    title: "Transportation Cost Calculators",
    desc: "Run route cost, cost-per-rider, and fleet replacement scenarios right here on K12 Stack.",
    category: "Transportation",
    type: "calculator",
    url: "/tools/transportation",
  },
  {
    title: "Bond Project Dashboard",
    desc: "Track program budget, spend, and completion across capital projects — live demo on K12 Stack.",
    category: "Bond & Construction",
    type: "tool",
    url: "/tools/bond-dashboard",
  },
  {
    title: "Emergency Supply & Drill Tools",
    desc: "Calculate emergency water/food needs, reunification throughput, and track drill compliance.",
    category: "Safety & EOP",
    type: "calculator",
    url: "/tools/safety",
  },
];
